import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTipoPaqueteDto {
  @ApiProperty({ description: 'Nombre del tipo de paquete', example: 'Caja' })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty({ description: 'Descripción del tipo de paquete', example: 'Paquete en formato de caja estándar', required: false })
  @IsOptional()
  @IsString()
  descripcion?: string;
}