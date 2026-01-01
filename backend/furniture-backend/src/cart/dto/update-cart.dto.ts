import { IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateCartDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  @Type(() => Number)
  @Min(1)
  quantity: number;
}
