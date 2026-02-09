import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    description: 'Email',
  })
  @IsEmail({}, { message: 'Email format is invalid' })
  email!: string;

  @ApiProperty({
    description: 'password',
  })
  @IsString()
  @MinLength(6)
  password!: string;
}
