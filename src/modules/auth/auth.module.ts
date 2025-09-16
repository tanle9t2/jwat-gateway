import { Module } from '@nestjs/common';
import { JwtStrategy } from './strategy';
import { AuthResolver } from './auth.resolver';
import { GrpcClientModule } from '../../grpc-client/grpc-client.module';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { RefreshTokenStrategy } from './strategy/refreshToken.strategy';

@Module({
  imports: [GrpcClientModule, JwtModule.register({})],
  controllers: [],
  providers: [JwtStrategy, RefreshTokenStrategy, AuthResolver, AuthService],
})
export class AuthModule {}
