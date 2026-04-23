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
import { SucursalService } from './sucursal.service';
import { CreateSucursalDto } from './dtos/create-sucursal.dto';
import { UpdateSucursalDto } from './dtos/update-sucursal.dto';

@ApiTags('Sucursales')
@Controller('sucursales')
export class SucursalController {
  constructor(private readonly sucursalService: SucursalService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva sucursal' })
  @ApiBody({ type: CreateSucursalDto })
  @ApiResponse({ status: 201, description: 'Sucursal creada exitosamente' })
  @ApiResponse({ status: 409, description: 'Ya existe una sucursal con este nombre' })
  create(@Body() createSucursalDto: CreateSucursalDto) {
    return this.sucursalService.create(createSucursalDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las sucursales' })
  @ApiResponse({ status: 200, description: 'Lista de sucursales' })
  findAll() {
    return this.sucursalService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una sucursal por ID' })
  @ApiParam({ name: 'id', description: 'ID de la sucursal', type: Number })
  @ApiResponse({ status: 200, description: 'Sucursal encontrada' })
  @ApiResponse({ status: 404, description: 'Sucursal no encontrada' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.sucursalService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una sucursal' })
  @ApiParam({ name: 'id', description: 'ID de la sucursal', type: Number })
  @ApiBody({ type: UpdateSucursalDto })
  @ApiResponse({ status: 200, description: 'Sucursal actualizada' })
  @ApiResponse({ status: 404, description: 'Sucursal no encontrada' })
  @ApiResponse({ status: 409, description: 'Ya existe una sucursal con este nombre' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateSucursalDto: UpdateSucursalDto,
  ) {
    return this.sucursalService.update(id, updateSucursalDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una sucursal' })
  @ApiParam({ name: 'id', description: 'ID de la sucursal', type: Number })
  @ApiResponse({ status: 200, description: 'Sucursal eliminada' })
  @ApiResponse({ status: 404, description: 'Sucursal no encontrada' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.sucursalService.remove(id);
  }

  @Get(':id/empleados')
  @ApiOperation({ summary: 'Obtener empleados de una sucursal' })
  @ApiParam({ name: 'id', description: 'ID de la sucursal', type: Number })
  @ApiResponse({ status: 200, description: 'Lista de empleados' })
  @ApiResponse({ status: 404, description: 'Sucursal no encontrada' })
  getEmpleados(@Param('id', ParseIntPipe) id: number) {
    return this.sucursalService.getEmpleados(id);
  }
}