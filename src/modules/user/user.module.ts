import { Module } from '@nestjs/common';
import { UserSerivce } from './user.service';
import { UserResolver } from './user.resolver';
import { GrpcClientModule } from '../../grpc-client/grpc-client.module';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [GrpcClientModule],
  providers: [UserSerivce, UserResolver, JwtService],
})
export class UserModule {}
