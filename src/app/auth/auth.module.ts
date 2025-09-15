import { Module } from '@nestjs/common';
import { JwtStrategy } from './strategy';
import { AuthResolver } from './auth.resolver';
import { GrpcClientModule } from '../grpc-client/grpc-client.module';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [GrpcClientModule, JwtModule.register({})],
  controllers: [],
  providers: [JwtStrategy, AuthResolver, AuthService],
})
export class AuthModule {}
