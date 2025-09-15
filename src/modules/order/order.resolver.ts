import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { Order } from '../../graphql/entities/order.entity';
import { PlaceOrderDto } from '../../graphql/dto/place-order.dto';
import { PrismaService } from '../../common/prisma.service';

@Resolver(() => Order)
export class OrderResolver {
  constructor(private readonly prisma: PrismaService) {}

  @Query(() => [Order])
  async orders(
    @Args('organizationId', { type: () => Int }) organizationId: number,
  ): Promise<Order[]> {
    const orders = await this.prisma.order.findMany({
      where: { organizationId },
      include: {
        user: {
          include: {
            organization: true,
          },
        },
        product: {
          include: {
            category: {
              include: {
                organization: true,
              },
            },
            organization: true,
          },
        },
        organization: true,
      },
    });
    
    return orders.map(order => ({
      ...order,
      totalPrice: Number(order.totalPrice),
      product: {
        ...order.product,
        price: Number(order.product.price),
      },
    }));
  }

  @Mutation(() => Order)
  async placeOrder(@Args('input') input: PlaceOrderDto): Promise<Order> {
    // Get the product to calculate total price and check stock
    const product = await this.prisma.product.findUnique({
      where: { id: input.productId },
    });

    if (!product) {
      throw new Error('Product not found');
    }

    if (product.stock < input.quantity) {
      throw new Error('Insufficient stock');
    }

    const totalPrice = Number(product.price) * input.quantity;

    // Create order and update stock in a transaction
    return this.prisma.$transaction(async (tx) => {
      // Create the order
      const order = await tx.order.create({
        data: {
          userId: 1, // TODO: Get from authenticated user
          productId: input.productId,
          quantity: input.quantity,
          totalPrice,
          organizationId: product.organizationId,
        },
        include: {
          user: {
            include: {
              organization: true,
            },
          },
          product: {
            include: {
              category: {
                include: {
                  organization: true,
                },
              },
              organization: true,
            },
          },
          organization: true,
        },
      });

      // Update product stock
      await tx.product.update({
        where: { id: input.productId },
        data: {
          stock: product.stock - input.quantity,
        },
      });

      return {
        ...order,
        totalPrice: Number(order.totalPrice),
        product: {
          ...order.product,
          price: Number(order.product.price),
        },
      };
    });
  }
}
