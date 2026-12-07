import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ACCESS_TOKEN_EXPIRES, ACCESS_TOKEN_SECRET, REFRESH_TOKEN_EXPIRES, REFRESH_TOKEN_SECRET } from '../../common/constant/app.constant.js';
import jwt, { VerifyOptions } from 'jsonwebtoken';

@Injectable()
export class TokenService {
     createAccessToken(userId: number) {
          if (!userId) throw new BadRequestException('Không có userID');
          return jwt.sign({ sub: userId }, ACCESS_TOKEN_SECRET as any, { expiresIn: ACCESS_TOKEN_EXPIRES } as any);
     }

     createRefreshToken(userId: number) {
          if (!userId) throw new BadRequestException('Không có userID');
          return jwt.sign({ sub: userId }, REFRESH_TOKEN_SECRET as any, { expiresIn: REFRESH_TOKEN_EXPIRES } as any);
     }

     verifyAccessToken(accessToken: string, option?: VerifyOptions) {
          if (!accessToken) throw new BadRequestException('Không có accessToken');
          return jwt.verify(accessToken, ACCESS_TOKEN_SECRET as any, option);
     }

     verifyRefreshToken(refreshToken: string, option?: VerifyOptions) {
          try {
               if (!refreshToken) throw new BadRequestException('Không có refreshToken');
               return jwt.verify(refreshToken, REFRESH_TOKEN_SECRET as any, option);
          } catch (error) {
               if (error instanceof jwt.JsonWebTokenError) throw new UnauthorizedException('Vui lòng đăng nhập lại');
          }
     }
}
