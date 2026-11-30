import { evolutionPoints } from './evolution-chart';

describe('evolution-chart (US18 evolución de la merma)', () => {
  const size = { width: 100, height: 50, padding: 10 };

  it('sin datos no dibuja puntos', () => {
    expect(evolutionPoints([], size)).toEqual([]);
  });

  it('centra un único punto', () => {
    expect(evolutionPoints([15], size)).toEqual([{ x: 50, y: 10 }]);
  });

  it('reparte en X y escala desde cero en Y', () => {
    expect(evolutionPoints([20, 10, 0], size)).toEqual([
      { x: 10, y: 10 },
      { x: 50, y: 25 },
      { x: 90, y: 40 },
    ]);
  });
});
