import { IsInt, IsNotEmpty, IsOptional, Min, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSeguimientoDto {
  @ApiProperty({ description: 'ID del envío', example: 1 })
  @IsInt()
  @Min(1)
  envioId: number;

  @ApiProperty({ description: 'ID del estado', example: 1 })
  @IsInt()
  @Min(1)
  estadoId: number;

  @ApiProperty({ description: 'Ubicación actual', example: 'La Paz', required: false })
  @IsOptional()
  @IsString()
  ubicacion?: string;

  @ApiProperty({ description: 'Observaciones', required: false })
  @IsOptional()
  @IsString()
  observaciones?: string;
}