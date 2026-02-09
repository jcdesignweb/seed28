import { Module } from '@nestjs/common';
import { HealthController } from './modules/health/infrastructure/presentation/health.controller';
import { AuthModule } from './modules/auth/infrastructure/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UsersModule } from './modules/user/infrastructure/users.module';
import { FavoriteModule } from './modules/favorite/infrastructure/favorite.module';
import { FavoriteOrmEntity } from './modules/favorite/infrastructure/persistence/favorite.orm-entity';
import { BullOrmEntity } from './modules/bull/infrastructure/bull.orm-entity';
import { UserOrmEntity } from './modules/user/infrastructure/persistence/user.orm-entity';
import { BullModule } from './modules/bull/infrastructure/bull.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('POSTGRES_HOST'),
        port: Number(config.get('POSTGRES_PORT')),
        username: config.get('POSTGRES_USER'),
        password: config.get('POSTGRES_PASSWORD'),
        database: config.get('POSTGRES_DB'),
        autoLoadEntities: true,
        //entities: [FavoriteOrmEntity, BullOrmEntity, UserOrmEntity],
        synchronize: false,
      }),
    }),

    BullModule,
    UsersModule,
    AuthModule,
    FavoriteModule,
  ],
  controllers: [HealthController],
  providers: [],
})
export class AppModule {}
