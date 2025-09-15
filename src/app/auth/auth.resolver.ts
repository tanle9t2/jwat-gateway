import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { LoginInput, LoginResponse } from './dto';
import { AuthService } from './auth.service';
import { status } from '@grpc/grpc-js';
import { GraphQLError } from 'graphql';

import { StatusCodes } from 'http-status-codes';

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
}
