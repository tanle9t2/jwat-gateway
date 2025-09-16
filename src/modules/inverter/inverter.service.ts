import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import {
  InverterServiceClient,
  InvertersRequest,
} from '../../grpc/generated/inverter';
import type { ClientGrpc } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

import {} from 'src/utils/helper';
import { GetInverterAgrs, Inverter, InverterListResponse } from './dto';

@Injectable()
export class InverterService implements OnModuleInit {
  private inverterService: InverterServiceClient;

  constructor(@Inject('INVERTER_PACKAGE') private client: ClientGrpc) {}
  onModuleInit() {
    this.inverterService =
      this.client.getService<InverterServiceClient>('InverterService');
  }

  async findAll(agrs: GetInverterAgrs): Promise<InverterListResponse> {
    const request: InvertersRequest = { ...agrs };

    const grpcResponse = await firstValueFrom(
      this.inverterService.findAll(request),
    );

    return {
      data: grpcResponse.inverters.map((item) =>
        Object.assign(new Inverter(), {
          ...item,
          updatedAt: item.updatedAt?.seconds
            ? new Date(item.updatedAt.seconds * 1000)
            : null,
        }),
      ),
      totalElements: grpcResponse.totalElements,
      pages: grpcResponse.pages,
      size: grpcResponse.size,
      curPage: grpcResponse.page,
      isLast: grpcResponse.isLast,
    };
  }
}
