import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('tipo_paquete')
export class TipoPaquete {
  @ApiProperty({ description: 'ID del tipo de paquete' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Nombre del tipo', example: 'Caja' })
  @Column({ unique: true })
  nombre: string;

  @ApiProperty({ description: 'Descripción del tipo', example: 'Paquete en formato de caja estándar' })
  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @ApiProperty({ description: 'Fecha de creación' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de actualización' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}