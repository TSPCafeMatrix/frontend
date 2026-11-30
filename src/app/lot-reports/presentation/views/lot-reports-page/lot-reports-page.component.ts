import { DecimalPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatToolbar } from '@angular/material/toolbar';
import { Router } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { AuthService } from '../../../../auth/infrastructure/AuthService';
import { CoffeeLotApi } from '../../../../coffee-lot/application/coffee-lot.api';
import type { CoffeeLot } from '../../../../coffee-lot/domain/model/coffee-lot.entity';
import { ToolbarComponent } from '../../../../public/presentation/components/toolbar/toolbar.component';
import { toLocalIsoDate } from '../../../../shared/presentation/local-date';
import { navigateHome } from '../../../../shared/presentation/navigate-home';
import { LotReportsApi } from '../../../application/lot-reports.api';
import { lotReportCsv, lotReportFileName } from '../../../domain/model/lot-report-csv';
import type { LotReport } from '../../../domain/model/lot-report.entity';

/** US19 - Reporte consolidado por lote, exportable a CSV e imprimible. */
@Component({
  selector: 'app-lot-reports-page',
  standalone: true,
  imports: [MatToolbar, ToolbarComponent, TranslatePipe, FormsModule, DecimalPipe],
  templateUrl: './lot-reports-page.component.html',
  styleUrls: ['../../../../shared/presentation/panel-page.css', './lot-reports-page.component.css'],
})
export class LotReportsPageComponent implements OnInit {
  lots: CoffeeLot[] = [];
  lotId: number | null = null;
  report: LotReport | null = null;
  loading = false;
  error: string | null = null;

  constructor(
    private readonly api: LotReportsApi,
    private readonly lotsApi: CoffeeLotApi,
    private readonly router: Router,
    private readonly authService: AuthService,
    private readonly translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.lotsApi.getAll().subscribe({
      next: (lots) => (this.lots = lots.filter((l) => l.record_status !== 'anulado')),
      error: (err: Error) => (this.error = err.message),
    });
  }

  generate(): void {
    if (this.lotId === null) {
      return;
    }
    this.loading = true;
    this.error = null;
    this.report = null;
    this.api.getByLotId(this.lotId).subscribe({
      next: (report) => {
        this.report = report;
        this.loading = false;
      },
      error: (err: Error) => {
        this.error = err.message;
        this.loading = false;
      },
    });
  }

  exportCsv(): void {
    if (!this.report) {
      return;
    }
    const csv = lotReportCsv(this.report, (key) => this.translate.instant(`LOT_REPORTS.FIELDS.${key}`));
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = lotReportFileName(this.report.lotName, toLocalIsoDate(new Date()));
    link.click();
    URL.revokeObjectURL(url);
  }

  print(): void {
    window.print();
  }

  goToHome(): void {
    navigateHome(this.router, this.authService);
  }
}
