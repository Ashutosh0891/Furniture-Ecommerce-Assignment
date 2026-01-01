import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'Ashutosh Adya' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ example: 'ashuadya8@gmail.com' })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password@123' })
  @IsNotEmpty()
  @IsString()
  @MinLength(12)
  password: string;
}
