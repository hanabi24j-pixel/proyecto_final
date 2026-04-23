import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Cliente } from './cliente.entity';

@Entity('contacto_cliente')
export class ContactoCliente {
  @ApiProperty({ description: 'ID del contacto' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Nombre del contacto', example: 'María' })
  @Column({ length: 100 })
  nombre: string;

  @ApiProperty({ description: 'Teléfono del contacto', example: '+591 70123456' })
  @Column({ length: 20 })
  telefono: string;

  @ApiProperty({ description: 'Parentesco', example: 'Hermano' })
  @Column({ length: 50, nullable: true })
  parentesco: string;

  @ApiProperty({ description: 'ID del cliente' })
  @Column({ name: 'cliente_id' })
  clienteId: number;

  @ApiProperty({ description: 'Fecha de creación' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de actualización' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => Cliente, (cliente) => cliente.contactos, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'cliente_id' })
  cliente: Cliente;
}