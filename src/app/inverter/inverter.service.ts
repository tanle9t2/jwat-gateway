import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { Empty, InverterServiceClient } from '../grpc/generated/inverter';
import type { ClientGrpc } from '@nestjs/microservices';
import { firstValueFrom, Observable } from 'rxjs';
import { Inverter, InverterListResponse } from './dto/inverter-list.dto';
import {} from 'src/utils/helper';

@Injectable()
export class InverterService implements OnModuleInit {
  private inverterService: InverterServiceClient;

  constructor(@Inject('INVERTER_PACKAGE') private client: ClientGrpc) {}
  onModuleInit() {
    this.inverterService =
      this.client.getService<InverterServiceClient>('InverterService');
  }

  async findAll(): Promise<InverterListResponse> {
    const grpcResponse = await firstValueFrom(this.inverterService.findAll({}));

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
