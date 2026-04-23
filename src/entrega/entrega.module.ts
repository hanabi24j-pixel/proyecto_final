import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EntregaController } from './entrega.controller';
import { Entrega } from './entities/entrega.entity';
import { Envio } from '../envio/entities/envio.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Entrega, Envio])],
  controllers: [EntregaController],
  exports: [TypeOrmModule],
})
export class EntregaModule {}