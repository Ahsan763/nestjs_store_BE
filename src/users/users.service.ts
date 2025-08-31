import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, Role } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  create(data: { name: string; email: string; password: string; role?: Role }) {
    return this.prisma.user.create({ data });
  }

  me(id: number) {
    return this.prisma.user.findUnique({ where: { id }, select: { id: true, name: true, email: true, role: true } });
  }
}
