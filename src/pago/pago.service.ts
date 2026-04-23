import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pago } from './entities/pago.entity';
import { Envio } from '../envio/entities/envio.entity';
import { CreatePagoDto } from './dtos/create-pago.dto';
import { UpdatePagoDto } from './dtos/update-pago.dto';

@Injectable()
export class PagoService {
  constructor(
    @InjectRepository(Pago)
    private pagoRepository: Repository<Pago>,
    @InjectRepository(Envio)
    private envioRepository: Repository<Envio>,
  ) {}

  async createPago(envioId: number, createPagoDto: CreatePagoDto): Promise<Pago> {
    const envio = await this.envioRepository.findOne({
      where: { id: envioId },
    });
    if (!envio) {
      throw new NotFoundException(`Envío con ID ${envioId} no encontrado`);
    }

    if (createPagoDto.monto <= 0) {
      throw new ConflictException('El monto debe ser mayor a 0');
    }

    const pago = this.pagoRepository.create({
      ...createPagoDto,
      envioId,
      estado: 'Pagado',
    });
    return this.pagoRepository.save(pago);
  }

  async findAllPagos(): Promise<Pago[]> {
    return this.pagoRepository.find({
      relations: ['envio'],
    });
  }

  async findOnePago(id: number): Promise<Pago> {
    const pago = await this.pagoRepository.findOne({
      where: { id },
      relations: ['envio'],
    });
    if (!pago) {
      throw new NotFoundException(`Pago con ID ${id} no encontrado`);
    }
    return pago;
  }

  async updatePago(id: number, updatePagoDto: UpdatePagoDto): Promise<Pago> {
    const pago = await this.findOnePago(id);
    Object.assign(pago, updatePagoDto);
    return this.pagoRepository.save(pago);
  }

  async removePago(id: number): Promise<void> {
    const pago = await this.findOnePago(id);
    await this.pagoRepository.remove(pago);
  }
}