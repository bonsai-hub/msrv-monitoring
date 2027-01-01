import { ApiProperty } from '@nestjs/swagger';

export class MachineSnapshotResponseDto {
  @ApiProperty({
    example: 8.5,
    nullable: true,
    description: 'Charge CPU, en %',
  })
  cpuPercent!: number | null;

  @ApiProperty({
    example: 19.2,
    nullable: true,
    description: 'Mémoire utilisée, en %',
  })
  memoryPercent!: number | null;

  @ApiProperty({
    example: 8.8,
    nullable: true,
    description: 'Disque racine utilisé, en %',
  })
  diskPercent!: number | null;

  @ApiProperty({
    example: 27967,
    nullable: true,
    description: 'Débit reçu sur les interfaces, en octets par seconde',
  })
  networkBytesPerSecond!: number | null;

  @ApiProperty({
    example: '2027-01-01T12:00:00.000Z',
    description: 'Moment de la mesure (ISO 8601)',
  })
  takenAt!: string;
}
