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
import { ApiTags, ApiOperation, ApiParam, ApiBody, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ClienteService } from './cliente.service';
import { CreateClienteDto } from './dtos/create-cliente.dto';
import { UpdateClienteDto } from './dtos/update-cliente.dto';
import { CreateContactoDto } from './dtos/create-contacto.dto';

@ApiTags('Clientes')
@Controller('clientes')
export class ClienteController {
  constructor(private readonly clienteService: ClienteService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo cliente' })
  @ApiBody({ type: CreateClienteDto })
  @ApiResponse({ status: 201, description: 'Cliente creado exitosamente' })
  @ApiResponse({ status: 409, description: 'Ya existe un cliente con esta cédula' })
  create(@Body() createClienteDto: CreateClienteDto) {
    return this.clienteService.create(createClienteDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los clientes' })
  @ApiResponse({ status: 200, description: 'Lista de clientes' })
  findAll() {
    return this.clienteService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un cliente por ID' })
  @ApiParam({ name: 'id', description: 'ID del cliente', type: Number })
  @ApiResponse({ status: 200, description: 'Cliente encontrado' })
  @ApiResponse({ status: 404, description: 'Cliente no encontrado' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.clienteService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un cliente' })
  @ApiParam({ name: 'id', description: 'ID del cliente', type: Number })
  @ApiBody({ type: UpdateClienteDto })
  @ApiResponse({ status: 200, description: 'Cliente actualizado' })
  @ApiResponse({ status: 404, description: 'Cliente no encontrado' })
  @ApiResponse({ status: 409, description: 'Ya existe un cliente con esta cédula' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateClienteDto: UpdateClienteDto,
  ) {
    return this.clienteService.update(id, updateClienteDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un cliente' })
  @ApiParam({ name: 'id', description: 'ID del cliente', type: Number })
  @ApiResponse({ status: 200, description: 'Cliente eliminado' })
  @ApiResponse({ status: 404, description: 'Cliente no encontrado' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.clienteService.remove(id);
  }

  @Post(':clienteId/contactos')
  @ApiOperation({ summary: 'Agregar un contacto al cliente' })
  @ApiParam({ name: 'clienteId', description: 'ID del cliente', type: Number })
  @ApiBody({ type: CreateContactoDto })
  @ApiResponse({ status: 201, description: 'Contacto creado' })
  @ApiResponse({ status: 404, description: 'Cliente no encontrado' })
  addContacto(
    @Param('clienteId', ParseIntPipe) clienteId: number,
    @Body() createContactoDto: CreateContactoDto,
  ) {
    return this.clienteService.addContacto(clienteId, createContactoDto);
  }

  @Get(':clienteId/contactos')
  @ApiOperation({ summary: 'Obtener todos los contactos de un cliente' })
  @ApiParam({ name: 'clienteId', description: 'ID del cliente', type: Number })
  @ApiResponse({ status: 200, description: 'Lista de contactos' })
  @ApiResponse({ status: 404, description: 'Cliente no encontrado' })
  getContactos(@Param('clienteId', ParseIntPipe) clienteId: number) {
    return this.clienteService.getContactos(clienteId);
  }

  @Delete(':clienteId/contactos/:contactoId')
  @ApiOperation({ summary: 'Eliminar un contacto del cliente' })
  @ApiParam({ name: 'clienteId', description: 'ID del cliente', type: Number })
  @ApiParam({ name: 'contactoId', description: 'ID del contacto', type: Number })
  @ApiResponse({ status: 200, description: 'Contacto eliminado' })
  @ApiResponse({ status: 404, description: 'Cliente o contacto no encontrado' })
  removeContacto(
    @Param('clienteId', ParseIntPipe) clienteId: number,
    @Param('contactoId', ParseIntPipe) contactoId: number,
  ) {
    return this.clienteService.removeContacto(clienteId, contactoId);
  }

  @Post(':clienteId/sucursales/:sucursalId')
  @ApiOperation({ summary: 'Asignar una sucursal al cliente' })
  @ApiParam({ name: 'clienteId', description: 'ID del cliente', type: Number })
  @ApiParam({ name: 'sucursalId', description: 'ID de la sucursal', type: Number })
  @ApiResponse({ status: 200, description: 'Sucursal asignada' })
  @ApiResponse({ status: 404, description: 'Cliente o sucursal no encontrada' })
  @ApiResponse({ status: 400, description: 'El cliente ya tiene esta sucursal asignada' })
  addSucursal(
    @Param('clienteId', ParseIntPipe) clienteId: number,
    @Param('sucursalId', ParseIntPipe) sucursalId: number,
  ) {
    return this.clienteService.addSucursal(clienteId, sucursalId);
  }

  @Delete(':clienteId/sucursales/:sucursalId')
  @ApiOperation({ summary: 'Quitar una sucursal del cliente' })
  @ApiParam({ name: 'clienteId', description: 'ID del cliente', type: Number })
  @ApiParam({ name: 'sucursalId', description: 'ID de la sucursal', type: Number })
  @ApiResponse({ status: 200, description: 'Sucursal quitada' })
  @ApiResponse({ status: 404, description: 'Cliente o sucursal no encontrada' })
  removeSucursal(
    @Param('clienteId', ParseIntPipe) clienteId: number,
    @Param('sucursalId', ParseIntPipe) sucursalId: number,
  ) {
    return this.clienteService.removeSucursal(clienteId, sucursalId);
  }

  @Get(':clienteId/sucursales')
  @ApiOperation({ summary: 'Obtener las sucursales de un cliente' })
  @ApiParam({ name: 'clienteId', description: 'ID del cliente', type: Number })
  @ApiResponse({ status: 200, description: 'Lista de sucursales' })
  @ApiResponse({ status: 404, description: 'Cliente no encontrado' })
  getSucursales(@Param('clienteId', ParseIntPipe) clienteId: number) {
    return this.clienteService.getSucursales(clienteId);
  }
}