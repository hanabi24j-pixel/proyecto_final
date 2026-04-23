import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToMany, JoinTable } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { ContactoCliente } from './contacto-cliente.entity';
import { Sucursal } from '../../sucursal/entities/sucursal.entity';

@Entity('cliente')
export class Cliente {
  @ApiProperty({ description: 'ID del cliente' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Cédula de identidad', example: '12345678' })
  @Column({ unique: true })
  ci: string;

  @ApiProperty({ description: 'Nombre del cliente', example: 'Juan' })
  @Column({ length: 100 })
  nombre: string;

  @ApiProperty({ description: 'Apellido del cliente', example: 'Pérez' })
  @Column({ length: 100 })
  apellido: string;

  @ApiProperty({ description: 'Email del cliente', example: 'juan@example.com', required: false })
  @Column({ nullable: true })
  email: string;

  @ApiProperty({ description: 'Teléfono del cliente', example: '+591 70123456', required: false })
  @Column({ nullable: true })
  telefono: string;

  @ApiProperty({ description: 'Dirección del cliente', example: 'Calle Principal 123', required: false })
  @Column({ type: 'text', nullable: true })
  direccion: string;

  @ApiProperty({ description: 'Fecha de creación' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de actualización' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => ContactoCliente, (contacto) => contacto.cliente, { cascade: true })
  contactos: ContactoCliente[];

  @ManyToMany(() => Sucursal, (sucursal) => sucursal.clientes, { cascade: true })
  @JoinTable({
    name: 'cliente_sucursal',
    joinColumn: { name: 'cliente_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'sucursal_id', referencedColumnName: 'id' },
  })
  sucursales: Sucursal[];
}