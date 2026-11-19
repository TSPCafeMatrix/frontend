import type { BaseAssembler } from '../../shared/infrastructure/base-assembler';
import type { Beverage, BeverageSupply } from '../domain/model/beverage.entity';
import type {
  BeverageListResponse,
  BeverageResource,
  BeverageSupplyResource,
  SaveBeverageBody,
} from './beverage.response';

const isFilled = (s: BeverageSupply): boolean => !!s.name?.trim() && Number(s.quantity) > 0;

export class BeverageAssembler implements BaseAssembler<Beverage, BeverageResource, BeverageListResponse> {
  toEntityFromResource(r: BeverageResource): Beverage {
    return {
      id: r.id,
      userId: r.userId,
      name: r.name ?? '',
      category: r.category ?? '',
      description: r.description ?? '',
      salePrice: Number(r.salePrice),
      recipeId: r.recipeId ?? null,
      supplies: (r.supplies ?? []).map((s) => ({
        name: s.name,
        quantity: Number(s.quantity),
        unit: s.unit,
        unitCost: Number(s.unitCost),
      })),
      totalCost: Number(r.totalCost),
      margin: Number(r.margin),
      marginPercentage: Number(r.marginPercentage),
    };
  }

  toResourceFromEntity(e: Beverage): BeverageResource {
    return { ...e, description: e.description || null };
  }

  toEntitiesFromResponse(_response: BeverageListResponse): Beverage[] {
    return [];
  }

  toSaveBody(e: Beverage): SaveBeverageBody {
    return {
      name: e.name.trim(),
      category: e.category.trim(),
      description: e.description?.trim() || null,
      salePrice: Number(e.salePrice),
      recipeId: e.recipeId ?? null,
      supplies: e.supplies.filter(isFilled).map(
        (s): BeverageSupplyResource => ({
          name: s.name.trim(),
          quantity: Number(s.quantity),
          unit: s.unit.trim(),
          unitCost: Number(s.unitCost),
        }),
      ),
    };
  }
}
