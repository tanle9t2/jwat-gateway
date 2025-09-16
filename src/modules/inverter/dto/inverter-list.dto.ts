import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Page } from 'src/common/page';

@ObjectType()
export class Inverter {
  @Field((type) => Int)
  id: number;

  @Field()
  inverterCode: string;

  @Field()
  inverterName: string;

  @Field()
  slaveAddress: string;

  @Field()
  startAddress: string;

  @Field()
  numberOfPoles: number;

  @Field(() => Date, { nullable: true })
  updatedAt?: Date;

  @Field()
  isFlag: boolean;
}

@ObjectType()
export class InverterListResponse extends Page(Inverter) {}
