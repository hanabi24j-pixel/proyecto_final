import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSucursalDto {
  @ApiProperty({ description: 'Nombre de la sucursal', example: 'Sucursal Central' })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty({ description: 'Dirección de la sucursal', example: 'Av. Principal 456' })
  @IsString()
  @IsNotEmpty()
  direccion: string;

  @ApiProperty({ description: 'Ciudad de la sucursal', example: 'La Paz' })
  @IsString()
  @IsNotEmpty()
  ciudad: string;

  @ApiProperty({ description: 'Teléfono de la sucursal', example: '+591 70123456', required: false })
  @IsOptional()
  @IsString()
  telefono?: string;
}