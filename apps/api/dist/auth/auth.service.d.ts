import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { User, UserPayload } from './interfaces/user.interface';
export declare class AuthService {
    private jwtService;
    private users;
    constructor(jwtService: JwtService);
    register(registerDto: RegisterDto): Promise<{
        id: string;
        name: string;
        email: string;
        message: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        access_token: string;
    }>;
    validateUser(payload: UserPayload): User | null;
    getUserData(id: string): {
        id: string;
        name: string;
        email: string;
    } | null;
}
