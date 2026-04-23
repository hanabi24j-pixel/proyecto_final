import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToOne, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Encomienda } from '../../encomienda/entities/encomienda.entity';
import { Sucursal } from '../../sucursal/entities/sucursal.entity';
import { EstadoEnvio } from '../../seed/entities/estado-envio.entity';
import { Seguimiento } from './seguimiento.entity';

@Entity('envio')
export class Envio {
  @ApiProperty({ description: 'ID del envío' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'ID de la encomienda' })
  @Column({ name: 'encomienda_id' })
  encomiendaId: number;

  @ApiProperty({ description: 'ID de la sucursal de origen' })
  @Column({ name: 'sucursal_origen_id' })
  sucursalOrigenId: number;

  @ApiProperty({ description: 'ID de la sucursal de destino' })
  @Column({ name: 'sucursal_destino_id' })
  sucursalDestinoId: number;

  @ApiProperty({ description: 'ID del estado del envío' })
  @Column({ name: 'estado_id' })
  estadoId: number;

  @ApiProperty({ description: 'Fecha estimada de entrega', required: false })
  @Column({ name: 'fecha_estimada', type: 'timestamp', nullable: true })
  fechaEstimada: Date;

  @ApiProperty({ description: 'Costo del envío', example: '50' })
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  costo: number;

  @ApiProperty({ description: 'Fecha de creación' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de actualización' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToOne(() => Encomienda, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'encomienda_id' })
  encomienda: Encomienda;

  @ManyToOne(() => Sucursal, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'sucursal_origen_id' })
  sucursalOrigen: Sucursal;

  @ManyToOne(() => Sucursal, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'sucursal_destino_id' })
  sucursalDestino: Sucursal;

  @ManyToOne(() => EstadoEnvio, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'estado_id' })
  estado: EstadoEnvio;

  @OneToMany(() => Seguimiento, (seguimiento) => seguimiento.envio, { cascade: true })
  seguimientos: Seguimiento[];
}