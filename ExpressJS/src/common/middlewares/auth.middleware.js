import userRepository from "../../repository/user.repository.js";
import tokenService from "../../services/token.service.js";
import { ACCESS_TOKEN_SECRET } from "../constant/app.constant.js";
import { UnAuthorizedException } from "../helpers/exception.helper.js";
import jwt from "jsonwebtoken";

export const protectMid = async (req, res, next) => {
    console.log("middleware protect ...");

    const { accessToken } = req.cookies;
    if (!accessToken) throw new UnAuthorizedException("Token invalid.");

    const decode = tokenService.verifyAccessToken(accessToken)
    // nếu không có sub (userId)
    if (!decode.sub) throw new UnAuthorizedException("Token invalid..");

    const user = await userRepository.getUserById(decode.sub);
    if (!user) throw new UnAuthorizedException("User invalid...");

    req.user = user;

    next();
};
