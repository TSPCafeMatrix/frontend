/**
 * Cálculos para la vista previa del formulario de métodos de preparación.
 * Replican las reglas del aggregate BrewMethod del backend, que es la fuente de verdad.
 */

export function brewRatio(doseGrams: number | null, waterMl: number | null): number | null {
  const dose = Number(doseGrams);
  const water = Number(waterMl);
  if (!(dose > 0) || !(water > 0)) {
    return null;
  }
  return Math.round((water / dose + Number.EPSILON) * 10) / 10;
}

export function brewRatioLabel(doseGrams: number | null, waterMl: number | null): string {
  const ratio = brewRatio(doseGrams, waterMl);
  return ratio === null ? '—' : `1:${ratio.toFixed(1)}`;
}

export function formatBrewTime(seconds: number | null): string {
  const total = Number(seconds);
  if (!(total > 0)) {
    return '—';
  }
  const minutes = Math.floor(total / 60);
  const rest = String(Math.round(total % 60)).padStart(2, '0');
  return `${minutes}:${rest}`;
}
