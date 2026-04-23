import { IsInt, IsNotEmpty, IsNumber, IsOptional, Min, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEnvioDto {
  @ApiProperty({ description: 'ID de la encomienda', example: 1 })
  @IsInt()
  @Min(1)
  encomiendaId: number;

  @ApiProperty({ description: 'ID de la sucursal de origen', example: 1 })
  @IsInt()
  @Min(1)
  sucursalOrigenId: number;

  @ApiProperty({ description: 'ID de la sucursal de destino', example: 2 })
  @IsInt()
  @Min(1)
  sucursalDestinoId: number;

  @ApiProperty({ description: 'Fecha estimada de entrega', example: '2024-12-31', required: false })
  @IsOptional()
  @IsDateString()
  fechaEstimada?: string;

  @ApiProperty({ description: 'Costo del envío', example: '25.00' })
  @IsNumber()
  costo: number;
}