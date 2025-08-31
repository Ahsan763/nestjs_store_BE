import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { Prisma } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(private users: UsersService, private jwt: JwtService) {}

  async signUp(dto: { name: string; email: string; password: string }) {
    const exists = await this.users.findByEmail(dto.email);
    if (exists) throw new ConflictException('Email already in use');
    const hash = await bcrypt.hash(dto.password, 10);
    const user = await this.users.create({ name: dto.name, email: dto.email, password: hash });
    return this.issueTokens(user.id, user.email);
  }

  async signIn(dto: { email: string; password: string }) {
    const user = await this.users.findByEmail(dto.email);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const ok = await bcrypt.compare(dto.password, user.password);
    if (!ok) throw new UnauthorizedException('Invalid credentials');
    return this.issueTokens(user.id, user.email);
  }

  private issueTokens(id: number, email: string) {
    const payload = { sub: id, email };
    return {
      accessToken: this.jwt.sign(payload),
    };
  }
}
