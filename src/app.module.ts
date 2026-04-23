import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedModule } from './seed/seed.module';
import { ClienteModule } from './cliente/cliente.module';
import { SucursalModule } from './sucursal/sucursal.module';
import { EmpleadoModule } from './empleado/empleado.module';
import { EncomiendaModule } from './encomienda/encomienda.module';
import { EnvioModule } from './envio/envio.module';
import { EntregaModule } from './entrega/entrega.module';
import { PagoModule } from './pago/pago.module';
import { UsuarioModule } from './usuario/usuario.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        autoLoadEntities: true,
        synchronize: false,
      }),
    }),
    SeedModule,
    ClienteModule,
    SucursalModule,
    EmpleadoModule,
    EncomiendaModule,
    EnvioModule,
    EntregaModule,
    PagoModule,
    UsuarioModule,
  ],
})
export class AppModule {}