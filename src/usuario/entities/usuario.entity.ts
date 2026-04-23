import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('usuario')
export class Usuario {
  @ApiProperty({ description: 'ID del usuario' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Nombre de usuario', example: 'admin' })
  @Column({ unique: true, length: 50 })
  nombre_usuario: string;

  @ApiProperty({ description: 'Password encriptado' })
  @Column({ length: 255 })
  password: string;

  @ApiProperty({ description: 'Rol del usuario', example: 'admin' })
  @Column({ length: 20, default: 'usuario' })
  rol: string;

  @ApiProperty({ description: 'Estado del usuario' })
  @Column({ default: true })
  estado: boolean;

  @ApiProperty({ description: 'Fecha de creación' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de actualización' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}