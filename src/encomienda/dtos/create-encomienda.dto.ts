import { IsString, IsNotEmpty, IsOptional, IsNumber, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEncomiendaDto {
  @ApiProperty({ description: 'Código de seguimiento', example: 'ENC001' })
  @IsString()
  @IsNotEmpty()
  codigo: string;

  @ApiProperty({ description: 'ID del remitente', example: 1 })
  @IsInt()
  @Min(1)
  remitenteId: number;

  @ApiProperty({ description: 'ID del destinatario', example: 2 })
  @IsInt()
  @Min(1)
  destinatarioId: number;

  @ApiProperty({ description: 'Peso en kg', example: '5.5', required: false })
  @IsOptional()
  @IsNumber()
  peso?: number;

  @ApiProperty({ description: 'Volumen', example: '0.3', required: false })
  @IsOptional()
  @IsNumber()
  volumen?: number;

  @ApiProperty({ description: 'Valor declarado', example: '200', required: false })
  @IsOptional()
  @IsNumber()
  valorDeclarado?: number;

  @ApiProperty({ description: 'Descripción del contenido', required: false })
  @IsOptional()
  @IsString()
  descripcion?: string;
}