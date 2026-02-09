import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class AddFavoriteDto {
  @ApiProperty({
    description: 'id de bull',
  })
  @IsNumber()
  bullId!: number;
}
