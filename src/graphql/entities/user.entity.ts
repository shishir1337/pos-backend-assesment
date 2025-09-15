import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Organization } from './organization.entity';

@ObjectType()
export class User {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field()
  email: string;

  @Field(() => Int)
  organizationId: number;

  @Field(() => Organization)
  organization: Organization;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
