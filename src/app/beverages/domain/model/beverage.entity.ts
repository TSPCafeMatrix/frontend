import type { BaseEntity } from '../../../shared/infrastructure/base-entity';

/** Insumo de una bebida: cuánto se usa y cuánto cuesta cada unidad. */
export interface BeverageSupply {
  name: string;
  quantity: number;
  unit: string;
  unitCost: number;
}

/** US14 - Bebida de la carta con sus insumos y precio de venta. */
export interface Beverage extends BaseEntity {
  userId: number;
  name: string;
  category: string;
  description: string;
  salePrice: number;
  recipeId: number | null;
  supplies: BeverageSupply[];
  /** Calculados por el backend. */
  totalCost: number;
  margin: number;
  marginPercentage: number;
}

export const BEVERAGE_CATEGORIES = ['Caliente', 'Fría', 'Especial', 'Sin cafeína'] as const;

export const SUPPLY_UNITS = ['g', 'kg', 'ml', 'l', 'unidad'] as const;
