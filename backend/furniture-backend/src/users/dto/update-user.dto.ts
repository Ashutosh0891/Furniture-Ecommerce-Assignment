import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto {
  @ApiProperty({ example: 'Ashutosh Adya' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ example: 'ashuadya8@gmail.com' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ example: 'password@123' })
  @IsOptional()
  @MinLength(12)
  password?: string;
}
