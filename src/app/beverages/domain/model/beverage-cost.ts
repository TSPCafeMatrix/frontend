import type { BeverageSupply } from './beverage.entity';

/**
 * Cálculos de costo y margen para la vista previa del formulario.
 * Replican las reglas del aggregate Beverage del backend, que es la fuente de verdad.
 */

const round = (value: number, decimals: number): number => {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
};

const isComplete = (s: BeverageSupply | null | undefined): s is BeverageSupply =>
  !!s && Number(s.quantity) > 0 && Number(s.unitCost) >= 0 && s.unitCost !== null;

export function supplyCost(supply: BeverageSupply): number {
  return round(Number(supply.quantity) * Number(supply.unitCost), 2);
}

export function beverageCost(supplies: BeverageSupply[]): number {
  return round(
    supplies.filter(isComplete).reduce((total, s) => total + supplyCost(s), 0),
    2,
  );
}

export function beverageMargin(salePrice: number, supplies: BeverageSupply[]): number {
  return round(Number(salePrice || 0) - beverageCost(supplies), 2);
}

export function beverageMarginPercentage(salePrice: number, supplies: BeverageSupply[]): number {
  const price = Number(salePrice || 0);
  if (price <= 0) {
    return 0;
  }
  return round((beverageMargin(price, supplies) * 100) / price, 1);
}
