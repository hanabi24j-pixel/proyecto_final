import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody, ApiResponse } from '@nestjs/swagger';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Entrega } from './entities/entrega.entity';
import { Envio } from '../envio/entities/envio.entity';
import { CreateEntregaDto } from './dtos/create-entrega.dto';
import { UpdateEntregaDto } from './dtos/update-entrega.dto';
import { NotFoundException, ConflictException } from '@nestjs/common';

@ApiTags('Entregas')
@Controller('entregas')
export class EntregaController {
  constructor(
    @InjectRepository(Entrega)
    private entregaRepository: Repository<Entrega>,
    @InjectRepository(Envio)
    private envioRepository: Repository<Envio>,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva entrega' })
  @ApiBody({ type: CreateEntregaDto })
  @ApiResponse({ status: 201, description: 'Entrega creada' })
  @ApiResponse({ status: 404, description: 'Envío no encontrado' })
  @ApiResponse({ status: 409, description: 'Ya existe una entrega para este envío' })
  async create(@Body() createEntregaDto: CreateEntregaDto) {
    const envio = await this.envioRepository.findOne({
      where: { id: createEntregaDto.envioId },
    });
    if (!envio) {
      throw new NotFoundException(`Envío con ID ${createEntregaDto.envioId} no encontrado`);
    }

    const existingEntrega = await this.entregaRepository.findOne({
      where: { envioId: createEntregaDto.envioId },
    });
    if (existingEntrega) {
      throw new ConflictException('Ya existe una entrega para este envío');
    }

    const entrega = this.entregaRepository.create(createEntregaDto);
    return this.entregaRepository.save(entrega);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las entregas' })
  @ApiResponse({ status: 200, description: 'Lista de entregas' })
  async findAll() {
    return this.entregaRepository.find({
      relations: ['envio'],
    });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una entrega por ID' })
  @ApiParam({ name: 'id', description: 'ID de la entrega', type: Number })
  @ApiResponse({ status: 200, description: 'Entrega encontrada' })
  @ApiResponse({ status: 404, description: 'Entrega no encontrada' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const entrega = await this.entregaRepository.findOne({
      where: { id },
      relations: ['envio'],
    });
    if (!entrega) {
      throw new NotFoundException(`Entrega con ID ${id} no encontrada`);
    }
    return entrega;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una entrega' })
  @ApiParam({ name: 'id', description: 'ID de la entrega', type: Number })
  @ApiBody({ type: UpdateEntregaDto })
  @ApiResponse({ status: 200, description: 'Entrega actualizada' })
  @ApiResponse({ status: 404, description: 'Entrega no encontrada' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateEntregaDto: UpdateEntregaDto,
  ) {
    const entrega = await this.findOne(id);
    Object.assign(entrega, updateEntregaDto);
    return this.entregaRepository.save(entrega);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una entrega' })
  @ApiParam({ name: 'id', description: 'ID de la entrega', type: Number })
  @ApiResponse({ status: 200, description: 'Entrega eliminada' })
  @ApiResponse({ status: 404, description: 'Entrega no encontrada' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    const entrega = await this.findOne(id);
    await this.entregaRepository.remove(entrega);
  }
}