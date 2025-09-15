import { Field, InputType, Int } from '@nestjs/graphql';
import { IsNotEmpty, IsNumber, IsPositive } from 'class-validator';

@InputType()
export class PlaceOrderDto {
  @Field(() => Int)
  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  productId: number;

  @Field(() => Int)
  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  quantity: number;
}
