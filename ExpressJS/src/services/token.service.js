import { ACCESS_TOKEN_EXPIRES, ACCESS_TOKEN_SECRET, REFRESH_TOKEN_EXPIRES, REFRESH_TOKEN_SECRET } from "../common/constant/app.constant.js";
import { BadRequestException, UnAuthorizedException } from "../common/helpers/exception.helper.js";
import jwt from "jsonwebtoken";

const tokenService = {
    createAccessToken: (userId) => {
        if (!userId) throw new BadRequestException("Không có userID");
        return jwt.sign({ sub: userId }, ACCESS_TOKEN_SECRET, { expiresIn: ACCESS_TOKEN_EXPIRES });
    },
    createRefreshToken: (userId) => {
        if (!userId) throw new BadRequestException("Không có userID");
        return jwt.sign({ sub: userId }, REFRESH_TOKEN_SECRET, { expiresIn: REFRESH_TOKEN_EXPIRES });
    },
    verifyAccessToken: (accessToken, option) => {
        if (!accessToken) throw new BadRequestException("Không có accessToken");
        return jwt.verify(accessToken, ACCESS_TOKEN_SECRET, option);
    },
    verifyRefreshToken: (refreshToken, option) => {
        try {
            if (!refreshToken) throw new BadRequestException("Không có refreshToken");
            return jwt.verify(refreshToken, REFRESH_TOKEN_SECRET, option);
        } catch (error) {
            if (error instanceof jwt.JsonWebTokenError) throw new UnAuthorizedException("Vui lòng đăng nhập lại")
        }
    },
};

export default tokenService;
