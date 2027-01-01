import { describe, expect, it } from 'vitest';
import { MachineHttpMapper } from './machine.http-mapper.js';

describe('MachineHttpMapper', () => {
  it('arrondit les pourcentages à une décimale et conserve les valeurs absentes', () => {
    const reponse = new MachineHttpMapper().toResponse({
      cpuPercent: 8.4916,
      memoryPercent: null,
      diskPercent: 8.7938,
      networkBytesPerSecond: 27966.6,
      takenAt: new Date('2027-01-01T12:00:00.000Z'),
    });

    expect(reponse).toEqual({
      cpuPercent: 8.5,
      memoryPercent: null,
      diskPercent: 8.8,
      networkBytesPerSecond: 27966.6,
      takenAt: '2027-01-01T12:00:00.000Z',
    });
  });
});
