import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { AuthController } from './auth/auth.controller';
import { UserModule } from './user/user.module';

@Module({
  imports: [PrismaModule, UsersModule, AuthModule, UserModule],
  controllers: [AuthController],
})
export class AppModule {}
