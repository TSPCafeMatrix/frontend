import type { BaseEntity } from '../../../shared/infrastructure/base-entity';

/** US13 - Método de preparación estándar del barista. */
export interface BrewMethod extends BaseEntity {
  userId: number;
  name: string;
  method: string;
  equipment: string;
  doseGrams: number;
  waterMl: number;
  waterTemperatureC: number;
  brewTimeSeconds: number;
  grindCalibrationId: number | null;
  notes: string;
  /** Calculados por el backend. */
  ratio: number;
  ratioLabel: string;
}

/** Catálogo compartido con las recetas (valores del backend → etiqueta visible). */
export const BREW_METHOD_TYPES: ReadonlyArray<{ value: string; label: string }> = [
  { value: 'espresso', label: 'Espresso' },
  { value: 'v60', label: 'V60' },
  { value: 'chemex', label: 'Chemex' },
  { value: 'pour-over', label: 'Pour over' },
  { value: 'french-press', label: 'Prensa francesa' },
  { value: 'aeropress', label: 'AeroPress' },
  { value: 'clever', label: 'Clever' },
  { value: 'cold-brew', label: 'Cold brew' },
];

export const brewMethodTypeLabel = (value: string): string =>
  BREW_METHOD_TYPES.find((t) => t.value === value)?.label ?? value;
