import { ConflictException, Injectable } from '@nestjs/common';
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

  getUsers(): { users: PublicUser[] } {
    return {
      users: this.users.map(({ password: _password, ...user }) => user),
    };
  }

  register(payload: RegisterDto): AuthResponse {
    const alreadyExists = this.users.some(
      (user) => user.email.toLowerCase() === payload.email.toLowerCase(),
    );

    if (alreadyExists) {
      throw new ConflictException('User with this email already exists.');
    }

    const user: StoredUser = {
      id: `usr_${this.users.length + 1}`,
      email: payload.email,
      password: payload.password,
      role: payload.role,
    };

    this.users.push(user);

    return {
      token: `mock_token_${user.id}`,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    };
  }
}
