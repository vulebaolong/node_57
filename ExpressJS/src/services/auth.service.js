import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { ACCESS_TOKEN_SECRET } from "../common/constant/app.constant.js";
import { BadRequestException, UnAuthorizedException } from "../common/helpers/exception.helper.js";
import userRepository from "../repository/user.repository.js";
import tokenService from "./token.service.js";

const authService = {
    register: async ({ fullName, email, password }) => {
        // kiểm tra xem email này đã được đăng ký chưa
        const userExists = await userRepository.getUserByEmail(email);
        if (userExists) throw new BadRequestException(`Email ${email} đã tồn tại, vui lòng đăng nhập`);

        // hash: băm và không thể khôi phục
        // encode: mã hoá, chuyển từ dữ liệu sang kiểu khác
        // decode: giải mã
        const hashPassword = bcrypt.hashSync(password, 10);

        // tạo user
        const userNew = await userRepository.createUser({ fullName, email, password: hashPassword });

        return userNew;
    },
    login: async ({ email, password }) => {
        // kiểm tra xem email này đã được đăng ký chưa
        const userExists = await userRepository.getUserByEmail(email);
        if (!userExists) throw new BadRequestException(`Email ${email} chưa tồn tại, vui lòng đăng ký`);

        // kiểm tra pass
        const isPassword = bcrypt.compareSync(password, userExists.password);
        if (!isPassword) throw new BadRequestException("Mật khẩu không chính xác");

        // tạo token
        // encode / decode: giải ngược
        const accessToken = tokenService.createAccessToken(userExists.id);
        const refreshToken = tokenService.createRefreshToken(userExists.id);

        return { accessToken, refreshToken };
    },
    getInfo: (user) => {
        return user;
    },
    // chỉ phục vụ cho trường hợp accesToken hết hạn
    refreshToken: async ({ accessToken, refreshToken }) => {
        const decodeAccess = tokenService.verifyAccessToken(accessToken, { ignoreExpiration: true });
        const decodeRefresh = tokenService.verifyRefreshToken(refreshToken);

        if (decodeAccess.sub != decodeRefresh.sub) throw new UnAuthorizedException("access & refresh invalid");

        const userExits = await userRepository.getUserById(decodeAccess.sub);
        if (!userExits) throw new UnAuthorizedException("User invalid");

        /**
         Trường hợp 1: chỉ trả accessToken
            - login lại sẽ phụ thuộc vào thời gian hết hạn của refreshToken
         Trường hợp 2 rotate: trả cả cặp accessToken + refreshToken
            - login lại sẽ phụ thuộc vào thời gian ngừng sử dụng
         */

        const accessTokenNew = tokenService.createAccessToken(userExits.id);
        const refreshTokenNew = tokenService.createRefreshToken(userExits.id);

        return { accessToken: accessTokenNew, refreshToken: refreshTokenNew };
    },
};

export default authService;
