import { DecimalPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatToolbar } from '@angular/material/toolbar';
import { Router } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../../../../auth/infrastructure/AuthService';
import { CoffeeLotApi } from '../../../../coffee-lot/application/coffee-lot.api';
import type { CoffeeLot } from '../../../../coffee-lot/domain/model/coffee-lot.entity';
import { ToolbarComponent } from '../../../../public/presentation/components/toolbar/toolbar.component';
import { RoastProfileApi } from '../../../../roasting/application/roast-profile.api';
import type { RoastProfile } from '../../../../roasting/domain/model/roast-profile.entity';
import { toLocalIsoDate } from '../../../../shared/presentation/local-date';
import { navigateHome } from '../../../../shared/presentation/navigate-home';
import { RoastSessionsApi } from '../../../application/roast-sessions.api';
import type { RoastSession } from '../../../domain/model/roast-session.entity';
import { roastLossPercent, roastWeightsError, type RoastWeightsError } from '../../../domain/model/roast-yield';

const REASON_MAX_LENGTH = 25;

/** US18 - Registro de tuestes: mueve stock de verde a tostado. */
@Component({
  selector: 'app-roast-sessions-page',
  standalone: true,
  imports: [MatToolbar, ToolbarComponent, TranslatePipe, FormsModule, DecimalPipe, MatSnackBarModule],
  templateUrl: './roast-sessions-page.component.html',
  styleUrls: ['../../../../shared/presentation/panel-page.css'],
})
export class RoastSessionsPageComponent implements OnInit {
  readonly today = toLocalIsoDate(new Date());
  loading = true;
  saving = false;
  sessions: RoastSession[] = [];
  greenLots: CoffeeLot[] = [];
  private profiles: RoastProfile[] = [];

  greenLotId: number | null = null;
  roastProfileId: number | null = null;
  greenKg: number | null = null;
  roastedKg: number | null = null;
  roastedOn = this.today;

  constructor(
    private readonly api: RoastSessionsApi,
    private readonly lotsApi: CoffeeLotApi,
    private readonly profilesApi: RoastProfileApi,
    private readonly router: Router,
    private readonly authService: AuthService,
    private readonly snackBar: MatSnackBar,
    private readonly translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    forkJoin({
      sessions: this.api.getAll(),
      lots: this.lotsApi.getAll(),
      profiles: this.profilesApi.getAll().pipe(catchError(() => of([] as RoastProfile[]))),
    }).subscribe({
      next: ({ sessions, lots, profiles }) => {
        this.sessions = sessions;
        this.profiles = profiles;
        this.greenLots = lots.filter(
          (l) => l.status === 'green' && l.record_status !== 'anulado' && Number(l.weight) > 0,
        );
        this.loading = false;
      },
      error: (err: Error) => {
        this.loading = false;
        this.notify(err.message);
      },
    });
  }

  get lotProfiles(): RoastProfile[] {
    return this.profiles.filter((p) => Number(p.lot) === this.greenLotId);
  }

  get lossPreview(): number | null {
    return roastLossPercent(this.greenKg, this.roastedKg);
  }

  get weightsError(): RoastWeightsError | null {
    const lot = this.greenLots.find((l) => l.id === this.greenLotId);
    if (!lot || !this.greenKg || !this.roastedKg) {
      return null;
    }
    return roastWeightsError(this.greenKg, this.roastedKg, Number(lot.weight));
  }

  get canSave(): boolean {
    return (
      !this.saving &&
      this.greenLotId !== null &&
      this.lossPreview !== null &&
      this.weightsError === null &&
      !!this.roastedOn &&
      this.roastedOn <= this.today
    );
  }

  onLotChange(): void {
    this.roastProfileId = null;
  }

  save(): void {
    if (!this.canSave) {
      return;
    }
    this.saving = true;
    this.api
      .register({
        greenLotId: this.greenLotId!,
        roastProfileId: this.roastProfileId,
        greenKg: this.greenKg!,
        roastedKg: this.roastedKg!,
        roastedOn: this.roastedOn,
      })
      .subscribe({
        next: () => {
          this.saving = false;
          this.greenLotId = null;
          this.roastProfileId = null;
          this.greenKg = null;
          this.roastedKg = null;
          this.notify(this.translate.instant('ROAST_SESSIONS.SAVED'));
          this.load();
        },
        error: (err: Error) => this.fail(err),
      });
  }

  annul(session: RoastSession): void {
    const reason = prompt(this.translate.instant('ROAST_SESSIONS.ANNUL_PROMPT'))?.trim();
    if (!reason) {
      return;
    }
    this.saving = true;
    this.api.annull(session.id, reason.slice(0, REASON_MAX_LENGTH)).subscribe({
      next: () => {
        this.saving = false;
        this.notify(this.translate.instant('ROAST_SESSIONS.ANNULLED'));
        this.load();
      },
      error: (err: Error) => this.fail(err),
    });
  }

  goToHome(): void {
    navigateHome(this.router, this.authService);
  }

  private fail(err: Error): void {
    this.saving = false;
    this.notify(err.message);
  }

  private notify(message: string): void {
    this.snackBar.open(message, undefined, { duration: 4000 });
  }
}
