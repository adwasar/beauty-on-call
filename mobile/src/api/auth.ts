import { apiGet, apiPost } from './client';

export type UserRole = 'master' | 'client';

export type RegisterRequest = {
  email: string;
  password: string;
  role: UserRole;
};

export type PublicUser = {
  id: string;
  email: string;
  role: UserRole;
};

export type RegisterResponse = {
  token: string;
  user: {
    id: string;
    email: string;
    role: UserRole;
  };
};

export function register(payload: RegisterRequest): Promise<RegisterResponse> {
  return apiPost<RegisterResponse>('/auth/register', payload);
}

type UsersResponse = {
  users: PublicUser[];
};

export function fetchUsers(): Promise<UsersResponse> {
  return apiGet<UsersResponse>('/auth/users');
}
