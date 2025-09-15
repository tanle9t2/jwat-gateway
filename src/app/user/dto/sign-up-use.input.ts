import { Field, InputType, Int, ObjectType } from '@nestjs/graphql';

@InputType()
export class SigUpUserInput {
  @Field()
  username: string;

  @Field()
  email: string;

  @Field()
  password: string;

  @Field()
  firstName: string;

  @Field()
  lastName: string;
}
