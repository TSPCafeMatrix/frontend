import type { ProductionCostRecord } from '../../../production-cost-record/domain/model/production-cost-record.entity';

export interface CostIndicators {
  currency: string;
  recordCount: number;
  totalCost: number;
  costPerKg: number;
  suggestedPrice: number;
  marginPercent: number;
  directPercent: number;
}

const ratio = (a: number, b: number): number => (b > 0 ? a / b : 0);

/** Indicadores por moneda, ponderados por kg; los registros anulados no cuentan. */
export function costIndicators(records: readonly ProductionCostRecord[]): CostIndicators[] {
  const active = records.filter((r) => r.status !== 'anulado');
  const currencies = [...new Set(active.map((r) => r.currency))].sort();
  return currencies.map((currency) => {
    const rows = active.filter((r) => r.currency === currency);
    const sum = (value: (r: ProductionCostRecord) => number): number =>
      rows.reduce((total, r) => total + value(r), 0);
    const kg = sum((r) => r.totalKg);
    const totalCost = sum((r) => r.totalCost);
    const costPerKg = ratio(totalCost, kg);
    const suggestedPrice = ratio(sum((r) => r.suggestedPrice * r.totalKg), kg);
    return {
      currency,
      recordCount: rows.length,
      totalCost,
      costPerKg,
      suggestedPrice,
      marginPercent: ratio(suggestedPrice - costPerKg, suggestedPrice) * 100,
      directPercent: ratio(sum((r) => r.totalDirectCost), totalCost) * 100,
    };
  });
}
