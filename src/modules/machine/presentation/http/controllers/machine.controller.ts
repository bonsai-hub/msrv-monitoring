import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ApiProblemResponses } from '../../../../../core/filters/api-problem-responses.decorator.js';
import { GetMachineSnapshotUseCase } from '../../../application/use-cases/get-machine-snapshot.use-case.js';
import { MachineSnapshotResponseDto } from '../dtos/machine-snapshot.response.dto.js';
import { MachineHttpMapper } from '../mappers/machine.http-mapper.js';

@ApiTags('machine')
@Controller('machine')
export class MachineController {
  constructor(
    private readonly snapshot: GetMachineSnapshotUseCase,
    private readonly mapper: MachineHttpMapper,
  ) {}

  @Get('metrics')
  @ApiProblemResponses(503)
  @ApiOperation({
    summary: 'Métriques actuelles de la machine (CPU, mémoire, disque, réseau)',
  })
  @ApiOkResponse({ type: MachineSnapshotResponseDto })
  async metrics(): Promise<MachineSnapshotResponseDto> {
    return this.mapper.toResponse(await this.snapshot.execute());
  }
}
