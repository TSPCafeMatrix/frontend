import { beverageCost, beverageMargin, beverageMarginPercentage, supplyCost } from './beverage-cost';
import type { BeverageSupply } from './beverage.entity';

describe('beverage-cost (US14 vista previa de costo y margen)', () => {
  const latte: BeverageSupply[] = [
    { name: 'Café molido', quantity: 18, unit: 'g', unitCost: 0.1 },
    { name: 'Leche entera', quantity: 200, unit: 'ml', unitCost: 0.005 },
    { name: 'Vaso 12 oz', quantity: 1, unit: 'unidad', unitCost: 0.5 },
  ];

  it('calcula el costo de un insumo redondeado a 2 decimales', () => {
    expect(supplyCost(latte[0])).toBe(1.8);
  });

  it('suma el costo de todos los insumos', () => {
    expect(beverageCost(latte)).toBe(3.3);
  });

  it('calcula margen y porcentaje sobre el precio de venta', () => {
    expect(beverageMargin(12, latte)).toBe(8.7);
    expect(beverageMarginPercentage(12, latte)).toBe(72.5);
  });

  it('permite margen negativo cuando el costo supera el precio', () => {
    expect(beverageMargin(3, latte)).toBe(-0.3);
    expect(beverageMarginPercentage(3, latte)).toBe(-10);
  });

  it('ignora filas incompletas mientras el usuario escribe', () => {
    const partial = [...latte, { name: '', quantity: null, unit: '', unitCost: null } as unknown as BeverageSupply];
    expect(beverageCost(partial)).toBe(3.3);
  });

  it('devuelve porcentaje 0 si todavía no hay precio', () => {
    expect(beverageMarginPercentage(0, latte)).toBe(0);
  });
});
