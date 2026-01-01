import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNumber, IsString } from 'class-validator';

export class CreateFurnitureDto {
  @ApiProperty({ example: 'Wooden Chair' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'Solid wood chair' })
  @IsString()
  description: string;

  @ApiProperty({ example: 1999 })
  @IsNumber()
  @Type(() => Number)
  price: number;

  @ApiProperty({ example: 90 })
  @IsNumber()
  @Type(() => Number)
  height: number;

  @ApiProperty({ example: 45 })
  @IsNumber()
  @Type(() => Number)
  width: number;

  @ApiProperty({ example: 45 })
  @IsNumber()
  @Type(() => Number)
  depth: number;

  @ApiProperty({ type: 'string', format: 'binary' })
  imageUrl: string;
}
