import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsInt } from 'class-validator';
import { Type } from 'class-transformer';

export class ListBullsDto {
  @IsOptional()
  @Type(() => Number)
  @ApiPropertyOptional({
    description: 'Página actual',
    example: 1,
    minimum: 1,
  })
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @ApiPropertyOptional({
    description: 'Items por página',
    example: 10,
    minimum: 1,
  })
  limit?: number;


  @IsOptional()
  @Type(() => String)
  @ApiPropertyOptional({
    description: 'Búsqueda por caravana o nombre',
    example: 'Toro 123',
  })
  search?: string;

  @IsOptional()
  @Type(() => String)
  @ApiPropertyOptional({
    description: 'Origen del toro',
    enum: ['propios', 'catalogo', 'favoritos'],
    example: 'propios',
  })
  origen?: 'propios' | 'catalogo' | 'favoritos';

  @IsOptional()
  @ApiPropertyOptional({
    description: 'Indica si es para vaquillona',
    example: true,
  })
  paraVaquillona?: boolean;

  @IsOptional()
  @ApiPropertyOptional({
    description: 'Pelaje del toro',
    enum: ['negro', 'colorado'],
    example: 'negro',
  })
  pelaje?: 'negro' | 'colorado';

  @IsOptional()
  @ApiPropertyOptional({
    description: 'Ordenar por bull score',
    enum: ['asc', 'desc'],
    example: 'desc',
  })
  sortByBullScore?: 'asc' | 'desc';
}



export class TestQueryDto {
  @IsOptional()
  @Type(() => Number)
  @ApiPropertyOptional()
  page?: number;
}


// export interface ListBullsDto {
//   page?: number; // página actual
//   limit?: number; // items por página
//   search?: string; // búsqueda por caravana o nombre
//   origen?: 'propios' | 'catalogo' | 'favoritos';
//   paraVaquillona?: boolean;
//   pelaje?: 'negro' | 'colorado';
//   sortByBullScore?: 'asc' | 'desc';
// }
