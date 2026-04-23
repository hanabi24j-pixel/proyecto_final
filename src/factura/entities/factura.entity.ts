import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Pago } from '../../pago/entities/pago.entity';

@Entity('factura')
export class Factura {
  @ApiProperty({ description: 'ID de la factura' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Número de factura', example: 'F001' })
  @Column({ unique: true })
  numeroFactura: string;

  @ApiProperty({ description: 'ID del pago' })
  @Column({ name: 'pago_id', unique: true })
  pagoId: number;

  @ApiProperty({ description: 'NIT del cliente', required: false })
  @Column({ length: 20, nullable: true })
  nit: string;

  @ApiProperty({ description: 'Razón social del cliente', required: false })
  @Column({ length: 150, nullable: true })
  razonSocial: string;

  @ApiProperty({ description: 'Fecha de emisión' })
  @Column({ name: 'fecha', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha: Date;

  @ApiProperty({ description: 'Fecha de creación' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de actualización' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToOne(() => Pago, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'pago_id' })
  pago: Pago;
}