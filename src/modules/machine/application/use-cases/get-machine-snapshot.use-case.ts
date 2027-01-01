import { Inject, Injectable } from '@nestjs/common';
import type { MachineSnapshot } from '../../domain/machine-snapshot.js';
import {
  MACHINE_METRICS_PORT,
  type MachineMetricsPort,
} from '../../domain/ports/outbound/machine-metrics.port.js';

/**
 * Lit l'état actuel de la machine. Le modèle de domaine est simple (une lecture) :
 * il sert aussi de DTO d'application, sans couche supplémentaire.
 */
@Injectable()
export class GetMachineSnapshotUseCase {
  constructor(
    @Inject(MACHINE_METRICS_PORT)
    private readonly metrics: MachineMetricsPort,
  ) {}

  execute(): Promise<MachineSnapshot> {
    return this.metrics.readSnapshot();
  }
}
