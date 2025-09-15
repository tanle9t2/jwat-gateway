import { Args, Context, Int, Mutation, Query, Resolver } from '@nestjs/graphql';

import { firstValueFrom } from 'rxjs';

import { UseGuards } from '@nestjs/common';
import { JwtGuard } from '../auth/guard/jwt.guard';
import { UserSerivce } from './user.service';
import { UserInforResponse } from './dto/user-info.dto';
import { LoginResponse } from '../auth/dto';
import { SigUpUserInput } from './dto/sign-up-use.input';

@Resolver()
export class UserResolver {
  constructor(private readonly userSerivce: UserSerivce) {}

  @Query((returns) => UserInforResponse)
  @UseGuards(JwtGuard)
  async getUserInfo(@Context() context: any) {
    const id = context.req.user.sub;
    const user = await this.userSerivce.getUserInfor(id);
    return user;
  }

  @Mutation((returns) => LoginResponse)
  async signUpUser(@Args('signUpUserInput') signUpUserInput: SigUpUserInput) {
    const { accessToken, refreshToken } =
      await this.userSerivce.createUser(signUpUserInput);

    return { accessToken, refreshToken };
  }
}
