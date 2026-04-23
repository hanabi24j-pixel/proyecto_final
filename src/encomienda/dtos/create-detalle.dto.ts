import { IsInt, IsNotEmpty, IsNumber, IsOptional, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDetalleEncomiendaDto {
  @ApiProperty({ description: 'ID del tipo de paquete', example: 1 })
  @IsInt()
  @Min(1)
  tipoPaqueteId: number;

  @ApiProperty({ description: 'Cantidad de paquetes', example: 2 })
  @IsInt()
  @Min(1)
  cantidad: number;

  @ApiProperty({ description: 'Peso unitario en kg', example: '1.5' })
  @IsNumber()
  peso: number;

  @ApiProperty({ description: 'Descripción del contenido', required: false })
  @IsOptional()
  @IsNotEmpty()
  descripcion?: string;

  @ApiProperty({ description: 'Valor declarado', example: '100.00', required: false })
  @IsOptional()
  @IsNumber()
  valorDeclarado?: number;
}