import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Sucursal } from '../../sucursal/entities/sucursal.entity';

@Entity('empleado')
export class Empleado {
  @ApiProperty({ description: 'ID del empleado' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Nombre del empleado', example: 'Carlos' })
  @Column({ length: 100 })
  nombre: string;

  @ApiProperty({ description: 'Apellido del empleado', example: 'García' })
  @Column({ length: 100 })
  apellido: string;

  @ApiProperty({ description: 'Cargo del empleado', example: 'Repartidor' })
  @Column({ length: 100 })
  cargo: string;

  @ApiProperty({ description: 'Teléfono del empleado', example: '+591 70123456', required: false })
  @Column({ length: 20, nullable: true })
  telefono: string;

  @ApiProperty({ description: 'ID de la sucursal', required: false })
  @Column({ name: 'sucursal_id', nullable: true })
  sucursalId: number;

  @ApiProperty({ description: 'Fecha de creación' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de actualización' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => Sucursal, (sucursal) => sucursal.empleados, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal: Sucursal;
}