import { Body, Controller, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import type { Request, Response } from 'express';
import ms from 'ms';
import { REFRESH_TOKEN_EXPIRES } from '../../common/constant/app.constant.js';
import { Public } from '../../common/decorator/public.decorator.js';
import { User } from '../../common/decorator/user.decorator.js';
import type { AuthUser } from '../../common/decorator/user.decorator.js';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';

export type TTokens = { accessToken: string; refreshToken: string };

@Controller('auth')
@ApiTags('Auths')
export class AuthController {
     constructor(private readonly authService: AuthService) {}

     @Public()
     @Post('register')
     register(@Body() registerDto: RegisterDto) {
          return this.authService.register(registerDto);
     }

     @Public() // isPublic: true
     @Post('login')
     async login(@Body() loginDto: LoginDto, @Res({ passthrough: true }) res: Response) {
          const tokens = await this.authService.login(loginDto);
          this._setAuthCookies(res, tokens);
          return true;
     }

     @Get('get-info')
     getInfo(@User() user: AuthUser) {
          return this.authService.getInfo(user);
     }

     @Public()
     @Post('refresh-token')
     async refreshToken(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
          const { accessToken, refreshToken } = req.cookies;
          const tokens = await this.authService.refreshToken({ accessToken, refreshToken });
          this._setAuthCookies(res, tokens);
          return true;
     }

     @Public()
     @Get('google')
     @UseGuards(AuthGuard('google-login'))
     google() {}

     @Public()
     @Get('google/redirect')
     @UseGuards(AuthGuard('google-login'))
     googleRedirect(@User() user: AuthUser,  @Res({ passthrough: false }) res: Response) {
          const tokens = this.authService.googleRedirect(user);
          this._setAuthCookies(res, tokens);
          res.redirect("http://localhost:3000")
     }

     _setAuthCookies(res: Response, { accessToken, refreshToken }: TTokens) {
          res.cookie('accessToken', accessToken, { httpOnly: true, path: '/' });
          res.cookie('refreshToken', refreshToken, { httpOnly: true, maxAge: ms(REFRESH_TOKEN_EXPIRES as any) as any, path: '/api/auth/refresh-token' });
     }
}
