import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomUUID } from 'crypto';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { User, UserPayload } from './interfaces/user.interface';

@Injectable()
export class AuthService {
  private users: User[] = [];

  constructor(private jwtService: JwtService) {}

  async register(registerDto: RegisterDto): Promise<{
    id: string;
    name: string;
    email: string;
    message: string;
  }> {
    const { name, email, password } = registerDto;

    const existingUser = this.users.find((u) => u.email === email);
    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const id = randomUUID();

    const user: User = {
      id,
      name,
      email,
      password: hashedPassword,
    };

    this.users.push(user);

    return {
      id,
      name,
      email,
      message: 'User registered successfully',
    };
  }

  async login(loginDto: LoginDto): Promise<{ access_token: string }> {
    const { email, password } = loginDto;

    const user = this.users.find((u) => u.email === email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload: UserPayload = {
      sub: user.id,
      email: user.email,
      name: user.name,
    };

    const access_token = this.jwtService.sign(payload);

    return { access_token };
  }

  validateUser(payload: UserPayload): User | null {
    const user = this.users.find((u) => u.id === payload.sub);
    return user ?? null;
  }

  getUserData(id: string): {
    id: string;
    name: string;
    email: string;
  } | null {
    const user = this.users.find((u) => u.id === id);
    if (!user) {
      return null;
    }
    return {
      id: user.id,
      name: user.name,
      email: user.email,
    };
  }
}
