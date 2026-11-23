import { responseError } from "./response.helper.js";
import jwt from "jsonwebtoken";
import { statusCodes } from "./status-code.helper.js";

export const appError = (err, req, res, next) => {
    console.log("middleware đặc biệt", err);

    // 401: FE logout
    if (err instanceof jwt.JsonWebTokenError) err.statusCode = statusCodes.UNAUTHORIZED;

    // 403: FE gọi api: refresh-token
    if (err instanceof jwt.TokenExpiredError) err.statusCode = statusCodes.FORBIDDEN;

    const resErr = responseError(err?.message, err?.statusCode, err.stack);
    res.status(resErr.statusCode).json(resErr);
};
