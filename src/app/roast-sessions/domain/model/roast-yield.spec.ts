import { roastLossPercent, roastWeightsError } from './roast-yield';

describe('roast-yield (US18 vista previa de merma)', () => {
  it('calcula la merma sobre el peso verde con dos decimales', () => {
    expect(roastLossPercent(10, 8.5)).toBe(15);
    expect(roastLossPercent(3, 2.5)).toBe(16.67);
  });

  it('no calcula merma con pesos incompletos o inválidos', () => {
    expect(roastLossPercent(null, 8)).toBeNull();
    expect(roastLossPercent(0, 8)).toBeNull();
    expect(roastLossPercent(10, 10)).toBeNull();
  });

  it('avisa si el tostado no es menor al verde o si supera el stock', () => {
    expect(roastWeightsError(10, 10, 50)).toBe('ROASTED_NOT_BELOW_GREEN');
    expect(roastWeightsError(60, 50, 50)).toBe('ABOVE_STOCK');
    expect(roastWeightsError(10, 8.5, 50)).toBeNull();
  });

  it('rechaza más de dos decimales', () => {
    expect(roastWeightsError(10.123, 8, 50)).toBe('DECIMALS');
    expect(roastWeightsError(8.29, 7.07, 50)).toBeNull();
  });
});
