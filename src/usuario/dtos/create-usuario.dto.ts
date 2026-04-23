import { IsString, IsNotEmpty, MinLength, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUsuarioDto {
  @ApiProperty({ description: 'Nombre de usuario', example: 'admin' })
  @IsString()
  @IsNotEmpty()
  nombre_usuario: string;

  @ApiProperty({ description: 'Password', example: 'password123' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ description: 'Rol del usuario', example: 'admin', required: false })
  @IsOptional()
  @IsString()
  rol?: string;

  @ApiProperty({ description: 'Estado del usuario', required: false })
  @IsOptional()
  @IsBoolean()
  estado?: boolean;
}