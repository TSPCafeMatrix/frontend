import type { CoffeeLot } from '../../../coffee-lot/domain/model/coffee-lot.entity';

export const LOW_STOCK_RATIO = 0.2;

export interface StockAlert {
  lotId: number;
  lotName: string;
  status: string;
  availableKg: number;
  level: 'OUT' | 'LOW';
}

/** Criterio único de stock bajo, para lotes y para totales por tipo de café. */
export function isLowStock(availableKg: number, originalKg: number): boolean {
  return availableKg <= originalKg * LOW_STOCK_RATIO;
}

/** Cada lote se compara con su propio peso original: un lote chico no alerta por ser chico. */
export function stockAlerts(lots: readonly CoffeeLot[]): StockAlert[] {
  return lots
    .filter((lot) => lot.record_status !== 'anulado')
    .filter((lot) => isLowStock(Number(lot.weight), Number(lot.original_weight)))
    .map((lot): StockAlert => ({
      lotId: lot.id,
      lotName: lot.lot_name,
      status: lot.status,
      availableKg: Number(lot.weight),
      level: Number(lot.weight) <= 0 ? 'OUT' : 'LOW',
    }))
    .sort((a, b) => a.availableKg - b.availableKg);
}
