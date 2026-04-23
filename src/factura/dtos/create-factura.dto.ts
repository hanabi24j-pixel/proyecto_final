import { IsInt, IsNumber, IsOptional, Min, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateFacturaDto {
  @ApiProperty({ description: 'Número de factura (opcional)', example: 'FAC-1703123456789', required: false })
  @IsOptional()
  @IsString()
  numero_factura?: string;

  @ApiProperty({ description: 'Razón social del cliente', required: false })
  @IsOptional()
  @IsString()
  razon_social?: string;

  @ApiProperty({ description: 'NIT del cliente', required: false })
  @IsOptional()
  @IsString()
  nit?: string;
}