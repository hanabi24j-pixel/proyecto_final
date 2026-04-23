import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EnvioService } from './envio.service';
import { EnvioController } from './envio.controller';
import { Envio } from './entities/envio.entity';
import { Seguimiento } from './entities/seguimiento.entity';
import { EstadoEnvio } from '../seed/entities/estado-envio.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Envio, Seguimiento, EstadoEnvio])],
  providers: [EnvioService],
  controllers: [EnvioController],
  exports: [EnvioService],
})
export class EnvioModule {}