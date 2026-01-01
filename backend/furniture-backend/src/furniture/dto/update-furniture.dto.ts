import { PartialType } from '@nestjs/mapped-types';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateFurnitureDto {
  @ApiProperty({ example: 'Wooden Chair', required: false })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ example: 'Solid wood chair', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ example: 1999, required: false })
  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  price?: number;

  @ApiPropertyOptional({ example: 90, required: false })
  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  height?: number;

  @ApiPropertyOptional({ example: 45, required: false })
  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  width?: number;

  @ApiPropertyOptional({ example: 45, required: false })
  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  depth?: number;

  @ApiPropertyOptional({ type: 'string', format: 'binary', required: false })
  @IsOptional()
  imageUrl?: string;
}
