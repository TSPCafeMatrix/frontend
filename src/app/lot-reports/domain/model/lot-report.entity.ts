export interface LotRef {
  lotId: number;
  lotName: string;
  availableKg: number;
}

/** US19 - Reporte consolidado; sin datos, los indicadores llegan en null. */
export interface LotReport {
  lotId: number;
  lotName: string;
  coffeeType: string;
  origin: string;
  supplierName: string;
  status: string;
  stock: { originalKg: number; availableKg: number; roastedAvailableKg: number; consumedKg: number };
  costs: { currency: string; recordCount: number; totalCost: number; costPerKg: number }[];
  cupping: { sessionCount: number; score: number | null };
  roasting: { sessionCount: number; lossPercent: number | null; yieldPercent: number | null };
  sourceLot: LotRef | null;
  roastedLots: LotRef[];
}
