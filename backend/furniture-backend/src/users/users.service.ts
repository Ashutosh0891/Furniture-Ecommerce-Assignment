import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { LoginDto } from './dto/login.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async signup(dto: CreateUserDto) {
    try {
      const existing = await this.userRepo.findOne({
        where: { email: dto.email },
      });

      if (existing) {
        throw new ConflictException('User already exists');
      }

      const hashedPassword = await bcrypt.hash(dto.password, 10);

      const user = this.userRepo.create({
        name: dto.name,
        email: dto.email,
        password: hashedPassword,
      });

      await this.userRepo.save(user);

      return { message: 'Signup successful' };
    } catch (error) {
      return error;
    }
  }

  async login(dto: LoginDto) {
    try {
      const user = await this.userRepo.findOne({
        where: {
          email: dto.email,
          isActive: true,
          isDeleted: false,
        },
      });

      if (!user) {
        throw new UnauthorizedException('Invalid credentials');
      }

      const passwordValid = await bcrypt.compare(dto.password, user.password);

      if (!passwordValid) {
        throw new UnauthorizedException('Invalid credentials');
      }

      const payload = {
        sub: user.id,
        email: user.email,
      };

      const token = this.jwtService.sign(payload);
      user.loginToken = token;
      await this.userRepo.save(user);

      return {
        access_token: token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      };
    } catch (error) {
      return error;
    }
  }

  async getMe(userId: number) {
    try {
      const user = await this.userRepo.findOne({
        where: {
          id: userId,
          isDeleted: false,
          isActive: true,
        },
        select: ['id', 'email', 'name'],
      });

      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      return user;
    } catch (error) {
      return error;
    }
  }

  async updateUser(userId: number, dto: UpdateUserDto) {
    try {
      const user = await this.userRepo.findOne({
        where: { id: userId, isDeleted: false },
      });

      if (!user) {
        throw new BadRequestException('User not found');
      }

      if (dto.email && dto.email !== user.email) {
        const emailExists = await this.userRepo.findOne({
          where: { email: dto.email },
        });

        if (emailExists) {
          throw new BadRequestException('Email already in use');
        }
      }

      if (dto.password) {
        dto.password = await bcrypt.hash(dto.password, 10);
      }

      Object.assign(user, dto);

      await this.userRepo.save(user);

      return { message: 'Profile updated successfully' };
    } catch (error) {
      return error;
    }
  }

  async logout(userId: number) {
    try {
      const user = await this.userRepo.findOne({
        where: { id: userId, isDeleted: false },
      });

      if (!user) {
        throw new BadRequestException('User not found');
      }

      user.loginToken = null;
      await this.userRepo.save(user);

      return {
        message: 'logout successfull',
      };
    } catch (error) {
      return error;
    }
  }

  async findByEmail(email: string) {
    return this.userRepo.findOne({
      where: { email, isActive: true, isDeleted: false },
    });
  }
}
