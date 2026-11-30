import { DecimalPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatToolbar } from '@angular/material/toolbar';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { AuthService } from '../../../../auth/infrastructure/AuthService';
import { ToolbarComponent } from '../../../../public/presentation/components/toolbar/toolbar.component';
import { toLocalIsoDate } from '../../../../shared/presentation/local-date';
import { navigateHome } from '../../../../shared/presentation/navigate-home';
import { RoastSessionsApi } from '../../../application/roast-sessions.api';
import { evolutionPoints, type ChartPoint, type ChartSize } from '../../../domain/model/evolution-chart';
import type { Efficiency } from '../../../domain/model/roast-session.entity';

const CHART: ChartSize = { width: 800, height: 220, padding: 32 };
const DEFAULT_PERIOD_DAYS = 30;

/** US18 - Merma y rendimiento por lote y su evolución en un periodo. */
@Component({
  selector: 'app-efficiency-page',
  standalone: true,
  imports: [MatToolbar, ToolbarComponent, TranslatePipe, FormsModule, DecimalPipe],
  templateUrl: './efficiency-page.component.html',
  styleUrls: ['../../../../shared/presentation/panel-page.css', './efficiency-page.component.css'],
})
export class EfficiencyPageComponent implements OnInit {
  readonly today = toLocalIsoDate(new Date());
  readonly chart = CHART;
  readonly baseline = CHART.height - CHART.padding;
  readonly viewBox = `0 0 ${CHART.width} ${CHART.height}`;
  from = toLocalIsoDate(new Date(Date.now() - DEFAULT_PERIOD_DAYS * 86_400_000));
  to = this.today;
  loading = false;
  error: string | null = null;
  data: Efficiency | null = null;
  points: ChartPoint[] = [];
  polyline = '';

  constructor(
    private readonly api: RoastSessionsApi,
    private readonly router: Router,
    private readonly authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  get invalidPeriod(): boolean {
    return !!this.from && !!this.to && this.from > this.to;
  }

  load(): void {
    if (this.invalidPeriod) {
      return;
    }
    this.loading = true;
    this.error = null;
    this.api.efficiency(this.from, this.to).subscribe({
      next: (data) => {
        this.data = data;
        this.points = evolutionPoints(data.evolution.map((e) => e.lossPercent), CHART);
        this.polyline = this.points.map((p) => `${p.x},${p.y}`).join(' ');
        this.loading = false;
      },
      error: (err: Error) => {
        this.data = null;
        this.error = err.message;
        this.loading = false;
      },
    });
  }

  goToHome(): void {
    navigateHome(this.router, this.authService);
  }
}
