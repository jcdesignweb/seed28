import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FavoriteOrmEntity } from './persistence/favorite.orm-entity';
import { FavoriteTypeOrmRepository } from './persistence/favorite.typeorm-repository';
import { RemoveFavoriteUseCase } from '../application/remove-favorite.usecase';
import { ListFavoritesUseCase } from '../application/list-favorite.usecase';
import { AddFavoriteUseCase } from '../application/add-favorite.usecase';
import { FavoriteController } from './presentation/favorite.controller';
import { AuthModule } from 'src/modules/auth/infrastructure/auth.module';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([FavoriteOrmEntity])],

  controllers: [FavoriteController],
  providers: [
    {
      provide: 'FavoriteRepository',
      useClass: FavoriteTypeOrmRepository,
    },
    {
      provide: AddFavoriteUseCase,
      useFactory: (repo) => new AddFavoriteUseCase(repo),
      inject: ['FavoriteRepository'],
    },
    {
      provide: RemoveFavoriteUseCase,
      useFactory: (repo) => new RemoveFavoriteUseCase(repo),
      inject: ['FavoriteRepository'],
    },
    {
      provide: ListFavoritesUseCase,
      useFactory: (repo) => new ListFavoritesUseCase(repo),
      inject: ['FavoriteRepository'],
    },
  ],
})
export class FavoriteModule {}
