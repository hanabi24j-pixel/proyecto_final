import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, OneToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Cliente } from '../../cliente/entities/cliente.entity';
import { DetalleEncomienda } from './detalle-encomienda.entity';
import { Seguro } from './seguro.entity';

@Entity('encomienda')
export class Encomienda {
  @ApiProperty({ description: 'ID de la encomienda' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Código de seguimiento', example: 'ENC001' })
  @Column({ unique: true, name: 'codigo_seguimiento' })
  codigo: string;

  @ApiProperty({ description: 'ID del remitente' })
  @Column({ name: 'remitente_id' })
  remitenteId: number;

  @ApiProperty({ description: 'ID del destinatario' })
  @Column({ name: 'destinatario_id' })
  destinatarioId: number;

  @ApiProperty({ description: 'Descripción del contenido', required: false })
  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @ApiProperty({ description: 'Peso en kg', example: '5.5', required: false })
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  peso: number;

  @ApiProperty({ description: 'Volumen', example: '0.3', required: false })
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  volumen: number;

  @ApiProperty({ description: 'Valor declarado', example: '200', required: false })
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  valorDeclarado: number;

  @ApiProperty({ description: 'Fecha de registro' })
  @Column({ name: 'fecha_registro', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fechaRegistro: Date;

  @ApiProperty({ description: 'Fecha de creación' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de actualización' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => Cliente, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'remitente_id' })
  remitente: Cliente;

  @ManyToOne(() => Cliente, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'destinatario_id' })
  destinatario: Cliente;

  @OneToMany(() => DetalleEncomienda, (detalle) => detalle.encomienda, { cascade: true })
  detalles: DetalleEncomienda[];

  @OneToOne(() => Seguro, (seguro) => seguro.encomienda, { nullable: true })
  seguro: Seguro;
}