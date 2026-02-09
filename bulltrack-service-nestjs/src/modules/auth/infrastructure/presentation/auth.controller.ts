import { Body, Controller, Post } from '@nestjs/common';
import { LoginDto } from '../../application/dto/login.dto';
import { LoginUseCase } from '../../application/login.usecase';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('auth')
@ApiBearerAuth('access-token')
@Controller('auth')
export class AuthController {
  constructor(private readonly login: LoginUseCase) {}

  @Post('login')
  @ApiOperation({ summary: 'User authtentication' })
  @ApiResponse({ status: 200, description: 'authentication is success' })
  async loginUser(@Body() dto: LoginDto) {
    return this.login.execute(dto.email, dto.password);
  }
}
