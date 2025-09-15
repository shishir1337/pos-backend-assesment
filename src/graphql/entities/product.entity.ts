import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { Organization } from './organization.entity';
import { Category } from './category.entity';

@ObjectType()
export class Product {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field(() => Float)
  price: number;

  @Field(() => Int)
  stock: number;

  @Field(() => Int)
  categoryId: number;

  @Field(() => Int)
  organizationId: number;

  @Field(() => Category)
  category: Category;

  @Field(() => Organization)
  organization: Organization;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
