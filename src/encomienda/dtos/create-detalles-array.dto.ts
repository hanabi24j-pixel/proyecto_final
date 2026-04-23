import { Type } from 'class-transformer';
import { IsArray, ValidateNested, IsInt, IsNotEmpty, IsNumber, IsOptional, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { CreateDetalleEncomiendaDto } from './create-detalle.dto';

export class CreateDetallesEncomiendaDto {
  @ApiProperty({ description: 'Array de detalles de encomienda', type: [CreateDetalleEncomiendaDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateDetalleEncomiendaDto)
  detalles: CreateDetalleEncomiendaDto[];
}