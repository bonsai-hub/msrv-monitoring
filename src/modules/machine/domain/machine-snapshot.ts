/**
 * Instantané des ressources de la machine. Une valeur `null` signifie que la métrique
 * n'est pas disponible au moment de la mesure (source muette), et non zéro.
 */
export interface MachineSnapshot {
  readonly cpuPercent: number | null;
  readonly memoryPercent: number | null;
  readonly diskPercent: number | null;
  readonly networkBytesPerSecond: number | null;
  readonly takenAt: Date;
}
