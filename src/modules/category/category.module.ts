import { Module } from '@nestjs/common';
import { CategoryResolver } from './category.resolver';
import { PrismaService } from '../../common/prisma.service';

@Module({
  providers: [CategoryResolver, PrismaService],
})
export class CategoryModule {}
