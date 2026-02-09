import { DomainError } from '../../../../modules/shared/domain/errors/domain-error';

export class FavoriteAlreadyExistsError extends DomainError {
  readonly code = 'FAVORITE_ALREADY_EXISTS';

  constructor() {
    super('Bull already marked as favorite');
  }
}
