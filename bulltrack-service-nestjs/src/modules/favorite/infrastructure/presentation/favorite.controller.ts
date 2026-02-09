import {
  Controller,
  Post,
  Delete,
  Get,
  Param,
  UseGuards,
  Body,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../../auth/infrastructure/jwt-auth.guard';
import { CurrentUser } from '../../../auth/infrastructure/current-user.decorator';
import { AddFavoriteUseCase } from '../../application/add-favorite.usecase';
import { RemoveFavoriteUseCase } from '../../application/remove-favorite.usecase';
import { ListFavoritesUseCase } from '../../application/list-favorite.usecase';
import { AddFavoriteDto } from '../../application/dto/add-favorite.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('favorites')
@ApiBearerAuth('access-token') 
@Controller('favorites')
@UseGuards(JwtAuthGuard)
export class FavoriteController {
  constructor(
    private readonly addFavorite: AddFavoriteUseCase,
    private readonly removeFavorite: RemoveFavoriteUseCase,
    private readonly listFavorites: ListFavoritesUseCase,
  ) {}

  @Post()
  async add(@CurrentUser() user: { id: string }, @Body() body: AddFavoriteDto) {
    await this.addFavorite.execute(user.id, body.bullId);
    return { success: true };
  }

  @Delete(':bullId')
  async remove(
    @CurrentUser() user: { id: string },
    @Param('bullId') bullId: number,
  ) {
    await this.removeFavorite.execute(user.id, bullId);
    return { success: true };
  }

  @Get()
  async list(@CurrentUser() user: { id: string }) {
    return this.listFavorites.execute(user.id);
  }
}
