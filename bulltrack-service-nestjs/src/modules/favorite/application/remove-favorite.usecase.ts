import { UserId } from 'src/modules/user/domain/value-objects/user-id.vo';
import { FavoriteRepository } from '../domain/favorite.repository';
import { BullId } from 'src/modules/bull/domain/value-objects/bull-id.vo';

export class RemoveFavoriteUseCase {
  constructor(private readonly repo: FavoriteRepository) {}

  async execute(userId: string, bullId: number): Promise<void> {
    await this.repo.delete(UserId.create(userId), BullId.create(bullId));
  }
}
