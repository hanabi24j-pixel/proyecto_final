import { IsString, IsOptional, IsNumber, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEntregaDto {
  @ApiProperty({ description: 'ID del envío', example: 1 })
  @IsNumber()
  envioId: number;

  @ApiProperty({ description: 'Fecha real de entrega', example: '2024-12-31', required: false })
  @IsOptional()
  @IsDateString()
  fechaEntrega?: string;

  @ApiProperty({ description: 'Nombre del receptor', example: 'Juan Pérez', required: false })
  @IsOptional()
  @IsString()
  nombreReceptor?: string;

  @ApiProperty({ description: 'Cédula del receptor', example: '12345678', required: false })
  @IsOptional()
  @IsString()
  ciReceptor?: string;

  @ApiProperty({ description: 'Firma del receptor (URL)', required: false })
  @IsOptional()
  @IsString()
  firma?: string;

  @ApiProperty({ description: 'Observaciones de la entrega', required: false })
  @IsOptional()
  @IsString()
  observaciones?: string;
}