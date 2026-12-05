import { Body, Controller, Post, Res } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import type { Response } from 'express';
import ms from 'ms';
import { REFRESH_TOKEN_EXPIRES } from '../../common/constant/app.constant.js';

type TTokens = { accessToken: string; refreshToken: string };

@Controller('auth')
export class AuthController {
     constructor(private readonly authService: AuthService) {}

     @Post('register')
     register(@Body() registerDto: RegisterDto) {
          return this.authService.register(registerDto);
     }

     @Post('login')
     async login(@Body() loginDto: LoginDto, @Res({ passthrough: true }) res: Response) {
          const tokens = await this.authService.login(loginDto);
          this._setAuthCookies(res, tokens);
          return true;
     }

     _setAuthCookies(res: Response, { accessToken, refreshToken }: TTokens) {
          res.cookie('accessToken', accessToken, { httpOnly: true, path: '/' });
          res.cookie('refreshToken', refreshToken, { httpOnly: true, maxAge: ms(REFRESH_TOKEN_EXPIRES as any) as any, path: '/api/auth/refresh-token' });
     }
}
