import type { CoffeeLot } from '../../../coffee-lot/domain/model/coffee-lot.entity';
import { isLowStock, stockAlerts } from './stock-alerts';

const lot = (over: Partial<CoffeeLot>): CoffeeLot =>
  ({ id: 1, lot_name: 'Lote', weight: 50, original_weight: 50, status: 'green', record_status: 'activo', ...over }) as CoffeeLot;

describe('stock-alerts (US16 alertas de inventario)', () => {
  it('no alerta con stock por encima del 20% del peso original', () => {
    expect(stockAlerts([lot({ weight: 10.01 })])).toEqual([]);
  });

  it('alerta stock bajo desde el 20% y agotado en cero, primero lo más urgente', () => {
    const alerts = stockAlerts([lot({ id: 1, weight: 10 }), lot({ id: 2, weight: 0 })]);
    expect(alerts.map((a) => [a.lotId, a.level])).toEqual([
      [2, 'OUT'],
      [1, 'LOW'],
    ]);
  });

  it('el nivel por tipo usa el mismo criterio que las alertas', () => {
    expect(isLowStock(8, 50)).toBeTrue();
    expect(isLowStock(10.01, 50)).toBeFalse();
    expect(isLowStock(0, 0)).toBeTrue();
  });

  it('ignora lotes anulados', () => {
    expect(stockAlerts([lot({ weight: 0, record_status: 'anulado' })])).toEqual([]);
  });
});
