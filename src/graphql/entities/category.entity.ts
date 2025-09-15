import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Organization } from './organization.entity';

@ObjectType()
export class Category {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field(() => String, { nullable: true })
  description?: string | null;

  @Field(() => Int)
  organizationId: number;

  @Field(() => Organization)
  organization: Organization;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
