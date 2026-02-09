import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { FavoriteRepository } from '../../domain/favorite.repository';
import { Favorite } from '../../domain/favorite.entity';
import { FavoriteOrmEntity } from './favorite.orm-entity';
import { BullId } from '../../../../modules/bull/domain/value-objects/bull-id.vo';
import { UserId } from '../../../../modules/user/domain/value-objects/user-id.vo';
import { UserOrmEntity } from 'src/modules/user/infrastructure/persistence/user.orm-entity';
import { BullOrmEntity } from 'src/modules/bull/infrastructure/bull.orm-entity';
import { FavoriteBullNotExistsError } from '../../domain/errors/favoriteBullIdNotExists.error';

export class FavoriteTypeOrmRepository implements FavoriteRepository {
  constructor(
    @InjectRepository(FavoriteOrmEntity)
    private readonly repo: Repository<FavoriteOrmEntity>,
  ) {}

  async save(favorite: Favorite): Promise<void> {
    const user = await this.repo.manager.findOne(UserOrmEntity, {
      where: { id: favorite.userId.getValue() },
    });

    const bull = await this.repo.manager.findOne(BullOrmEntity, {
      where: { id: favorite.bullId.getValue() },
    });

    if (!bull) throw new FavoriteBullNotExistsError();

    // Creamos la instancia de FavoriteOrmEntity
    const entity = new FavoriteOrmEntity();
    entity.user = user!;
    entity.bull = bull!;

    // Guardamos
    const saved = await this.repo.save(entity);
  }

  async delete(userId: UserId, bullId: BullId): Promise<void> {
    await this.repo
      .createQueryBuilder()
      .delete()
      .from(FavoriteOrmEntity)
      .where('user_id = :userId', { userId: userId.getValue() })
      .andWhere('bull_id = :bullId', { bullId: bullId.getValue() })
      .execute();
  }

  async exists(userId: UserId, bullId: BullId): Promise<boolean> {
    const count = await this.repo
      .createQueryBuilder('favorite')
      .where('favorite.user_id = :userId', { userId: userId.getValue() })
      .andWhere('favorite.bull_id = :bullId', { bullId: bullId.getValue() })
      .getCount();

    return count > 0;
  }

  async findByUser(userId: UserId): Promise<Favorite[]> {
    const rows = await this.repo
      .createQueryBuilder('favorite')
      .where('user_id = :userId', { userId: userId.getValue() })
      .execute();

    return rows.map((r) => {
      return Favorite.create(
        UserId.create(r.favorite_user_id),
        BullId.create(r.favorite_bull_id),
      );
    });
  }
}
