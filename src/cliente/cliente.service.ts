import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from './entities/cliente.entity';
import { ContactoCliente } from './entities/contacto-cliente.entity';
import { Sucursal } from '../sucursal/entities/sucursal.entity';
import { CreateClienteDto } from './dtos/create-cliente.dto';
import { UpdateClienteDto } from './dtos/update-cliente.dto';
import { CreateContactoDto } from './dtos/create-contacto.dto';

@Injectable()
export class ClienteService {
  constructor(
    @InjectRepository(Cliente)
    private clienteRepository: Repository<Cliente>,
    @InjectRepository(ContactoCliente)
    private contactoRepository: Repository<ContactoCliente>,
    @InjectRepository(Sucursal)
    private sucursalRepository: Repository<Sucursal>,
  ) {}

  async create(createClienteDto: CreateClienteDto): Promise<Cliente> {
    const existingCliente = await this.clienteRepository.findOne({
      where: { ci: createClienteDto.ci },
    });

    if (existingCliente) {
      throw new ConflictException('Ya existe un cliente con esta cédula de identidad');
    }

    const cliente = this.clienteRepository.create(createClienteDto);
    return this.clienteRepository.save(cliente);
  }

  async findAll(): Promise<Cliente[]> {
    return this.clienteRepository.find({
      relations: ['contactos', 'sucursales'],
    });
  }

  async findOne(id: number): Promise<Cliente> {
    const cliente = await this.clienteRepository.findOne({
      where: { id },
      relations: ['contactos', 'sucursales'],
    });

    if (!cliente) {
      throw new NotFoundException(`Cliente con ID ${id} no encontrado`);
    }

    return cliente;
  }

  async update(id: number, updateClienteDto: UpdateClienteDto): Promise<Cliente> {
    const cliente = await this.findOne(id);

    if (updateClienteDto.ci && updateClienteDto.ci !== cliente.ci) {
      const existingCliente = await this.clienteRepository.findOne({
        where: { ci: updateClienteDto.ci },
      });

      if (existingCliente) {
        throw new ConflictException('Ya existe un cliente con esta cédula de identidad');
      }
    }

    Object.assign(cliente, updateClienteDto);
    return this.clienteRepository.save(cliente);
  }

  async remove(id: number): Promise<void> {
    const cliente = await this.findOne(id);
    await this.clienteRepository.remove(cliente);
  }

  async addContacto(clienteId: number, createContactoDto: CreateContactoDto): Promise<ContactoCliente> {
    const cliente = await this.findOne(clienteId);

    const contacto = this.contactoRepository.create({
      ...createContactoDto,
      clienteId: cliente.id,
    });

    return this.contactoRepository.save(contacto);
  }

  async getContactos(clienteId: number): Promise<ContactoCliente[]> {
    await this.findOne(clienteId);

    return this.contactoRepository.find({
      where: { clienteId },
    });
  }

  async removeContacto(clienteId: number, contactoId: number): Promise<void> {
    await this.findOne(clienteId);

    const contacto = await this.contactoRepository.findOne({
      where: { id: contactoId, clienteId },
    });

    if (!contacto) {
      throw new NotFoundException(`Contacto con ID ${contactoId} no encontrado para este cliente`);
    }

    await this.contactoRepository.remove(contacto);
  }

  async addSucursal(clienteId: number, sucursalId: number): Promise<Cliente> {
    const cliente = await this.findOne(clienteId);

    const sucursal = await this.sucursalRepository.findOne({
      where: { id: sucursalId },
    });

    if (!sucursal) {
      throw new NotFoundException(`Sucursal con ID ${sucursalId} no encontrada`);
    }

    const hasSucursal = cliente.sucursales.some((s) => s.id === sucursalId);
    if (hasSucursal) {
      throw new BadRequestException('El cliente ya tiene asignada esta sucursal');
    }

    cliente.sucursales.push(sucursal);
    return this.clienteRepository.save(cliente);
  }

  async removeSucursal(clienteId: number, sucursalId: number): Promise<Cliente> {
    const cliente = await this.findOne(clienteId);

    const hasSucursal = cliente.sucursales.some((s) => s.id === sucursalId);
    if (!hasSucursal) {
      throw new NotFoundException('El cliente no tiene asignada esta sucursal');
    }

    cliente.sucursales = cliente.sucursales.filter((s) => s.id !== sucursalId);
    return this.clienteRepository.save(cliente);
  }

  async getSucursales(clienteId: number): Promise<Sucursal[]> {
    const cliente = await this.findOne(clienteId);
    return cliente.sucursales;
  }
}