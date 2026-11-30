import { DecimalPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import type { CoffeeLot } from '../../../../coffee-lot/domain/model/coffee-lot.entity';
import type { RoastSession } from '../../../../roast-sessions/domain/model/roast-session.entity';
import { stockAlerts, type StockAlert } from '../../../domain/model/stock-alerts';

/** US16 - Alertas de stock y movimientos de verde a tostado. */
@Component({
  selector: 'app-stock-overview',
  standalone: true,
  imports: [DecimalPipe, RouterLink, TranslatePipe],
  templateUrl: './stock-overview.component.html',
  styleUrls: ['../../../../shared/presentation/panel-page.css'],
  styles: [':host { display: block; margin-top: 1.5rem; }'],
})
export class StockOverviewComponent {
  alerts: StockAlert[] = [];
  movements: RoastSession[] = [];

  @Input() set lots(lots: CoffeeLot[]) {
    this.alerts = stockAlerts(lots);
  }

  @Input() set sessions(sessions: RoastSession[]) {
    this.movements = sessions.filter((s) => s.status === 'activo');
  }
}
