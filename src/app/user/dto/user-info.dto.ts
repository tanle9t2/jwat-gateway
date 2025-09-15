import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class UserInforResponse {
  @Field((type) => Int)
  id: number;

  @Field()
  username: string;

  @Field()
  email: string;

  @Field()
  firstName: string;

  @Field()
  lastName: string;
}
