import { BrewMethodAssembler } from './brew-method.assembler';
import type { BrewMethodResource } from './brew-method.response';
import type { BrewMethod } from '../domain/model/brew-method.entity';

describe('BrewMethodAssembler', () => {
  const assembler = new BrewMethodAssembler();

  it('convierte el resource a entidad con números y textos vacíos en vez de null', () => {
    const resource = {
      id: 3, userId: 1, name: 'V60', method: 'v60', equipment: null, doseGrams: '15.00', waterMl: '250.00',
      waterTemperatureC: 93, brewTimeSeconds: 180, grindCalibrationId: null, notes: null,
      ratio: '16.7', ratioLabel: '1:16.7',
    } as unknown as BrewMethodResource;

    const e = assembler.toEntityFromResource(resource);

    expect(e.doseGrams).toBe(15);
    expect(e.waterMl).toBe(250);
    expect(e.ratio).toBe(16.7);
    expect(e.equipment).toBe('');
    expect(e.notes).toBe('');
  });

  it('arma el body: recorta textos, convierte vacíos a null y la calibración "sin calibración" a null', () => {
    const entity = {
      id: 0, userId: 0, name: ' V60 ', method: 'v60', equipment: '  ', doseGrams: 15, waterMl: 250,
      waterTemperatureC: 93, brewTimeSeconds: 180, grindCalibrationId: 0, notes: ' Bloom ', ratio: 0, ratioLabel: '',
    } as BrewMethod;

    const body = assembler.toSaveBody(entity);

    expect(body.name).toBe('V60');
    expect(body.equipment).toBeNull();
    expect(body.notes).toBe('Bloom');
    expect(body.grindCalibrationId).toBeNull();
  });
});
