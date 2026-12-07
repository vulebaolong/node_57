import { ArgumentsHost, Catch, ForbiddenException, HttpException, UnauthorizedException } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import jwt from 'jsonwebtoken';

@Catch()
export class HttpExceptionFilter extends BaseExceptionFilter {
     catch(exception: HttpException, host: ArgumentsHost) {
          // 403: FE gọi api: refresh-token
          if (exception instanceof jwt.TokenExpiredError) exception = new ForbiddenException('Token hết hạn');

          // 401: FE logout
          if (exception instanceof jwt.JsonWebTokenError) exception = new UnauthorizedException('Token không hợp lệ');

          super.catch(exception, host);
     }
}
