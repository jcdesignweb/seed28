import { DataSource } from 'typeorm';
import { UserOrmEntity } from '../../modules/user/infrastructure/persistence/user.orm-entity';
import * as bcrypt from 'bcrypt';

const EMAIL = 'admin@seed28.com';
const PASSWORD = 'seed28';

export class UserSeed {
  async run(dataSource: DataSource) {
    const repo = dataSource.getRepository(UserOrmEntity);

    const exists = await repo.findOneBy({ email: EMAIL });
    if (exists) return;

    await repo.save({
      email: EMAIL,
      passwordHash: await bcrypt.hash(PASSWORD, 10),
    });
  }
}
