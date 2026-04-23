import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEstadoEnvioDto {
  @ApiProperty({ description: 'Nombre del estado', example: 'Pendiente' })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty({ description: 'Descripción del estado', example: 'Encomienda creada, esperando recolección', required: false })
  @IsOptional()
  @IsString()
  descripcion?: string;
}