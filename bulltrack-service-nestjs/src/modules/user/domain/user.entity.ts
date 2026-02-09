// user.entity.ts
import { Email } from './value-objects/email.vo';
import { Password } from './value-objects/password.vo';

export class User {
  constructor(
    public readonly id: string,
    public readonly email: Email,
    public readonly passwordHash: Password,
  ) {}

  validatePassword(hash: string): boolean {
    return this.passwordHash.hashed === hash;
  }
}
