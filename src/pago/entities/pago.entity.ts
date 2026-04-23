import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Envio } from '../../envio/entities/envio.entity';

@Entity('pago')
export class Pago {
  @ApiProperty({ description: 'ID del pago' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'ID del envío' })
  @Column({ name: 'envio_id' })
  envioId: number;

  @ApiProperty({ description: 'Monto del pago', example: '50' })
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  monto: number;

  @ApiProperty({ description: 'Método de pago', example: 'Efectivo' })
  @Column({ name: 'metodo_pago', length: 50 })
  metodoPago: string;

  @ApiProperty({ description: 'Estado del pago', example: 'Pagado' })
  @Column({ length: 50, default: 'Pendiente' })
  estado: string;

  @ApiProperty({ description: 'Fecha del pago' })
  @Column({ name: 'fecha', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha: Date;

  @ApiProperty({ description: 'Fecha de creación' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de actualización' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => Envio, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'envio_id' })
  envio: Envio;
}