import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Envio } from '../../envio/entities/envio.entity';

@Entity('entrega')
export class Entrega {
  @ApiProperty({ description: 'ID de la entrega' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'ID del envío' })
  @Column({ name: 'envio_id', unique: true })
  envioId: number;

  @ApiProperty({ description: 'Fecha real de entrega', required: false })
  @Column({ name: 'fecha_entrega', type: 'timestamp', nullable: true })
  fechaEntrega: Date;

  @ApiProperty({ description: 'Nombre del receptor', example: 'Juan Pérez', required: false })
  @Column({ length: 100, nullable: true })
  nombreReceptor: string;

  @ApiProperty({ description: 'Cédula del receptor', example: '12345678', required: false })
  @Column({ length: 20, nullable: true })
  ciReceptor: string;

  @ApiProperty({ description: 'Firma del receptor (URL)', required: false })
  @Column({ length: 255, nullable: true })
  firma: string;

  @ApiProperty({ description: 'Observaciones de la entrega', required: false })
  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @ApiProperty({ description: 'Fecha de creación' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de actualización' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToOne(() => Envio, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'envio_id' })
  envio: Envio;
}