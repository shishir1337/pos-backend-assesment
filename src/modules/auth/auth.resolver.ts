import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { AuthResponse } from '../../graphql/entities/auth.entity';
import { LoginDto } from '../../graphql/dto/login.dto';
import { PrismaService } from '../../common/prisma.service';

@Resolver(() => AuthResponse)
export class AuthResolver {
  constructor(private readonly prisma: PrismaService) {}

  @Mutation(() => AuthResponse)
  async login(@Args('input') input: LoginDto): Promise<AuthResponse> {
    const user = await this.prisma.user.findUnique({
      where: { email: input.email },
      include: { organization: true },
    });

    if (!user) {
      throw new Error('User not found');
    }

    // TODO: Implement JWT token generation
    const token = `mock-token-${user.id}-${user.organizationId}`;

    return {
      token,
      userId: user.id,
      organizationId: user.organizationId,
    };
  }
}
