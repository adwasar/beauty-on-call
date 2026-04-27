import { IsEmail, IsIn, IsString, MinLength } from 'class-validator';
import { UserRole } from '../types/auth-response.type';

const ROLES: UserRole[] = ['master', 'client'];

export class RegisterDto {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(6)
  password!: string;

  @IsIn(ROLES)
  role!: UserRole;
}
