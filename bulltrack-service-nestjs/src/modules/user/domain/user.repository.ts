// modules/auth/domain/repositories/user.repository.ts
import { User } from './user.entity';

export interface UserRepository {
  findByEmail(email: string): Promise<User | null>;
}
