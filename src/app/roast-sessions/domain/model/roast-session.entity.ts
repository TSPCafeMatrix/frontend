import type { BaseEntity } from '../../../shared/infrastructure/base-entity';

/** US18 - Tueste real: consume un lote verde y produce un lote tostado. */
export interface RoastSession extends BaseEntity {
  userId: number;
  greenLotId: number | null;
  greenLotName: string | null;
  roastedLotId: number | null;
  roastedLotName: string | null;
  roastProfileId: number | null;
  greenKg: number;
  roastedKg: number;
  lossPercent: number;
  yieldPercent: number;
  roastedOn: string;
  status: 'activo' | 'anulado';
  annulmentReason: string;
}

export interface RegisterRoastSession {
  greenLotId: number;
  roastProfileId: number | null;
  greenKg: number;
  roastedKg: number;
  roastedOn: string;
}

export interface LotEfficiency {
  lotId: number | null;
  lotName: string | null;
  sessionCount: number;
  greenKg: number;
  roastedKg: number;
  lossPercent: number;
  yieldPercent: number;
}

export interface DateEfficiency {
  date: string;
  sessionCount: number;
  greenKg: number;
  roastedKg: number;
  lossPercent: number;
  yieldPercent: number;
}

export interface Efficiency {
  sessionCount: number;
  greenKg: number;
  roastedKg: number;
  lossPercent: number | null;
  yieldPercent: number | null;
  byLot: LotEfficiency[];
  evolution: DateEfficiency[];
}
