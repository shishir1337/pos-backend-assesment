import { Module } from '@nestjs/common';
import { AuthResolver } from './auth.resolver';
import { PrismaService } from '../../common/prisma.service';

@Module({
  providers: [AuthResolver, PrismaService],
})
export class AuthModule {}
