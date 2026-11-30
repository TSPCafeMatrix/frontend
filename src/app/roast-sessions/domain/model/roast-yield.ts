/** Vista previa del formulario; la fuente de verdad es el aggregate RoastSession del backend. */
export type RoastWeightsError = 'DECIMALS' | 'ABOVE_STOCK' | 'ROASTED_NOT_BELOW_GREEN';

const hasTwoDecimalsAtMost = (n: number): boolean => Math.abs(Math.round(n * 100) - n * 100) < 1e-6;

export function roastLossPercent(greenKg: number | null, roastedKg: number | null): number | null {
  const green = Number(greenKg);
  const roasted = Number(roastedKg);
  if (!(green > 0) || !(roasted > 0) || roasted >= green) {
    return null;
  }
  return Math.round((100 - (roasted / green) * 100 + Number.EPSILON) * 100) / 100;
}

export function roastWeightsError(
  greenKg: number,
  roastedKg: number,
  availableKg: number,
): RoastWeightsError | null {
  if (!hasTwoDecimalsAtMost(greenKg) || !hasTwoDecimalsAtMost(roastedKg)) {
    return 'DECIMALS';
  }
  if (greenKg > availableKg) {
    return 'ABOVE_STOCK';
  }
  return roastedKg >= greenKg ? 'ROASTED_NOT_BELOW_GREEN' : null;
}
