import { Args, Context, Int, Mutation, Query, Resolver } from '@nestjs/graphql';

import { firstValueFrom } from 'rxjs';
import { InverterService } from './inverter.service';
import { GetInverterAgrs } from './dto/get-inverter.args';
import { Inverter, InverterListResponse } from './dto/inverter-list.dto';
import { UseGuards } from '@nestjs/common';
import { JwtGuard } from '../auth/guard/jwt.guard';

@Resolver()
export class InverterResolver {
  constructor(private readonly inverterService: InverterService) {}

  @Query((returns) => InverterListResponse)
  @UseGuards(JwtGuard)
  async getInverts(
    @Args()
    agrs: GetInverterAgrs,
  ): Promise<InverterListResponse> {
    const response = this.inverterService.findAll(agrs);
    return response;
  }
}
