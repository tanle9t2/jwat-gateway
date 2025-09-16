import { Module } from '@nestjs/common';
import { InverterResolver } from './inverter.resolver';
import { InverterService } from './inverter.service';
import { GrpcClientModule } from 'src/grpc-client/grpc-client.module';

@Module({
  imports: [GrpcClientModule],
  providers: [InverterResolver, InverterService],
})
export class InverterModule {}
