import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullOrmEntity } from './bull.orm-entity';
import { BullTypeOrmRepository } from './bull.typeorm.repository';
import { BullsController } from './presentation/bulls.controller';
import { ListBullsUseCase } from '../application/list-bulls.usecase';

@Module({
  imports: [TypeOrmModule.forFeature([BullOrmEntity])],
  providers: [
    {
      provide: 'BullRepository',
      useClass: BullTypeOrmRepository,
    },
    {
      provide: ListBullsUseCase,
      useFactory: (repo) => new ListBullsUseCase(repo),
      inject: ['BullRepository'],
    },
  ],
  exports: ['BullRepository'],
  controllers: [BullsController],
})
export class BullModule {}
