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
import { PagoService } from './pago.service';
import { CreatePagoDto } from './dtos/create-pago.dto';
import { UpdatePagoDto } from './dtos/update-pago.dto';

@ApiTags('Pagos')
@Controller('pagos')
export class PagoController {
  constructor(private readonly pagoService: PagoService) {}

  @Post('envio/:envioId')
  @ApiOperation({ summary: 'Registrar pago para un envío' })
  @ApiParam({ name: 'envioId', description: 'ID del envío', type: Number })
  @ApiBody({ type: CreatePagoDto })
  @ApiResponse({ status: 201, description: 'Pago registrado' })
  @ApiResponse({ status: 404, description: 'Envío no encontrado' })
  createPago(
    @Param('envioId', ParseIntPipe) envioId: number,
    @Body() createPagoDto: CreatePagoDto,
  ) {
    return this.pagoService.createPago(envioId, createPagoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los pagos' })
  @ApiResponse({ status: 200, description: 'Lista de pagos' })
  findAllPagos() {
    return this.pagoService.findAllPagos();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un pago por ID' })
  @ApiParam({ name: 'id', description: 'ID del pago', type: Number })
  @ApiResponse({ status: 200, description: 'Pago encontrado' })
  @ApiResponse({ status: 404, description: 'Pago no encontrado' })
  findOnePago(@Param('id', ParseIntPipe) id: number) {
    return this.pagoService.findOnePago(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un pago' })
  @ApiParam({ name: 'id', description: 'ID del pago', type: Number })
  @ApiBody({ type: UpdatePagoDto })
  @ApiResponse({ status: 200, description: 'Pago actualizado' })
  @ApiResponse({ status: 404, description: 'Pago no encontrado' })
  updatePago(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePagoDto: UpdatePagoDto,
  ) {
    return this.pagoService.updatePago(id, updatePagoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un pago' })
  @ApiParam({ name: 'id', description: 'ID del pago', type: Number })
  @ApiResponse({ status: 200, description: 'Pago eliminado' })
  @ApiResponse({ status: 404, description: 'Pago no encontrado' })
  removePago(@Param('id', ParseIntPipe) id: number) {
    return this.pagoService.removePago(id);
  }
}