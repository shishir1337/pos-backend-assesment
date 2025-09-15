import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { Product } from '../../graphql/entities/product.entity';
import { CreateProductDto } from '../../graphql/dto/create-product.dto';
import { PrismaService } from '../../common/prisma.service';

@Resolver(() => Product)
export class ProductResolver {
  constructor(private readonly prisma: PrismaService) {}

  @Query(() => [Product])
  async products(
    @Args('organizationId', { type: () => Int }) organizationId: number,
  ): Promise<Product[]> {
    const products = await this.prisma.product.findMany({
      where: { organizationId },
      include: {
        category: {
          include: {
            organization: true,
          },
        },
        organization: true,
      },
    });

    return products.map(product => ({
      ...product,
      price: Number(product.price),
    }));
  }

  @Mutation(() => Product)
  async createProduct(
    @Args('input') input: CreateProductDto,
  ): Promise<Product> {
    const product = await this.prisma.product.create({
      data: input,
      include: {
        category: {
          include: {
            organization: true,
          },
        },
        organization: true,
      },
    });
    
    return {
      ...product,
      price: Number(product.price),
    };
  }
}
