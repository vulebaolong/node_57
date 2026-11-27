import ms from "ms";
import { REFRESH_TOKEN_EXPIRES } from "../common/constant/app.constant.js";
import { BadRequestException } from "../common/helpers/exception.helper.js";
import { reposponseSuccess } from "../common/helpers/response.helper.js";
import authService from "../services/auth.service.js";

const _setAuthCookies = (res, { accessToken, refreshToken }) => {
    res.cookie("accessToken", accessToken, { httpOnly: true, path: "/" });
    res.cookie("refreshToken", refreshToken, { httpOnly: true, maxAge: ms(REFRESH_TOKEN_EXPIRES), path: "/api/auth/refresh-token" });
};

const authController = {
    register: async (req, res, next) => {
        const { fullName, email, password } = req.body;
        const result = await authService.register({ fullName, email, password });

        delete result.password;

        const resData = reposponseSuccess(result, "Đăng ký thành công");
        res.status(resData.statusCode).json(resData);
    },
    login: async (req, res, next) => {
        const { email, password } = req.body;
        const { accessToken, refreshToken } = await authService.login({ email, password });

        console.log("this", this);

        _setAuthCookies(res, { accessToken, refreshToken });

        const resData = reposponseSuccess(true, "Đăng nhập thành công");
        res.status(resData.statusCode).json(resData);
    },
    getInfo: (req, res, next) => {
        const result = authService.getInfo(req.user);

        delete result.password;

        const resData = reposponseSuccess(result, "Lấy thông tin user thành công");
        res.status(resData.statusCode).json(resData);
    },
    refreshToken: async (req, res, next) => {
        const { accessToken, refreshToken } = req.cookies;

        if (!accessToken) throw new BadRequestException("Không có accessToken");
        if (!refreshToken) throw new BadRequestException("Không có refreshToken");

        const result = await authService.refreshToken({ accessToken, refreshToken });

        _setAuthCookies(res, { accessToken: result.accessToken, refreshToken: result.refreshToken });

        const resData = reposponseSuccess(true, "Làm mới accessToken thành công");
        res.status(resData.statusCode).json(resData);
    },
};

export default authController;
