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
import { EncomiendaService } from './encomienda.service';
import { CreateEncomiendaDto } from './dtos/create-encomienda.dto';
import { UpdateEncomiendaDto } from './dtos/update-encomienda.dto';
import { CreateDetallesEncomiendaDto } from './dtos/create-detalles-array.dto';
import { CreateSeguroDto } from './dtos/create-seguro.dto';
import { CreateTipoPaqueteDto } from './dtos/create-tipo-paquete.dto';
import { UpdateTipoPaqueteDto } from './dtos/update-tipo-paquete.dto';

@ApiTags('Encomiendas')
@Controller('encomiendas')
export class EncomiendaController {
  constructor(private readonly encomiendaService: EncomiendaService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva encomienda' })
  @ApiBody({ type: CreateEncomiendaDto })
  @ApiResponse({ status: 201, description: 'Encomienda creada exitosamente' })
  @ApiResponse({ status: 404, description: 'Remite, destinatario o tipo de paquete no encontrado' })
  @ApiResponse({ status: 409, description: 'Ya existe una encomienda con este código' })
  create(@Body() createEncomiendaDto: CreateEncomiendaDto) {
    return this.encomiendaService.create(createEncomiendaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las encomiendas' })
  @ApiResponse({ status: 200, description: 'Lista de encomiendas' })
  findAll() {
    return this.encomiendaService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una encomienda por ID' })
  @ApiParam({ name: 'id', description: 'ID de la encomienda', type: Number })
  @ApiResponse({ status: 200, description: 'Encomienda encontrada' })
  @ApiResponse({ status: 404, description: 'Encomienda no encontrada' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.encomiendaService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una encomienda' })
  @ApiParam({ name: 'id', description: 'ID de la encomienda', type: Number })
  @ApiBody({ type: UpdateEncomiendaDto })
  @ApiResponse({ status: 200, description: 'Encomienda actualizada' })
  @ApiResponse({ status: 404, description: 'Encomienda no encontrada' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateEncomiendaDto: UpdateEncomiendaDto,
  ) {
    return this.encomiendaService.update(id, updateEncomiendaDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una encomienda' })
  @ApiParam({ name: 'id', description: 'ID de la encomienda', type: Number })
  @ApiResponse({ status: 200, description: 'Encomienda eliminada' })
  @ApiResponse({ status: 404, description: 'Encomienda no encontrada' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.encomiendaService.remove(id);
  }

  @Post(':id/detalles')
  @ApiOperation({ summary: 'Agregar detalles a una encomienda' })
  @ApiParam({ name: 'id', description: 'ID de la encomienda', type: Number })
  @ApiBody({ type: CreateDetallesEncomiendaDto })
  @ApiResponse({ status: 201, description: 'Detalles agregados' })
  @ApiResponse({ status: 404, description: 'Encomienda o tipo de paquete no encontrado' })
  addDetalles(
    @Param('id', ParseIntPipe) id: number,
    @Body() createDetallesDto: CreateDetallesEncomiendaDto,
  ) {
    return this.encomiendaService.addDetalles(id, createDetallesDto);
  }

  @Get(':id/detalles')
  @ApiOperation({ summary: 'Obtener detalles de una encomienda' })
  @ApiParam({ name: 'id', description: 'ID de la encomienda', type: Number })
  @ApiResponse({ status: 200, description: 'Lista de detalles' })
  @ApiResponse({ status: 404, description: 'Encomienda no encontrada' })
  getDetalles(@Param('id', ParseIntPipe) id: number) {
    return this.encomiendaService.getDetalles(id);
  }

  @Post(':id/seguro')
  @ApiOperation({ summary: 'Registrar seguro para una encomienda' })
  @ApiParam({ name: 'id', description: 'ID de la encomienda', type: Number })
  @ApiBody({ type: CreateSeguroDto })
  @ApiResponse({ status: 201, description: 'Seguro registrado' })
  @ApiResponse({ status: 400, description: 'Ya existe un seguro para esta encomienda' })
  @ApiResponse({ status: 404, description: 'Encomienda no encontrada' })
  addSeguro(
    @Param('id', ParseIntPipe) id: number,
    @Body() createSeguroDto: CreateSeguroDto,
  ) {
    return this.encomiendaService.addSeguro(id, createSeguroDto);
  }
}

@ApiTags('Tipos de Paquete')
@Controller('tipo-paquete')
export class TipoPaqueteController {
  constructor(private readonly encomiendaService: EncomiendaService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un tipo de paquete' })
  @ApiBody({ type: CreateTipoPaqueteDto })
  @ApiResponse({ status: 201, description: 'Tipo de paquete creado' })
  @ApiResponse({ status: 409, description: 'Ya existe un tipo de paquete con este nombre' })
  create(@Body() createTipoPaqueteDto: CreateTipoPaqueteDto) {
    return this.encomiendaService.createTipoPaquete(createTipoPaqueteDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los tipos de paquete' })
  @ApiResponse({ status: 200, description: 'Lista de tipos de paquete' })
  findAll() {
    return this.encomiendaService.findAllTipoPaquete();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un tipo de paquete por ID' })
  @ApiParam({ name: 'id', description: 'ID del tipo de paquete', type: Number })
  @ApiResponse({ status: 200, description: 'Tipo de paquete encontrado' })
  @ApiResponse({ status: 404, description: 'Tipo de paquete no encontrado' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.encomiendaService.findOneTipoPaquete(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un tipo de paquete' })
  @ApiParam({ name: 'id', description: 'ID del tipo de paquete', type: Number })
  @ApiBody({ type: UpdateTipoPaqueteDto })
  @ApiResponse({ status: 200, description: 'Tipo de paquete actualizado' })
  @ApiResponse({ status: 404, description: 'Tipo de paquete no encontrado' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTipoPaqueteDto: UpdateTipoPaqueteDto,
  ) {
    return this.encomiendaService.updateTipoPaquete(id, updateTipoPaqueteDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un tipo de paquete' })
  @ApiParam({ name: 'id', description: 'ID del tipo de paquete', type: Number })
  @ApiResponse({ status: 200, description: 'Tipo de paquete eliminado' })
  @ApiResponse({ status: 404, description: 'Tipo de paquete no encontrado' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.encomiendaService.removeTipoPaquete(id);
  }
}