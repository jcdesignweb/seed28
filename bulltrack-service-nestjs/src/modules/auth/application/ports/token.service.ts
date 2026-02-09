export interface TokenService {
  generateToken(payload: { sub: string; email: string }): string;
}
