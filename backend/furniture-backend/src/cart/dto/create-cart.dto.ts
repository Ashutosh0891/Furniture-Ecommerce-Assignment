import { Type } from 'class-transformer';
import { IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCartDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  @Type(() => Number)
  furnitureId: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @Type(() => Number)
  @Min(1)
  quantity: number;
}
