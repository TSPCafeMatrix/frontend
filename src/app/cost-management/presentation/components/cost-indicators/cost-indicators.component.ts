import { DecimalPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import type { ProductionCostRecord } from '../../../../production-cost-record/domain/model/production-cost-record.entity';
import { costIndicators, type CostIndicators } from '../../../domain/model/cost-indicators';

/** US17 - Dashboard económico. */
@Component({
  selector: 'app-cost-indicators',
  standalone: true,
  imports: [DecimalPipe, TranslatePipe],
  templateUrl: './cost-indicators.component.html',
  styleUrls: ['../../../../shared/presentation/panel-page.css'],
})
export class CostIndicatorsComponent {
  indicators: CostIndicators[] = [];

  @Input() set records(records: ProductionCostRecord[]) {
    this.indicators = costIndicators(records);
  }
}
