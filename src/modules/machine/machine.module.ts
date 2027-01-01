import { Module } from '@nestjs/common';
import { HttpClientModule } from '../../core/http/http-client.module.js';
import { GetMachineSnapshotUseCase } from './application/use-cases/get-machine-snapshot.use-case.js';
import { MACHINE_METRICS_PORT } from './domain/ports/outbound/machine-metrics.port.js';
import { PrometheusMachineMetricsAdapter } from './infrastructure/adapters/prometheus-machine-metrics.adapter.js';
import { MachineController } from './presentation/http/controllers/machine.controller.js';
import { MachineHttpMapper } from './presentation/http/mappers/machine.http-mapper.js';

/** Bounded Context « machine » : câblage du port vers son adaptateur Prometheus. */
@Module({
  imports: [HttpClientModule],
  controllers: [MachineController],
  providers: [
    GetMachineSnapshotUseCase,
    MachineHttpMapper,
    {
      provide: MACHINE_METRICS_PORT,
      useClass: PrometheusMachineMetricsAdapter,
    },
  ],
})
export class MachineModule {}
