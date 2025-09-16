import {
  Inject,
  Injectable,
  OnModuleInit,
  UnauthorizedException,
} from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import {
  AuthRequset,
  AuthServiceClient,
  RefreshTokenRequet,
  RefreshTokenResponse,
} from '../../grpc/generated/auth';
import { JwtService } from '@nestjs/jwt';
import { LoginResponse } from './dto';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService implements OnModuleInit {
  private authService: AuthServiceClient;

  constructor(
    private readonly config: ConfigService,
    private readonly jwtService: JwtService,
    @Inject('AUTH_PACKAGE') private client: ClientGrpc,
  ) {}
  onModuleInit() {
    this.authService = this.client.getService<AuthServiceClient>('AuthService');
  }
  async login(input: AuthRequset): Promise<LoginResponse> {
    const { accessToken, refreshToken } = await firstValueFrom(
      this.authService.validateUser(input),
    );
    if (!accessToken) throw new UnauthorizedException();

    return { accessToken, refreshToken };
  }

  async getToken(input: RefreshTokenRequet): Promise<RefreshTokenResponse> {
    const { accessToken } = await firstValueFrom(
      this.authService.getToken(input),
    );
    if (!accessToken) throw new UnauthorizedException();

    return { accessToken };
  }
}
