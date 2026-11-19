import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatToolbar } from '@angular/material/toolbar';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { ToolbarComponent } from '../../../../public/presentation/components/toolbar/toolbar.component';
import { AuthService } from '../../../../auth/infrastructure/AuthService';
import { BeveragesApi } from '../../../application/beverages.api';
import {
  BEVERAGE_CATEGORIES,
  SUPPLY_UNITS,
  type Beverage,
  type BeverageSupply,
} from '../../../domain/model/beverage.entity';
import {
  beverageCost,
  beverageMargin,
  beverageMarginPercentage,
  supplyCost,
} from '../../../domain/model/beverage-cost';
import { navigateHome } from '../../../../shared/presentation/navigate-home';

@Component({
  selector: 'app-beverage-form-page',
  standalone: true,
  imports: [
    MatToolbar, ToolbarComponent, TranslatePipe, ReactiveFormsModule, CurrencyPipe, DecimalPipe,
    MatButton, MatIconButton, MatFormFieldModule, MatInput, MatSelectModule, MatIconModule, MatSnackBarModule,
  ],
  templateUrl: './beverage-form-page.component.html',
  styleUrls: ['./beverage-form-page.component.css', '../beverage-shell.css'],
})
export class BeverageFormPageComponent implements OnInit {
  readonly categories = BEVERAGE_CATEGORIES;
  readonly units = SUPPLY_UNITS;

  private readonly fb = inject(FormBuilder);

  beverageId: number | null = null;
  saving = false;

  readonly form: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    category: ['', Validators.required],
    description: [''],
    salePrice: [null as number | null, [Validators.required, Validators.min(0.01)]],
    supplies: this.fb.array<FormGroup>([]),
  });

  constructor(
    private readonly api: BeveragesApi,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly authService: AuthService,
    private readonly snackBar: MatSnackBar,
    private readonly translate: TranslateService,
  ) {}

  get supplies(): FormArray<FormGroup> {
    return this.form.get('supplies') as FormArray<FormGroup>;
  }

  get isEdit(): boolean {
    return this.beverageId !== null;
  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.beverageId = id;
      this.api.getById(id).subscribe({
        next: (b) => this.fill(b),
        error: (err: Error) => {
          this.snackBar.open(err.message, undefined, { duration: 4000 });
          void this.router.navigate(['/beverages']);
        },
      });
    } else {
      this.addSupply();
    }
  }

  private supplyGroup(s?: BeverageSupply): FormGroup {
    return this.fb.group({
      name: [s?.name ?? '', [Validators.required, Validators.maxLength(100)]],
      quantity: [s?.quantity ?? null, [Validators.required, Validators.min(0.001)]],
      unit: [s?.unit ?? 'g', Validators.required],
      unitCost: [s?.unitCost ?? null, [Validators.required, Validators.min(0)]],
    });
  }

  private fill(b: Beverage): void {
    this.form.patchValue({
      name: b.name,
      category: b.category,
      description: b.description,
      salePrice: b.salePrice,
    });
    this.supplies.clear();
    b.supplies.forEach((s) => this.supplies.push(this.supplyGroup(s)));
  }

  addSupply(): void {
    this.supplies.push(this.supplyGroup());
  }

  removeSupply(index: number): void {
    this.supplies.removeAt(index);
  }

  private currentSupplies(): BeverageSupply[] {
    return this.supplies.getRawValue() as BeverageSupply[];
  }

  rowCost(index: number): number {
    const s = this.supplies.at(index).getRawValue() as BeverageSupply;
    return Number(s.quantity) > 0 && s.unitCost !== null ? supplyCost(s) : 0;
  }

  get previewCost(): number {
    return beverageCost(this.currentSupplies());
  }

  get previewMargin(): number {
    return beverageMargin(this.form.value.salePrice, this.currentSupplies());
  }

  get previewMarginPct(): number {
    return beverageMarginPercentage(this.form.value.salePrice, this.currentSupplies());
  }

  save(): void {
    if (this.supplies.length === 0) {
      this.snackBar.open(this.translate.instant('BEVERAGES.ERRORS.NO_SUPPLIES'), undefined, { duration: 4000 });
      return;
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const beverage = {
      id: this.beverageId ?? 0,
      userId: 0,
      name: v.name,
      category: v.category,
      description: v.description,
      salePrice: Number(v.salePrice),
      recipeId: null,
      supplies: v.supplies as BeverageSupply[],
      totalCost: 0,
      margin: 0,
      marginPercentage: 0,
    } satisfies Beverage;

    this.saving = true;
    const request$ = this.isEdit ? this.api.update(this.beverageId!, beverage) : this.api.create(beverage);
    request$.subscribe({
      next: () => {
        const key = this.isEdit ? 'BEVERAGES.UPDATE_SUCCESS' : 'BEVERAGES.CREATE_SUCCESS';
        this.snackBar.open(this.translate.instant(key), undefined, { duration: 3000 });
        void this.router.navigate(['/beverages']);
      },
      error: (err: Error) => {
        this.saving = false;
        this.snackBar.open(err.message, undefined, { duration: 5000 });
      },
    });
  }

  cancel(): void {
    void this.router.navigate(['/beverages']);
  }

  goToHome(): void {
    navigateHome(this.router, this.authService);
  }
}
