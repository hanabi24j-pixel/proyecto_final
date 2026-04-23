import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Encomienda } from './encomienda.entity';

@Entity('seguro')
export class Seguro {
  @ApiProperty({ description: 'ID del seguro' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'ID de la encomienda' })
  @Column({ name: 'encomienda_id', unique: true })
  encomiendaId: number;

  @ApiProperty({ description: 'Monto del seguro', example: '20' })
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  monto: number;

  @ApiProperty({ description: 'Descripción del seguro', example: 'Seguro básico' })
  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @ApiProperty({ description: 'Fecha de creación' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de actualización' })
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToOne(() => Encomienda, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'encomienda_id' })
  encomienda: Encomienda;
}