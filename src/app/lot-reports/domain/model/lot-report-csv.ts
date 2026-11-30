import type { LotReport } from './lot-report.entity';

type Cell = string | number | null;

/** Un valor que empieza como fórmula se ejecutaría al abrir el archivo en una planilla. */
function cell(value: Cell): string {
  const text = value === null ? '' : String(value);
  const safe = typeof value === 'string' && /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function lotReportCsv(report: LotReport, label: (key: string) => string): string {
  const rows: [string, Cell][] = [
    [label('LOT'), report.lotName],
    [label('COFFEE_TYPE'), report.coffeeType],
    [label('ORIGIN'), report.origin],
    [label('SUPPLIER'), report.supplierName],
    [label('STATUS'), label(`STATUS_${report.status.toUpperCase()}`)],
    [label('STOCK_ORIGINAL'), report.stock.originalKg],
    [label('STOCK_AVAILABLE'), report.stock.availableKg],
    [label('STOCK_ROASTED'), report.stock.roastedAvailableKg],
    [label('STOCK_CONSUMED'), report.stock.consumedKg],
    ...report.costs.flatMap((c): [string, Cell][] => [
      [`${label('COST_TOTAL')} (${c.currency})`, c.totalCost],
      [`${label('COST_PER_KG')} (${c.currency})`, c.costPerKg],
    ]),
    [label('CUPPING_SESSIONS'), report.cupping.sessionCount],
    [label('CUPPING_SCORE'), report.cupping.score],
    [label('ROAST_SESSIONS'), report.roasting.sessionCount],
    [label('ROAST_LOSS'), report.roasting.lossPercent],
    [label('ROAST_YIELD'), report.roasting.yieldPercent],
    ...(report.sourceLot ? [[label('SOURCE_LOT'), report.sourceLot.lotName] as [string, Cell]] : []),
    ...report.roastedLots.map((l): [string, Cell] => [`${label('ROASTED_LOT')}: ${l.lotName}`, l.availableKg]),
  ];
  return '\uFEFF' + rows.map(([k, v]) => `${cell(k)},${cell(v)}`).join('\r\n');
}

export function lotReportFileName(lotName: string, date: string): string {
  const slug = lotName
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `reporte-${slug || 'lote'}-${date}.csv`;
}
