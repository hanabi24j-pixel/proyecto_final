import { IsString, IsNotEmpty, IsNumber, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSeguroDto {
  @ApiProperty({ description: 'Tipo de cobertura', example: 'Básico' })
  @IsString()
  @IsNotEmpty()
  tipo_cobertura: string;

  @ApiProperty({ description: 'Valor Asegurado', example: '500.00' })
  @IsNumber()
  valorAsegurado: number;

  @ApiProperty({ description: 'Prima del seguro', example: '25.00' })
  @IsNumber()
  prima: number;
}