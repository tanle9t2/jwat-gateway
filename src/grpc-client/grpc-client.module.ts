import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { join } from 'path';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: 'INVERTER_PACKAGE',
        inject: [ConfigService],
        useFactory: (config: ConfigService) => ({
          transport: Transport.GRPC,
          options: {
            package: 'inverter',
            protoPath: join(__dirname, '../../proto/inverter.proto'),
            url: config.get<string>('GRPC_INVERTER_URL'),
          },
        }),
      },
      {
        name: 'AUTH_PACKAGE',
        inject: [ConfigService],
        useFactory: (config: ConfigService) => ({
          transport: Transport.GRPC,
          options: {
            package: 'auth',
            protoPath: join(__dirname, '../../proto/auth.proto'),
            url: config.get<string>('GRPC_AUTH_URL'),
          },
        }),
      },
      {
        name: 'USER_PACKAGE',
        inject: [ConfigService],
        useFactory: (config: ConfigService) => ({
          transport: Transport.GRPC,
          options: {
            package: 'user',
            protoPath: join(__dirname, '../../proto/user.proto'),
            url: config.get<string>('GRPC_USER_URL'),
          },
        }),
      },
    ]),
  ],
  exports: [ClientsModule],
})
export class GrpcClientModule {}
