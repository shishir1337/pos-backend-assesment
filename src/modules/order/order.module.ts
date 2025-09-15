import { Module } from '@nestjs/common';
import { OrderResolver } from './order.resolver';
import { PrismaService } from '../../common/prisma.service';

@Module({
  providers: [OrderResolver, PrismaService],
})
export class OrderModule {}
