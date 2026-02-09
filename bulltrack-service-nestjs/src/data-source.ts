import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { UserOrmEntity } from './modules/user/infrastructure/persistence/user.orm-entity';
import { BullOrmEntity } from './modules/bull/infrastructure/bull.orm-entity';
import { FavoriteOrmEntity } from './modules/favorite/infrastructure/persistence/favorite.orm-entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'root',
  password: 'r00t',
  database: 'bulltrack-db',
  entities: [UserOrmEntity, BullOrmEntity, FavoriteOrmEntity],
  migrations: ['src/database/migrations/*.ts'],
});
