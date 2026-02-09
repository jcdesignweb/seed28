import { FavoriteRepository } from '../domain/favorite.repository';
import { Favorite } from '../domain/favorite.entity';
import { UserId } from '../../../modules/user/domain/value-objects/user-id.vo';
import { BullId } from '../../../modules/bull/domain/value-objects/bull-id.vo';
import { FavoriteAlreadyExistsError } from '../domain/errors/favoriteAlreadyExists.error';

export class AddFavoriteUseCase {
  constructor(private readonly repo: FavoriteRepository) {}

  async execute(userId: string, bullId: number): Promise<void> {
    const user = UserId.create(userId);
    const bull = BullId.create(bullId);

    const exists = await this.repo.exists(user, bull);
    if (exists) {
      throw new FavoriteAlreadyExistsError();
    }

    const favorite = Favorite.create(user, bull);
    await this.repo.save(favorite);
  }
}
