import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateContactoDto {
  @ApiProperty({ description: 'Nombre del contacto', example: 'María' })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty({ description: 'Teléfono del contacto', example: '+591 70123456' })
  @IsString()
  @IsNotEmpty()
  telefono: string;

  @ApiProperty({ description: 'Parentesco', example: 'Hermano', required: false })
  @IsOptional()
  @IsString()
  parentesco?: string;
}