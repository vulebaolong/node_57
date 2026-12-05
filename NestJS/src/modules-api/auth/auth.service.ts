import { BadRequestException, Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto.js';
import { UserRepository } from '../../repositories/user.repository.js';
import bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto.js';
import { TokenService } from '../../modules-system/token/token.service.js';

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
}
