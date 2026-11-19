import type { BaseResource, BaseResponse } from '../../shared/infrastructure/base-resource';

export interface BeverageListResponse extends BaseResponse {}

export interface BeverageSupplyResource {
  name: string;
  quantity: number;
  unit: string;
  unitCost: number;
}

export interface BeverageResource extends BaseResource {
  userId: number;
  name: string;
  category: string;
  description: string | null;
  salePrice: number;
  recipeId: number | null;
  supplies: BeverageSupplyResource[];
  totalCost: number;
  margin: number;
  marginPercentage: number;
}

/** Cuerpo de POST/PUT /api/v1/beverages. */
export interface SaveBeverageBody {
  name: string;
  category: string;
  description: string | null;
  salePrice: number;
  recipeId: number | null;
  supplies: BeverageSupplyResource[];
}
