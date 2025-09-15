import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import {
  Empty,
  InverterListResponse,
  InverterServiceClient,
} from '../grpc/generated/inverter';
import type { ClientGrpc } from '@nestjs/microservices';
import { firstValueFrom, Observable } from 'rxjs';
import { UserServiceClient } from '../grpc/generated/user';
import { UserInforResponse } from './dto/user-info.dto';
import { SigUpUserInput } from './dto/sign-up-use.input';
import { ConfigService } from '@nestjs/config';
import { LoginResponse } from '../auth/dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UserSerivce implements OnModuleInit {
  private userService: UserServiceClient;

  constructor(
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    @Inject('USER_PACKAGE') private client: ClientGrpc,
  ) {}
  onModuleInit() {
    this.userService = this.client.getService<UserServiceClient>('UserService');
  }

  async getUserInfor(id: number): Promise<UserInforResponse> {
    const response = await firstValueFrom(this.userService.getUserInfo({ id }));

    return {
      id: response.id,
      username: response.username,
      firstName: response.firstName,
      lastName: response.lastName,
      email: response.email,
    };
  }

  async createUser(userSignUpInput: SigUpUserInput): Promise<LoginResponse> {
    const response = await firstValueFrom(
      this.userService.signUpUser(userSignUpInput),
    );
    const payload = {
      sub: response.id,
      email: response.email,
      roles: response.role,
    };
    const secret = this.config.get('JWT_SECRET');
    const accessToken = await this.jwtService.signAsync(payload, {
      expiresIn: '15m',
      secret,
    });

    const refreshToken = await this.jwtService.signAsync(
      { sub: response.id },
      { expiresIn: '7d', secret },
    );
    return {
      accessToken,
      refreshToken,
    };
  }
}
