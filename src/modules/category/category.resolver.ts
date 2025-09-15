import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { Category } from '../../graphql/entities/category.entity';
import { CreateCategoryDto } from '../../graphql/dto/create-category.dto';
import { PrismaService } from '../../common/prisma.service';

@Resolver(() => Category)
export class CategoryResolver {
  constructor(private readonly prisma: PrismaService) {}

  @Query(() => [Category])
  async categories(
    @Args('organizationId', { type: () => Int }) organizationId: number,
  ): Promise<Category[]> {
    return this.prisma.category.findMany({
      where: { organizationId },
      include: {
        organization: true,
      },
    });
  }

  @Mutation(() => Category)
  async createCategory(
    @Args('input') input: CreateCategoryDto,
  ): Promise<Category> {
    return this.prisma.category.create({
      data: input,
      include: {
        organization: true,
      },
    });
  }
}
