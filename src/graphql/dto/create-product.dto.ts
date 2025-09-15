import { Field, InputType, Float, Int } from '@nestjs/graphql';
import { IsNotEmpty, IsNumber, IsPositive, IsString } from 'class-validator';

@InputType()
export class CreateProductDto {
  @Field()
  @IsNotEmpty()
  @IsString()
  name: string;

  @Field(() => Float)
  @IsNumber()
  @IsPositive()
  price: number;

  @Field(() => Int)
  @IsNumber()
  @IsPositive()
  stock: number;

  @Field(() => Int)
  @IsNumber()
  @IsPositive()
  categoryId: number;

  @Field(() => Int)
  @IsNumber()
  @IsPositive()
  organizationId: number;
}
