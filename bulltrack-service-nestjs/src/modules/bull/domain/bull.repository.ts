// bull.repository.ts
import { ListBullsDto } from '../application/dto/list-bulls.dto';
import { Bull } from './bull.entity';

export interface BullRepository {
  saveMany(bulls: Bull[]): Promise<void>;
  // findAll(): Promise<Bull[]>;
  findFilteredBulls(filters: ListBullsDto, userId: string);
}
