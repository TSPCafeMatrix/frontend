import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MatToolbar } from '@angular/material/toolbar';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatFormField, MatInput, MatPrefix, MatSuffix } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { ToolbarComponent } from '../../../../public/presentation/components/toolbar/toolbar.component';
import { AuthService } from '../../../../auth/infrastructure/AuthService';
import { GrindCalibrationApi } from '../../../../grind-calibration/application/grind-calibration.api';
import { navigateHome } from '../../../../shared/presentation/navigate-home';
import { BrewMethodsApi } from '../../../application/brew-methods.api';
import { brewMethodTypeLabel, type BrewMethod } from '../../../domain/model/brew-method.entity';
import { formatBrewTime } from '../../../domain/model/brew-ratio';

@Component({
  selector: 'app-brew-method-list-page',
  standalone: true,
  imports: [
    MatToolbar, ToolbarComponent, TranslatePipe, FormsModule, MatButton, MatIconButton,
    MatFormField, MatInput, MatPrefix, MatSuffix, MatIconModule, MatTableModule, MatSnackBarModule,
  ],
  templateUrl: './brew-method-list-page.component.html',
  styleUrls: ['./brew-method-list-page.component.css', '../brew-method-shell.css'],
})
export class BrewMethodListPageComponent implements OnInit {
  search = '';
  loading = true;
  methods: BrewMethod[] = [];
  filtered: BrewMethod[] = [];
  private calibrationNames = new Map<number, string>();
  readonly columns = ['name', 'method', 'recipe', 'ratio', 'temperature', 'time', 'calibration', 'actions'];
  readonly typeLabel = brewMethodTypeLabel;
  readonly time = formatBrewTime;

  constructor(
    private readonly api: BrewMethodsApi,
    private readonly calibrationsApi: GrindCalibrationApi,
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
      methods: this.api.getAll(),
      calibrations: this.calibrationsApi.getAll().pipe(catchError(() => of([]))),
    }).subscribe({
      next: ({ methods, calibrations }) => {
        this.calibrationNames = new Map(calibrations.map((c) => [c.id, c.name]));
        this.methods = methods;
        this.filter();
        this.loading = false;
      },
      error: (err: Error) => {
        this.methods = [];
        this.filtered = [];
        this.loading = false;
        this.snackBar.open(err.message, undefined, { duration: 4000 });
      },
    });
  }

  calibrationName(id: number | null): string {
    return id ? (this.calibrationNames.get(id) ?? '—') : '—';
  }

  filter(): void {
    const q = this.search.trim().toLowerCase();
    this.filtered = this.methods.filter(
      (m) =>
        !q ||
        m.name.toLowerCase().includes(q) ||
        this.typeLabel(m.method).toLowerCase().includes(q) ||
        m.equipment.toLowerCase().includes(q),
    );
  }

  clearSearch(): void {
    this.search = '';
    this.filter();
  }

  goToHome(): void {
    navigateHome(this.router, this.authService);
  }

  goToCreate(): void {
    void this.router.navigate(['/brew-methods/new']);
  }

  goToEdit(id: number): void {
    void this.router.navigate(['/brew-methods/edit', id]);
  }

  remove(method: BrewMethod): void {
    if (!confirm(this.translate.instant('BREW_METHODS.DELETE_CONFIRMATION', { name: method.name }))) {
      return;
    }
    this.api.delete(method.id).subscribe({
      next: () => {
        this.snackBar.open(this.translate.instant('BREW_METHODS.DELETE_SUCCESS'), undefined, { duration: 3000 });
        this.load();
      },
      error: (err: Error) => this.snackBar.open(err.message, undefined, { duration: 4000 }),
    });
  }
}
