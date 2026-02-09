import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { DomainError } from '../domain/errors/domain-error';

@Catch(DomainError)
export class DomainExceptionFilter implements ExceptionFilter {
  catch(error: DomainError, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse();

    const map = {
      NOT_FOUND: 404,
      CONFLICT: 409,
      UNAUTHORIZED: 401,
      FORBIDDEN: 403,
      VALIDATION: 400,
    };

    response.status(map[error.code] ?? 400).json({
      error: error.code,
      message: error.message,
    });
  }
}
