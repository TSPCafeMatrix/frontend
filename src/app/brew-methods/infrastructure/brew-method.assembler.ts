import type { BaseAssembler } from '../../shared/infrastructure/base-assembler';
import type { BrewMethod } from '../domain/model/brew-method.entity';
import type { BrewMethodListResponse, BrewMethodResource, SaveBrewMethodBody } from './brew-method.response';

const textOrNull = (v: string | null | undefined): string | null => v?.trim() || null;

export class BrewMethodAssembler implements BaseAssembler<BrewMethod, BrewMethodResource, BrewMethodListResponse> {
  toEntityFromResource(r: BrewMethodResource): BrewMethod {
    return {
      id: r.id,
      userId: r.userId,
      name: r.name ?? '',
      method: r.method ?? '',
      equipment: r.equipment ?? '',
      doseGrams: Number(r.doseGrams),
      waterMl: Number(r.waterMl),
      waterTemperatureC: Number(r.waterTemperatureC),
      brewTimeSeconds: Number(r.brewTimeSeconds),
      grindCalibrationId: r.grindCalibrationId ?? null,
      notes: r.notes ?? '',
      ratio: Number(r.ratio),
      ratioLabel: r.ratioLabel ?? '',
    };
  }

  toResourceFromEntity(e: BrewMethod): BrewMethodResource {
    return { ...e, equipment: textOrNull(e.equipment), notes: textOrNull(e.notes) };
  }

  toEntitiesFromResponse(_response: BrewMethodListResponse): BrewMethod[] {
    return [];
  }

  toSaveBody(e: BrewMethod): SaveBrewMethodBody {
    return {
      name: e.name.trim(),
      method: e.method,
      equipment: textOrNull(e.equipment),
      doseGrams: Number(e.doseGrams),
      waterMl: Number(e.waterMl),
      waterTemperatureC: Number(e.waterTemperatureC),
      brewTimeSeconds: Number(e.brewTimeSeconds),
      grindCalibrationId: e.grindCalibrationId ? Number(e.grindCalibrationId) : null,
      notes: textOrNull(e.notes),
    };
  }
}
