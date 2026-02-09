import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserOrmEntity } from './persistence/user.orm-entity';
import { UserTypeOrmRepository } from './persistence/user.typeorm-repository';

// modules/users/infrastructure/users.module.ts
@Module({
  imports: [TypeOrmModule.forFeature([UserOrmEntity])],
  providers: [
    {
      provide: 'UserRepository',
      useClass: UserTypeOrmRepository,
    },
  ],
  exports: ['UserRepository'],
})
export class UsersModule {}
