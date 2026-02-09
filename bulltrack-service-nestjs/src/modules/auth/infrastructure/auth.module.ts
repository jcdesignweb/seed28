import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthController } from './presentation/auth.controller';
import { JwtTokenService } from './security/jwt-token.service';
import { UserOrmEntity } from '../../../modules/user/infrastructure/persistence/user.orm-entity';
import { LoginUseCase } from '../application/login.usecase';
import { UserTypeOrmRepository } from '../../../modules/user/infrastructure/persistence/user.typeorm-repository';
import { ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserOrmEntity]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1d' },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    {
      provide: 'UserRepository',
      useClass: UserTypeOrmRepository,
    },
    {
      provide: 'TokenService',
      useClass: JwtTokenService,
    },
    {
      provide: LoginUseCase,
      useFactory: (userRepo, tokenService) =>
        new LoginUseCase(userRepo, tokenService),
      inject: ['UserRepository', 'TokenService'],
    },
    JwtStrategy,
  ],
  exports: [PassportModule, JwtModule],
})
export class AuthModule {}
