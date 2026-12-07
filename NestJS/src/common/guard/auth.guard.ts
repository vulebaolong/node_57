import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtPayload } from 'jsonwebtoken';
import { TokenService } from '../../modules-system/token/token.service.js';
import { UserRepository } from '../../repositories/user.repository.js';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorator/public.decorator.js';

@Injectable()
export class AuthGuard implements CanActivate {
     constructor(
          private readonly tokenService: TokenService,
          private readonly userRepository: UserRepository,
          private readonly reflector: Reflector,
     ) {}

     async canActivate(context: ExecutionContext) {
          console.log('middleware protect ...');

          const isPublic = this.reflector.getAllAndOverride(IS_PUBLIC_KEY, [context.getHandler(), context.getClass()]);
          if (isPublic) return true

          const request = context.switchToHttp().getRequest();

          const { accessToken } = request.cookies || {};
          console.log(request.cookies);
          if (!accessToken) throw new UnauthorizedException('Token invalid.');

          const decode = this.tokenService.verifyAccessToken(accessToken) as JwtPayload;
          // nếu không có sub (userId)
          if (!decode.sub) throw new UnauthorizedException('Token invalid..');

          const user = await this.userRepository.getUserById(Number(decode.sub));
          if (!user) throw new UnauthorizedException('User invalid...');

          request.user = user;

          return true;
     }
}
