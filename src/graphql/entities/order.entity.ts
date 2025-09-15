import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { Organization } from './organization.entity';
import { User } from './user.entity';
import { Product } from './product.entity';

@ObjectType()
export class Order {
  @Field(() => Int)
  id: number;

  @Field(() => Int)
  userId: number;

  @Field(() => Int)
  productId: number;

  @Field(() => Int)
  quantity: number;

  @Field(() => Float)
  totalPrice: number;

  @Field(() => Int)
  organizationId: number;

  @Field(() => User)
  user: User;

  @Field(() => Product)
  product: Product;

  @Field(() => Organization)
  organization: Organization;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
