import { UserRepository } from 'src/modules/user/domain/user.repository';
import * as bcrypt from 'bcrypt';
import { TokenService } from './ports/token.service';
import { UnauthorizedError } from 'src/modules/shared/domain/errors/unauthorized.error';

export class LoginUseCase {
  constructor(
    private readonly userRepo: UserRepository,
    private readonly tokenService: TokenService,
  ) {}

  async execute(email: string, password: string) {
    const user = await this.userRepo.findByEmail(email);
    if (!user) throw new UnauthorizedError();

    const valid = await bcrypt.compare(password, user.passwordHash.hashed);
    if (!valid) throw new UnauthorizedError();

    return {
      accessToken: this.tokenService.generateToken({
        sub: user.id,
        email: user.email.getValue(),
      }),
    };
  }
}
