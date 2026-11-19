import { BeverageAssembler } from './beverage.assembler';
import type { BeverageResource } from './beverage.response';
import type { Beverage } from '../domain/model/beverage.entity';

describe('BeverageAssembler', () => {
  const assembler = new BeverageAssembler();

  it('convierte el resource del backend a entidad con números', () => {
    const resource = {
      id: 1, userId: 7, name: 'Latte', category: 'Caliente', description: null,
      salePrice: '12.00', recipeId: null,
      supplies: [{ name: 'Café molido', quantity: '18.000', unit: 'g', unitCost: '0.1000' }],
      totalCost: '1.80', margin: '10.20', marginPercentage: '85.0',
    } as unknown as BeverageResource;

    const entity = assembler.toEntityFromResource(resource);

    expect(entity.description).toBe('');
    expect(entity.salePrice).toBe(12);
    expect(entity.supplies[0].quantity).toBe(18);
    expect(entity.supplies[0].unitCost).toBe(0.1);
    expect(entity.totalCost).toBe(1.8);
    expect(entity.marginPercentage).toBe(85);
  });

  it('arma el body para guardar: recorta textos y descarta filas de insumo vacías', () => {
    const entity = {
      id: 0, userId: 0, name: '  Latte ', category: 'Caliente', description: '  ', salePrice: 12,
      recipeId: null, totalCost: 0, margin: 0, marginPercentage: 0,
      supplies: [
        { name: ' Café molido ', quantity: 18, unit: 'g', unitCost: 0.1 },
        { name: '', quantity: 0, unit: '', unitCost: 0 },
      ],
    } as Beverage;

    const body = assembler.toSaveBody(entity);

    expect(body.name).toBe('Latte');
    expect(body.description).toBeNull();
    expect(body.supplies.length).toBe(1);
    expect(body.supplies[0].name).toBe('Café molido');
  });
});
