import { UserId } from 'src/modules/user/domain/value-objects/user-id.vo';
import { BullId } from '../../../modules/bull/domain/value-objects/bull-id.vo';
import { FavoriteId } from './value-objects/favorite-id.vo';
import { randomUUID } from 'crypto';

export class Favorite {
  private constructor(
    public readonly id: FavoriteId,
    public readonly userId: UserId,
    public readonly bullId: BullId,
    public readonly createdAt: Date,
  ) {}

  static create(userId: UserId, bullId: BullId, createdAt?: Date): Favorite {
    return new Favorite(
      FavoriteId.create(randomUUID()),
      userId,
      bullId,
      createdAt ?? new Date(),
    );
  }
}
