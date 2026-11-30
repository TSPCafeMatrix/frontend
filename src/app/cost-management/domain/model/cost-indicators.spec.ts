import type { ProductionCostRecord } from '../../../production-cost-record/domain/model/production-cost-record.entity';
import { costIndicators } from './cost-indicators';

const record = (over: Partial<ProductionCostRecord>): ProductionCostRecord =>
  ({
    status: 'registrado', currency: 'PEN', totalKg: 10, totalCost: 100, totalDirectCost: 80,
    totalIndirectCost: 20, suggestedPrice: 14.5, ...over,
  }) as ProductionCostRecord;

describe('cost-indicators (US17 dashboard económico)', () => {
  it('sin registros no hay indicadores', () => {
    expect(costIndicators([])).toEqual([]);
  });

  it('pondera costo, precio y margen por kg', () => {
    const [pen] = costIndicators([
      record({ totalKg: 10, totalCost: 100, suggestedPrice: 20 }),
      record({ totalKg: 30, totalCost: 500, suggestedPrice: 20 }),
    ]);
    expect(pen.recordCount).toBe(2);
    expect(pen.totalCost).toBe(600);
    expect(pen.costPerKg).toBe(15);
    expect(pen.suggestedPrice).toBe(20);
    expect(pen.marginPercent).toBe(25);
  });

  it('separa monedas y excluye anulados', () => {
    const result = costIndicators([
      record({}),
      record({ currency: 'USD', totalCost: 50 }),
      record({ status: 'anulado', totalCost: 999 }),
    ]);
    expect(result.map((r) => [r.currency, r.totalCost])).toEqual([
      ['PEN', 100],
      ['USD', 50],
    ]);
  });

  it('calcula la proporción de costos directos', () => {
    expect(costIndicators([record({})])[0].directPercent).toBe(80);
  });
});
