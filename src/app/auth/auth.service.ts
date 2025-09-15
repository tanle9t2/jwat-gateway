import {
  Inject,
  Injectable,
  OnModuleInit,
  UnauthorizedException,
} from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { AuthRequset, AuthServiceClient } from '../grpc/generated/auth';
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
    const user = await firstValueFrom(this.authService.validateUser(input));
    if (!user) throw new UnauthorizedException();

    const payload = { sub: user.id, email: user.email, roles: user.role };
    const secret = this.config.get('JWT_SECRET');
    const accessToken = this.jwtService.sign(payload, {
      expiresIn: '15m',
      secret,
    });

    const refreshToken = this.jwtService.sign(
      { sub: user.id },
      { expiresIn: '7d', secret },
    );

    return { accessToken, refreshToken };
  }
}
