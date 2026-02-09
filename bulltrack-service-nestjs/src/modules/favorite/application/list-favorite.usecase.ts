import { UserId } from 'src/modules/user/domain/value-objects/user-id.vo';
import { FavoriteRepository } from '../domain/favorite.repository';

export class ListFavoritesUseCase {
  constructor(private readonly repo: FavoriteRepository) {}

  async execute(userId: string) {
    const favorites = await this.repo.findByUser(UserId.create(userId));

    return favorites.map((f) => ({
      //bullId: f.bullId.value,
      bullId: f.bullId.getValue(),
    }));
  }
}
