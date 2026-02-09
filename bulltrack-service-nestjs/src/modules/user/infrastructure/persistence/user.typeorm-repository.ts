import { Repository } from 'typeorm';
import { UserRepository } from '../../domain/user.repository';
import { UserOrmEntity } from './user.orm-entity';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../../domain/user.entity';
import { Email } from '../../domain/value-objects/email.vo';
import { Password } from '../../domain/value-objects/password.vo';

// modules/users/infrastructure/persistence/user.typeorm-repository.ts
export class UserTypeOrmRepository implements UserRepository {
  constructor(
    @InjectRepository(UserOrmEntity)
    private readonly repo: Repository<UserOrmEntity>,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.repo.findOne({ where: { email } });

    return user
      ? new User(
          user.id,
          new Email(user.email),
          new Password(user.passwordHash),
        )
      : null;
  }
}
