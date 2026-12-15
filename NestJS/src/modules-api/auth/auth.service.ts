import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto.js';
import { UserRepository } from '../../repositories/user.repository.js';
import bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto.js';
import { TokenService } from '../../modules-system/token/token.service.js';
import { AuthUser } from '../../common/decorator/user.decorator.js';
import { TTokens } from './auth.controller.js';
import { JwtPayload } from 'jsonwebtoken';

@Injectable()
export class AuthService {
     constructor(
          private readonly userRepository: UserRepository,
          private readonly tokenService: TokenService,
     ) {}

     async register(registerDto: RegisterDto) {
          const { email, fullName, password } = registerDto;

          // kiểm tra xem email này đã được đăng ký chưa
          const userExists = await this.userRepository.getUserByEmail(email);
          if (userExists) throw new BadRequestException(`Email ${email} đã tồn tại, vui lòng đăng nhập`);

          // hash: băm và không thể khôi phục
          // encode: mã hoá, chuyển từ dữ liệu sang kiểu khác
          // decode: giải mã
          const hashPassword = bcrypt.hashSync(password, 10);

          // tạo user
          const userNew = await this.userRepository.createUser({ fullName, email, password: hashPassword });

          return userNew;
     }

     async login(loginDto: LoginDto) {
          const { email, password } = loginDto;

          // kiểm tra xem email này đã được đăng ký chưa
          const userExists = await this.userRepository.getUserByEmail(email);
          if (!userExists) throw new BadRequestException(`Email ${email} chưa tồn tại, vui lòng đăng ký`);

          if (userExists.password === null) {
               throw new BadRequestException('Vui lòng đang nhập google để cập nhật mật khẩu');
          }

          // kiểm tra pass
          const isPassword = bcrypt.compareSync(password, userExists.password);
          if (!isPassword) throw new BadRequestException('Mật khẩu không chính xác');

          // tạo token
          // encode / decode: giải ngược
          const accessToken = this.tokenService.createAccessToken(userExists.id);
          const refreshToken = this.tokenService.createRefreshToken(userExists.id);

          return { accessToken, refreshToken };
     }

     getInfo(user: AuthUser) {
          delete user.password;
          return user;
     }

     async refreshToken({ accessToken, refreshToken }: TTokens) {
          const decodeAccess = this.tokenService.verifyAccessToken(accessToken, { ignoreExpiration: true }) as JwtPayload;
          const decodeRefresh = this.tokenService.verifyRefreshToken(refreshToken) as JwtPayload;

          if (decodeAccess.sub != decodeRefresh.sub) throw new UnauthorizedException('access & refresh invalid');

          const userExits = await this.userRepository.getUserById(Number(decodeAccess.sub));
          if (!userExits) throw new UnauthorizedException('User invalid');

          /**
         Trường hợp 1: chỉ trả accessToken
            - login lại sẽ phụ thuộc vào thời gian hết hạn của refreshToken
         Trường hợp 2 rotate: trả cả cặp accessToken + refreshToken
            - login lại sẽ phụ thuộc vào thời gian ngừng sử dụng
         */

          const accessTokenNew = this.tokenService.createAccessToken(userExits.id);
          const refreshTokenNew = this.tokenService.createRefreshToken(userExits.id);

          return { accessToken: accessTokenNew, refreshToken: refreshTokenNew };
     }

     googleRedirect(user: AuthUser) {
          const accessToken = this.tokenService.createAccessToken(user.id);
          const refreshToken = this.tokenService.createRefreshToken(user.id);

          return { accessToken, refreshToken };
     }
}
