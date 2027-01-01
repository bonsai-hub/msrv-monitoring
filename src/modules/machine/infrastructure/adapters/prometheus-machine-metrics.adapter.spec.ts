import { describe, expect, it, vi } from 'vitest';
import type { HttpClientService } from '../../../../core/http/http-client.service.js';
import type { AppConfig } from '../../../../core/config/app/app.config.js';
import { PrometheusMachineMetricsAdapter } from './prometheus-machine-metrics.adapter.js';

const config = { prometheusUrl: 'http://prometheus:9090' } as AppConfig;

function clientRenvoyant(valeur: string | null) {
  const get = vi.fn(async (_cible: string, _url: string) => ({
    status: 200,
    data: {
      status: 'success',
      data: { result: valeur === null ? [] : [{ value: [0, valeur] }] },
    },
  }));
  return { client: { get } as unknown as HttpClientService, get };
}

describe('PrometheusMachineMetricsAdapter', () => {
  it('interroge Prometheus pour chaque métrique et assemble l’instantané', async () => {
    const { client, get } = clientRenvoyant('12.5');
    const adapter = new PrometheusMachineMetricsAdapter(client, config);

    const snapshot = await adapter.readSnapshot();

    expect(get).toHaveBeenCalledTimes(4);
    expect(String(get.mock.calls[0]?.[0])).toBe('prometheus');
    expect(String(get.mock.calls[0]?.[1])).toMatch(
      /^http:\/\/prometheus:9090\/api\/v1\/query\?query=/,
    );
    expect(snapshot.cpuPercent).toBe(12.5);
    expect(snapshot.networkBytesPerSecond).toBe(12.5);
    expect(snapshot.takenAt).toBeInstanceOf(Date);
  });

  it('renvoie null pour une métrique sans série', async () => {
    const { client } = clientRenvoyant(null);
    const adapter = new PrometheusMachineMetricsAdapter(client, config);

    const snapshot = await adapter.readSnapshot();

    expect(snapshot.memoryPercent).toBeNull();
  });
});
