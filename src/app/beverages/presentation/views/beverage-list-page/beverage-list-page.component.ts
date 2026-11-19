import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatToolbar } from '@angular/material/toolbar';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatFormField, MatInput, MatPrefix, MatSuffix } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { ToolbarComponent } from '../../../../public/presentation/components/toolbar/toolbar.component';
import { AuthService } from '../../../../auth/infrastructure/AuthService';
import { BeveragesApi } from '../../../application/beverages.api';
import type { Beverage } from '../../../domain/model/beverage.entity';
import { navigateHome } from '../../../../shared/presentation/navigate-home';

@Component({
  selector: 'app-beverage-list-page',
  standalone: true,
  imports: [
    MatToolbar, ToolbarComponent, TranslatePipe, FormsModule, CurrencyPipe, DecimalPipe,
    MatButton, MatIconButton, MatFormField, MatInput, MatPrefix, MatSuffix, MatIconModule,
    MatTableModule, MatSnackBarModule,
  ],
  templateUrl: './beverage-list-page.component.html',
  styleUrls: ['./beverage-list-page.component.css', '../beverage-shell.css'],
})
export class BeverageListPageComponent implements OnInit {
  search = '';
  loading = true;
  beverages: Beverage[] = [];
  filtered: Beverage[] = [];
  readonly columns = ['name', 'category', 'salePrice', 'totalCost', 'margin', 'actions'];

  constructor(
    private readonly api: BeveragesApi,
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
    this.api.getAll().subscribe({
      next: (list) => {
        this.beverages = list;
        this.filter();
        this.loading = false;
      },
      error: (err: Error) => {
        this.beverages = [];
        this.filtered = [];
        this.loading = false;
        this.snackBar.open(err.message, undefined, { duration: 4000 });
      },
    });
  }

  filter(): void {
    const q = this.search.trim().toLowerCase();
    this.filtered = this.beverages.filter(
      (b) =>
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.supplies.some((s) => s.name.toLowerCase().includes(q)),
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
    void this.router.navigate(['/beverages/new']);
  }

  goToEdit(id: number): void {
    void this.router.navigate(['/beverages/edit', id]);
  }

  remove(beverage: Beverage): void {
    const question = this.translate.instant('BEVERAGES.DELETE_CONFIRMATION', { name: beverage.name });
    if (!confirm(question)) {
      return;
    }
    this.api.delete(beverage.id).subscribe({
      next: () => {
        this.snackBar.open(this.translate.instant('BEVERAGES.DELETE_SUCCESS'), undefined, { duration: 3000 });
        this.load();
      },
      error: (err: Error) => this.snackBar.open(err.message, undefined, { duration: 4000 }),
    });
  }
}
