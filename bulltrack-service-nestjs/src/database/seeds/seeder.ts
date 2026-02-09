import { AppDataSource } from '../../data-source';
import { BullSeed } from './bull.seed';
import { UserSeed } from './user.seed';

async function seed() {
  await AppDataSource.initialize();

  await new UserSeed().run(AppDataSource);
  await new BullSeed().run(AppDataSource);

  await AppDataSource.destroy();
}

seed()
  .then(() => {
    console.info('🌱 Seeds ejecutados');
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
