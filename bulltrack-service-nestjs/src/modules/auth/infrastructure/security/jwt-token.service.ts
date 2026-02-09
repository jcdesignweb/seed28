import { JwtService } from '@nestjs/jwt';
import { TokenService } from '../../application/ports/token.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtTokenService implements TokenService {
  constructor(private readonly jwt: JwtService) {}

  generateToken(payload: { sub: string; email: string }): string {
    return this.jwt.sign(payload);
  }
}
