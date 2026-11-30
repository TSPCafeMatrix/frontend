export interface ChartSize {
  width: number;
  height: number;
  padding: number;
}

export interface ChartPoint {
  x: number;
  y: number;
}

/** Escala desde cero para no exagerar diferencias chicas de merma. */
export function evolutionPoints(values: readonly number[], size: ChartSize): ChartPoint[] {
  const max = Math.max(...values, 0) || 1;
  const innerWidth = size.width - size.padding * 2;
  const innerHeight = size.height - size.padding * 2;
  return values.map((value, i) => ({
    x: values.length === 1 ? size.width / 2 : size.padding + (innerWidth * i) / (values.length - 1),
    y: size.height - size.padding - (innerHeight * value) / max,
  }));
}
