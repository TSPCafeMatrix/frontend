import { lotReportCsv, lotReportFileName } from './lot-report-csv';
import type { LotReport } from './lot-report.entity';

const report = (over: Partial<LotReport> = {}): LotReport => ({
  lotId: 1,
  lotName: 'Lote Norte',
  coffeeType: 'Arábica',
  origin: 'Cajamarca',
  supplierName: 'Finca Sol',
  status: 'green',
  stock: { originalKg: 50, availableKg: 40, roastedAvailableKg: 6.5, consumedKg: 2 },
  costs: [{ currency: 'PEN', recordCount: 2, totalCost: 600, costPerKg: 12 }],
  cupping: { sessionCount: 1, score: 8.25 },
  roasting: { sessionCount: 1, lossPercent: 15, yieldPercent: 85 },
  sourceLot: null,
  roastedLots: [{ lotId: 2, lotName: 'Lote Norte Tueste 1', availableKg: 6.5 }],
  ...over,
});
const label = (key: string): string => key;

describe('lot-report-csv (US19 exportación)', () => {
  it('incluye costos, stock y puntaje de cata', () => {
    const csv = lotReportCsv(report(), label);
    expect(csv).toContain('"STOCK_AVAILABLE","40"');
    expect(csv).toContain('"COST_TOTAL (PEN)","600"');
    expect(csv).toContain('"CUPPING_SCORE","8.25"');
    expect(csv).toContain('"ROASTED_LOT: Lote Norte Tueste 1","6.5"');
  });

  it('empieza con BOM para que Excel lea las tildes', () => {
    expect(lotReportCsv(report(), label).startsWith('\uFEFF')).toBeTrue();
  });

  it('deja vacío lo que no tiene datos en vez de inventar ceros', () => {
    const csv = lotReportCsv(report({ cupping: { sessionCount: 0, score: null }, costs: [] }), label);
    expect(csv).toContain('"CUPPING_SCORE",""');
    expect(csv).not.toContain('COST_TOTAL');
  });

  it('escapa comillas y neutraliza fórmulas', () => {
    const csv = lotReportCsv(report({ origin: '=HYPERLINK("x")' }), label);
    expect(csv).toContain(`"'=HYPERLINK(""x"")"`);
  });

  it('arma un nombre de archivo seguro', () => {
    expect(lotReportFileName('Lote Ñandú 1', '2026-11-30')).toBe('reporte-lote-nandu-1-2026-11-30.csv');
  });
});
