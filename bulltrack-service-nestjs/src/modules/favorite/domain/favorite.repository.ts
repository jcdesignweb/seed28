import { BullId } from 'src/modules/bull/domain/value-objects/bull-id.vo';
import { UserId } from 'src/modules/user/domain/value-objects/user-id.vo';
import { Favorite } from './favorite.entity';

export interface FavoriteRepository {
  save(favorite: Favorite): Promise<void>;
  delete(userId: UserId, bullId: BullId): Promise<void>;
  exists(userId: UserId, bullId: BullId): Promise<boolean>;
  findByUser(userId: UserId): Promise<Favorite[]>;
}
