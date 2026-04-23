import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EstadoEnvio } from './entities/estado-envio.entity';
import { TipoPaquete } from './entities/tipo-paquete.entity';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(EstadoEnvio)
    private estadoEnvioRepository: Repository<EstadoEnvio>,
    @InjectRepository(TipoPaquete)
    private tipoPaqueteRepository: Repository<TipoPaquete>,
  ) {}

  async onModuleInit() {
    await this.seedEstadoEnvio();
    await this.seedTipoPaquete();
  }

  private async seedEstadoEnvio() {
    const count = await this.estadoEnvioRepository.count();
    if (count === 0) {
      const estados = [
        { nombre: 'Pendiente', descripcion: 'Encomienda creada, esperando recolección' },
        { nombre: 'En tránsito', descripcion: 'Encomienda en proceso de transporte' },
        { nombre: 'Entregado', descripcion: 'Encomienda entregada al destinatario' },
      ];
      const estadoCancelado = { nombre: 'Cancelado', descripcion: 'Encomienda cancelada' };
      
      await this.estadoEnvioRepository.save(estados);
      await this.estadoEnvioRepository.save(estadoCancelado);
      console.log('✓ Datos iniciales de estado_envio insertados');
    }
  }

  private async seedTipoPaquete() {
    const count = await this.tipoPaqueteRepository.count();
    if (count === 0) {
      const tipos = [
        { nombre: 'Caja', descripcion: 'Paquete en formato de caja estándar' },
        { nombre: 'Sobre', descripcion: 'Documentos o materiales planos' },
        { nombre: 'Frágil', descripcion: 'Paquete que requiere cuidado especial' },
        { nombre: 'Electrónico', descripcion: 'Dispositivos o equipos electrónicos' },
      ];
      await this.tipoPaqueteRepository.save(tipos);
      console.log('✓ Datos iniciales de tipo_paquete insertados');
    }
  }
}