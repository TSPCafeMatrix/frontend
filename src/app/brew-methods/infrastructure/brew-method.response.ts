import type { BaseResource, BaseResponse } from '../../shared/infrastructure/base-resource';

export interface BrewMethodListResponse extends BaseResponse {}

export interface BrewMethodResource extends BaseResource {
  userId: number;
  name: string;
  method: string;
  equipment: string | null;
  doseGrams: number;
  waterMl: number;
  waterTemperatureC: number;
  brewTimeSeconds: number;
  grindCalibrationId: number | null;
  notes: string | null;
  ratio: number;
  ratioLabel: string;
}

/** Cuerpo de POST/PUT /api/v1/brew-methods. */
export interface SaveBrewMethodBody {
  name: string;
  method: string;
  equipment: string | null;
  doseGrams: number;
  waterMl: number;
  waterTemperatureC: number;
  brewTimeSeconds: number;
  grindCalibrationId: number | null;
  notes: string | null;
}
