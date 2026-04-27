import { randomUUID } from 'node:crypto';
import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { AuthResponse } from './types/auth-response.type';

type StoredUser = {
  id: string;
  email: string;
  password: string;
  role: 'master' | 'client';
};

type PublicUser = Omit<StoredUser, 'password'>;

@Injectable()
export class AuthService {
  private readonly users: StoredUser[] = [];
  private readonly sessions = new Map<string, string>();

  register(payload: RegisterDto): AuthResponse {
    const normalizedEmail = payload.email.trim().toLowerCase();

    const alreadyExists = this.users.some(
      (user) => user.email.toLowerCase() === normalizedEmail,
    );

    if (alreadyExists) {
      throw new ConflictException('User with this email already exists.');
    }

    const user: StoredUser = {
      id: `usr_${this.users.length + 1}`,
      email: normalizedEmail,
      password: payload.password,
      role: payload.role,
    };

    this.users.push(user);

    return this.createAuthResponse(user);
  }

  login(payload: LoginDto): AuthResponse {
    const normalizedEmail = payload.email.trim().toLowerCase();
    const user = this.users.find(
      (existingUser) => existingUser.email === normalizedEmail,
    );

    if (!user || user.password !== payload.password) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    return this.createAuthResponse(user);
  }

  me(authorization?: string): { user: PublicUser } {
    const token = this.extractToken(authorization);
    const userId = this.sessions.get(token);

    if (!userId) {
      throw new UnauthorizedException('Invalid or expired token.');
    }

    const user = this.users.find((storedUser) => storedUser.id === userId);

    if (!user) {
      throw new UnauthorizedException('User not found for provided token.');
    }

    return {
      user: this.toPublicUser(user),
    };
  }

  private createAuthResponse(user: StoredUser): AuthResponse {
    const token = `local_${randomUUID()}`;
    this.sessions.set(token, user.id);

    return {
      token,
      user: this.toPublicUser(user),
    };
  }

  private toPublicUser(user: StoredUser): PublicUser {
    const { password: _password, ...publicUser } = user;
    return publicUser;
  }

  private extractToken(authorization?: string): string {
    if (!authorization) {
      throw new UnauthorizedException('Authorization header is required.');
    }

    const [scheme, token] = authorization.split(' ');

    if (scheme !== 'Bearer' || !token) {
      throw new UnauthorizedException(
        'Authorization header must be in Bearer format.',
      );
    }

    return token;
  }
}
