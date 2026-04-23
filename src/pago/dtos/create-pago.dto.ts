import { IsInt, IsNumber, IsNotEmpty, Min, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePagoDto {
  @ApiProperty({ description: 'Monto del pago', example: '50.00' })
  @IsNumber()
  @Min(0.01)
  monto: number;

  @ApiProperty({ description: 'Método de pago', example: 'Efectivo' })
  @IsString()
  @IsNotEmpty()
  metodo_pago: string;
}