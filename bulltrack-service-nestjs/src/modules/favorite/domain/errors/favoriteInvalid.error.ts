import { DomainError } from '../../../shared/domain/errors/domain-error';

export class FavoriteInvalidError extends DomainError {
  readonly code = 'FAVORITE_INVALID';

  constructor() {
    super('Favorte invalid');
  }
}
