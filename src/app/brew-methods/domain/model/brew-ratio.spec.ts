import { brewRatio, brewRatioLabel, formatBrewTime } from './brew-ratio';

describe('brew-ratio (US13 vista previa del ratio)', () => {
  it('calcula partes de agua por parte de café con un decimal', () => {
    expect(brewRatio(15, 250)).toBe(16.7);
    expect(brewRatio(18, 36)).toBe(2);
  });

  it('devuelve null si la dosis o el agua todavía no son válidas', () => {
    expect(brewRatio(0, 250)).toBeNull();
    expect(brewRatio(15, null)).toBeNull();
  });

  it('arma la etiqueta 1:X siempre con un decimal', () => {
    expect(brewRatioLabel(15, 250)).toBe('1:16.7');
    expect(brewRatioLabel(20, 300)).toBe('1:15.0');
    expect(brewRatioLabel(0, 300)).toBe('—');
  });

  it('formatea el tiempo de extracción como m:ss', () => {
    expect(formatBrewTime(180)).toBe('3:00');
    expect(formatBrewTime(28)).toBe('0:28');
    expect(formatBrewTime(0)).toBe('—');
  });
});
