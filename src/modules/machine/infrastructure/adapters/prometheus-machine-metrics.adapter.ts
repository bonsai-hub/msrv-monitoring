import { Inject, Injectable } from '@nestjs/common';
import appConfig, {
  type AppConfig,
} from '../../../../core/config/app/app.config.js';
import { HttpClientService } from '../../../../core/http/http-client.service.js';
import type { MachineSnapshot } from '../../domain/machine-snapshot.js';
import type { MachineMetricsPort } from '../../domain/ports/outbound/machine-metrics.port.js';
import {
  lireValeurPrometheus,
  type PrometheusQueryResponse,
} from '../mappers/prometheus-query.external-mapper.js';

const CIBLE = 'prometheus';

/** Requêtes PromQL sur les métriques de node_exporter (job `node`). */
const REQUETES = {
  cpuPercent:
    '100 - (avg(rate(node_cpu_seconds_total{mode="idle"}[5m])) * 100)',
  memoryPercent:
    '(1 - node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes) * 100',
  diskPercent:
    '(1 - node_filesystem_avail_bytes{mountpoint="/",fstype!~"tmpfs|overlay"} / node_filesystem_size_bytes{mountpoint="/",fstype!~"tmpfs|overlay"}) * 100',
  networkBytesPerSecond:
    'sum(rate(node_network_receive_bytes_total{device!~"lo"}[5m]))',
} as const;

/** Outbound Adapter : lit les métriques de la machine dans Prometheus. */
@Injectable()
export class PrometheusMachineMetricsAdapter implements MachineMetricsPort {
  constructor(
    private readonly http: HttpClientService,
    @Inject(appConfig.KEY) private readonly app: AppConfig,
  ) {}

  async readSnapshot(): Promise<MachineSnapshot> {
    const [cpuPercent, memoryPercent, diskPercent, networkBytesPerSecond] =
      await Promise.all([
        this.requete(REQUETES.cpuPercent),
        this.requete(REQUETES.memoryPercent),
        this.requete(REQUETES.diskPercent),
        this.requete(REQUETES.networkBytesPerSecond),
      ]);
    return {
      cpuPercent,
      memoryPercent,
      diskPercent,
      networkBytesPerSecond,
      takenAt: new Date(),
    };
  }

  private async requete(promql: string): Promise<number | null> {
    const url = `${this.app.prometheusUrl}/api/v1/query?query=${encodeURIComponent(promql)}`;
    const reponse = await this.http.get<PrometheusQueryResponse>(CIBLE, url);
    return lireValeurPrometheus(reponse.data);
  }
}
