import { DomainError } from '../../../shared/domain/errors/domain-error';

export class FavoriteBullNotExistsError extends DomainError {
  readonly code = 'FAVORITE_BULL_ID_NO_EXISTS';

  constructor() {
    super('Bull id does not exists');
  }
}
