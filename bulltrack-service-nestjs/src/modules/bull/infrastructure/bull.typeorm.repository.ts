import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { BullOrmEntity } from './bull.orm-entity';
import { InjectRepository } from '@nestjs/typeorm';
import { BullRepository } from '../domain/bull.repository';
import { Bull } from '../domain/bull.entity';
import { ListBullsDto } from '../application/dto/list-bulls.dto';
import { BullStats } from '../domain/value-objects/bull-stats.vo';

@Injectable()
export class BullTypeOrmRepository implements BullRepository {
  constructor(
    @InjectRepository(BullOrmEntity)
    private readonly repo: Repository<BullOrmEntity>,
  ) {}

  async saveMany(bulls: Bull[]): Promise<void> {
    const ormBulls = bulls.map((bull) => ({
      ...bull,
      stats: bull.stats,
    }));
    await this.repo.save(ormBulls);
  }

  async findFilteredBulls(
    filters: ListBullsDto,
    userId: string,
  ): Promise<{ bulls: Bull[]; total: number }> {
    const qb = this.repo
      .createQueryBuilder('bull')
      .leftJoin('bull.favorites', 'favorite', 'favorite.user_id = :userId', {
        userId,
      })
      .addSelect('favorite.id', 'favorite_id');

    if (filters.search) {
      qb.andWhere('bull.caravana ILIKE :search OR bull.nombre ILIKE :search', {
        search: `%${filters.search}%`,
      });
    }

    if (filters.origen) {
      qb.andWhere('bull.origen = :origen', { origen: filters.origen });
    }

    if (filters.paraVaquillona !== undefined) {
      qb.andWhere('bull.uso = :pv', { pv: filters.paraVaquillona });
    }

    if (filters.pelaje) {
      qb.andWhere('bull.pelaje = :pelaje', { pelaje: filters.pelaje });
    }

    // PAGINACIÓN
    const page = filters.page ?? 1;
    const limit = filters.limit ?? 10;
    qb.skip((page - 1) * limit).take(limit);

    const bullScoreExpr = `
      ( (bull.stats->>'crecimiento')::numeric * 0.3 +
        (bull.stats->>'facilidad_parto')::numeric * 0.25 +
        (bull.stats->>'reproduccion')::numeric * 0.2 +
        (bull.stats->>'moderacion')::numeric * 0.15 +
        (bull.stats->>'carcasa')::numeric * 0.1 )
    `;

    qb.addSelect(bullScoreExpr, 'bull_score');

    console.log("filters", filters)
    if (filters.sortByBullScore) {
      qb.orderBy(
        'bull_score',
        filters.sortByBullScore.toUpperCase() as 'ASC' | 'DESC',
      );
    }

    const { entities: ormBulls, raw } = await qb.getRawAndEntities();

    const bulls = ormBulls.map((orm, index) => {
      const bullScore = Number(raw[index].bull_score); // <-- aquí sí tenemos el alias
      return this.toDomain(orm, bullScore);
    });

    return {
      bulls,
      total: ormBulls.length,
    };
  }

  private toDomain(orm: BullOrmEntity, bullScore: number): Bull {
    const stats = new BullStats(
      orm.stats.crecimiento,
      orm.stats.facilidad_parto,
      orm.stats.reproduccion,
      orm.stats.moderacion,
      orm.stats.carcasa,
    );

    return new Bull(
      orm.id,
      orm.caravana,
      orm.nombre,
      orm.uso,
      orm.origen,
      orm.pelaje,
      orm.raza,
      orm.edadMeses,
      orm.caracteristicaDestacada ?? '',
      stats,
      bullScore,
      orm.favorites.length > 0,
    );
  }
}
