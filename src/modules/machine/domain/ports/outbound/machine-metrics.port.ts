import type { MachineSnapshot } from '../../machine-snapshot.js';

/** Besoin du domaine : connaître l'état actuel de la machine. Implémenté par un adaptateur. */
export interface MachineMetricsPort {
  readSnapshot(): Promise<MachineSnapshot>;
}

export const MACHINE_METRICS_PORT = Symbol('MACHINE_METRICS_PORT');
