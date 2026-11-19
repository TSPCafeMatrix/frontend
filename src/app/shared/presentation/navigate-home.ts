import { Router } from '@angular/router';
import { AuthService } from '../../auth/infrastructure/AuthService';

/** Navega al dashboard que corresponde al plan del usuario (mismo criterio que el resto de módulos). */
export function navigateHome(router: Router, authService: AuthService): void {
  const user = authService.getCurrentUser();
  if (!user) {
    void router.navigate(['/login']);
    return;
  }
  if (user.home) {
    void router.navigate([user.home]);
    return;
  }
  const byPlan: Record<string, string> = {
    barista: '/dashboard/barista',
    owner: '/dashboard/owner',
    full: '/dashboard/complete',
  };
  void router.navigate([byPlan[user.plan as string] ?? '/']);
}
