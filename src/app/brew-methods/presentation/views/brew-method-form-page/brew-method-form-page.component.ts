import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { catchError, of } from 'rxjs';
import { MatToolbar } from '@angular/material/toolbar';
import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { ToolbarComponent } from '../../../../public/presentation/components/toolbar/toolbar.component';
import { AuthService } from '../../../../auth/infrastructure/AuthService';
import { GrindCalibrationApi } from '../../../../grind-calibration/application/grind-calibration.api';
import type { GrindCalibrationEntry } from '../../../../grind-calibration/domain/model/grind-calibration-entry.entity';
import { navigateHome } from '../../../../shared/presentation/navigate-home';
import { BrewMethodsApi } from '../../../application/brew-methods.api';
import { BREW_METHOD_TYPES, type BrewMethod } from '../../../domain/model/brew-method.entity';
import { brewRatioLabel, formatBrewTime } from '../../../domain/model/brew-ratio';

@Component({
  selector: 'app-brew-method-form-page',
  standalone: true,
  imports: [
    MatToolbar, ToolbarComponent, TranslatePipe, ReactiveFormsModule, RouterLink, MatButton,
    MatFormFieldModule, MatInput, MatSelectModule, MatIconModule, MatSnackBarModule,
  ],
  templateUrl: './brew-method-form-page.component.html',
  styleUrls: ['./brew-method-form-page.component.css', '../brew-method-shell.css'],
})
export class BrewMethodFormPageComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  readonly types = BREW_METHOD_TYPES;
  calibrations: GrindCalibrationEntry[] = [];
  brewMethodId: number | null = null;
  saving = false;

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    method: ['', Validators.required],
    equipment: [''],
    doseGrams: [null as number | null, [Validators.required, Validators.min(0.1)]],
    waterMl: [null as number | null, [Validators.required, Validators.min(1)]],
    waterTemperatureC: [93 as number | null, [Validators.required, Validators.min(0), Validators.max(100)]],
    brewTimeSeconds: [null as number | null, [Validators.required, Validators.min(1)]],
    grindCalibrationId: [null as number | null],
    notes: [''],
  });

  constructor(
    private readonly api: BrewMethodsApi,
    private readonly calibrationsApi: GrindCalibrationApi,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly authService: AuthService,
    private readonly snackBar: MatSnackBar,
    private readonly translate: TranslateService,
  ) {}

  get isEdit(): boolean {
    return this.brewMethodId !== null;
  }

  ngOnInit(): void {
    this.calibrationsApi
      .getAll()
      .pipe(catchError(() => of([] as GrindCalibrationEntry[])))
      .subscribe((list) => (this.calibrations = list));

    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.brewMethodId = id;
      this.api.getById(id).subscribe({
        next: (m) =>
          this.form.patchValue({
            name: m.name,
            method: m.method,
            equipment: m.equipment,
            doseGrams: m.doseGrams,
            waterMl: m.waterMl,
            waterTemperatureC: m.waterTemperatureC,
            brewTimeSeconds: m.brewTimeSeconds,
            grindCalibrationId: m.grindCalibrationId,
            notes: m.notes,
          }),
        error: (err: Error) => {
          this.snackBar.open(err.message, undefined, { duration: 4000 });
          void this.router.navigate(['/brew-methods']);
        },
      });
    }
  }

  get ratioPreview(): string {
    return brewRatioLabel(this.form.value.doseGrams ?? null, this.form.value.waterMl ?? null);
  }

  get timePreview(): string {
    return formatBrewTime(this.form.value.brewTimeSeconds ?? null);
  }

  get waterNotAboveDose(): boolean {
    const { doseGrams, waterMl } = this.form.value;
    return Number(doseGrams) > 0 && Number(waterMl) > 0 && Number(waterMl) <= Number(doseGrams);
  }

  save(): void {
    if (this.form.invalid || this.waterNotAboveDose) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const method = {
      id: this.brewMethodId ?? 0,
      userId: 0,
      name: v.name ?? '',
      method: v.method ?? '',
      equipment: v.equipment ?? '',
      doseGrams: Number(v.doseGrams),
      waterMl: Number(v.waterMl),
      waterTemperatureC: Number(v.waterTemperatureC),
      brewTimeSeconds: Number(v.brewTimeSeconds),
      grindCalibrationId: v.grindCalibrationId ?? null,
      notes: v.notes ?? '',
      ratio: 0,
      ratioLabel: '',
    } satisfies BrewMethod;

    this.saving = true;
    const request$ = this.isEdit ? this.api.update(this.brewMethodId!, method) : this.api.create(method);
    request$.subscribe({
      next: () => {
        const key = this.isEdit ? 'BREW_METHODS.UPDATE_SUCCESS' : 'BREW_METHODS.CREATE_SUCCESS';
        this.snackBar.open(this.translate.instant(key), undefined, { duration: 3000 });
        void this.router.navigate(['/brew-methods']);
      },
      error: (err: Error) => {
        this.saving = false;
        this.snackBar.open(err.message, undefined, { duration: 5000 });
      },
    });
  }

  cancel(): void {
    void this.router.navigate(['/brew-methods']);
  }

  goToHome(): void {
    navigateHome(this.router, this.authService);
  }
}
