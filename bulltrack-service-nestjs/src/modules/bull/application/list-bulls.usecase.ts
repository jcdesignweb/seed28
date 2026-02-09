// usecases/list-bulls.usecase.ts
import { Injectable } from '@nestjs/common';
import { Bull } from '../domain/bull.entity';
import { ListBullsDto } from './dto/list-bulls.dto';
import type { BullRepository } from '../domain/bull.repository';

@Injectable()
export class ListBullsUseCase {
  constructor(private readonly bullRepository: BullRepository) {}

  async execute(
    filters: ListBullsDto,
    userId: string,
  ): Promise<{ bulls: Bull[]; total: number }> {
    const { bulls, total } = await this.bullRepository.findFilteredBulls(
      filters,
      userId,
    );

    const bullsWithScore = bulls.map((bull) => ({
      ...bull,
      bullScore: Number(bull.bullScore),
    }));

    return { bulls: bullsWithScore, total };
  }
}
