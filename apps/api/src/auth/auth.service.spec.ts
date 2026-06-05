import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

jest.mock('bcrypt');

describe('AuthService', () => {
  let service: AuthService;
  let jwtService: JwtService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn().mockReturnValue('mocked-token'),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    jwtService = module.get<JwtService>(JwtService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      const registerDto: RegisterDto = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
      };

      (bcrypt.hash as jest.Mock).mockResolvedValue('hashed-password');

      const result = await service.register(registerDto);

      expect(result.name).toBe(registerDto.name);
      expect(result.email).toBe(registerDto.email);
      expect(result.message).toBe('User registered successfully');
      expect(result.id).toBeDefined();
      expect(bcrypt.hash).toHaveBeenCalledWith(registerDto.password, 10);
    });

    it('should throw ConflictException when email already exists', async () => {
      const registerDto: RegisterDto = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
      };

      (bcrypt.hash as jest.Mock).mockResolvedValue('hashed-password');

      await service.register(registerDto);

      const duplicateDto: RegisterDto = {
        name: 'Jane Doe',
        email: 'john@example.com',
        password: 'password456',
      };

      await expect(service.register(duplicateDto)).rejects.toThrow(
        ConflictException,
      );
    });
  });

  describe('login', () => {
    it('should return access token on successful login', async () => {
      const registerDto: RegisterDto = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
      };

      (bcrypt.hash as jest.Mock).mockResolvedValue('hashed-password');

      await service.register(registerDto);

      const loginDto: LoginDto = {
        email: 'john@example.com',
        password: 'password123',
      };

      (bcrypt.compare as jest.Mock).mockResolvedValue(true);

      const result = await service.login(loginDto);

      expect(result.access_token).toBe('mocked-token');
      expect(jwtService.sign).toHaveBeenCalled();
    });

    it('should throw UnauthorizedException for non-existent email', async () => {
      const loginDto: LoginDto = {
        email: 'nonexistent@example.com',
        password: 'password123',
      };

      await expect(service.login(loginDto)).rejects.toThrow(
        UnauthorizedException,
      );
    });

    it('should throw UnauthorizedException for invalid password', async () => {
      const registerDto: RegisterDto = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
      };

      (bcrypt.hash as jest.Mock).mockResolvedValue('hashed-password');

      await service.register(registerDto);

      const loginDto: LoginDto = {
        email: 'john@example.com',
        password: 'wrong-password',
      };

      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      await expect(service.login(loginDto)).rejects.toThrow(
        UnauthorizedException,
      );
    });
  });

  describe('validateUser', () => {
    it('should return user data for valid payload', async () => {
      const registerDto: RegisterDto = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
      };

      (bcrypt.hash as jest.Mock).mockResolvedValue('hashed-password');

      const registered = await service.register(registerDto);

      const validateFn = (): ReturnType<typeof service.validateUser> =>
        service.validateUser({
          sub: registered.id,
          email: registered.email,
          name: registered.name,
        });

      const result = validateFn();

      expect(result).toBeDefined();
      expect(result?.email).toBe(registerDto.email);
      expect(result?.name).toBe(registerDto.name);
    });

    it('should return null for non-existent user', () => {
      const result = service.validateUser({
        sub: 'non-existent-id',
        email: 'test@example.com',
        name: 'Test User',
      });

      expect(result).toBeNull();
    });
  });

  describe('getUserData', () => {
    it('should return user data without password', async () => {
      const registerDto: RegisterDto = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
      };

      (bcrypt.hash as jest.Mock).mockResolvedValue('hashed-password');

      const registered = await service.register(registerDto);

      const result = service.getUserData(registered.id);

      expect(result).toBeDefined();
      expect(result?.id).toBe(registered.id);
      expect(result?.name).toBe(registerDto.name);
      expect(result?.email).toBe(registerDto.email);
    });

    it('should return null for non-existent user', () => {
      const result = service.getUserData('non-existent-id');

      expect(result).toBeNull();
    });
  });
});
