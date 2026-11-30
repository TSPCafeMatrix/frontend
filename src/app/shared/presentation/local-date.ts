/** Fecha local {@code yyyy-MM-dd}, sin pasar por UTC (evita cambiar de día). */
export function toLocalIsoDate(date: Date): string {
  const pad = (n: number): string => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
