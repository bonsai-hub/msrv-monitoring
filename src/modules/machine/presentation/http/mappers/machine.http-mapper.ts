import { Injectable } from '@nestjs/common';
import type { MachineSnapshot } from '../../../domain/machine-snapshot.js';
import { MachineSnapshotResponseDto } from '../dtos/machine-snapshot.response.dto.js';

const arrondi = (valeur: number | null): number | null =>
  valeur === null ? null : Math.round(valeur * 10) / 10;

@Injectable()
export class MachineHttpMapper {
  toResponse(snapshot: MachineSnapshot): MachineSnapshotResponseDto {
    return {
      cpuPercent: arrondi(snapshot.cpuPercent),
      memoryPercent: arrondi(snapshot.memoryPercent),
      diskPercent: arrondi(snapshot.diskPercent),
      networkBytesPerSecond: arrondi(snapshot.networkBytesPerSecond),
      takenAt: snapshot.takenAt.toISOString(),
    };
  }
}
