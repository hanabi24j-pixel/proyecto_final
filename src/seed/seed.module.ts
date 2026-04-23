import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedService } from './seed.service';
import { EstadoEnvio } from './entities/estado-envio.entity';
import { TipoPaquete } from './entities/tipo-paquete.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EstadoEnvio, TipoPaquete])],
  providers: [SeedService],
  exports: [SeedService],
})
export class SeedModule {}