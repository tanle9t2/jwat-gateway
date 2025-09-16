import { Args, Context, Mutation, Query, Resolver } from '@nestjs/graphql';
import { LoginInput, LoginResponse } from './dto';
import { AuthService } from './auth.service';
import { status } from '@grpc/grpc-js';
import { GraphQLError, Token } from 'graphql';

import { StatusCodes } from 'http-status-codes';
import { UseGuards } from '@nestjs/common';

import { RefreshTokenGuard } from './guard/refreshToken.guard';
import { TokenResponse } from './dto';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => LoginResponse)
  async login(@Args('input') input: LoginInput) {
    try {
      const { accessToken, refreshToken } = await this.authService.login(input);
      return { accessToken, refreshToken };
    } catch (error: any) {
      if (error?.code === status.UNAUTHENTICATED) {
        throw new GraphQLError('Username/Password invalid', {
          extensions: {
            code: 'UNAUTHENTICATED',
            statusCode: StatusCodes.UNAUTHORIZED,
          },
        });
      }

      throw new GraphQLError(error.message || 'Login failed', {
        extensions: {
          code: 'INTERNAL_SERVER',
          statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
        },
      });
    }
  }

  @Mutation(() => TokenResponse)
  @UseGuards(RefreshTokenGuard)
  async refreshToken(@Context() context: any) {
    const { accessToken } = await this.authService.getToken(context.req.user);

    return { accessToken };
  }
}
