import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../../auth/infrastructure/jwt-auth.guard';
import { ListBullsUseCase } from '../../application/list-bulls.usecase';
import { ListBullsDto } from '../../application/dto/list-bulls.dto';
import { CurrentUser } from 'src/modules/auth/infrastructure/current-user.decorator';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('bulls')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token') 
@Controller('bulls')
export class BullsController {
  constructor(private readonly listBullsUseCase: ListBullsUseCase) {}

  @Get()
  @ApiOperation({ summary: 'List bulls with filters' })
  @ApiResponse({ status: 200, description: 'list of bulls' })
  async listBulls(
    @CurrentUser() user: { id: string },
    @Query() query: ListBullsDto,
  ) {
    const result = await this.listBullsUseCase.execute(query, user.id);
    return result;
  }
  
}
