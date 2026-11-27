import express from "express";
import rootRouter from "./src/routers/root.router.js";
import cors from "cors";
import { appError } from "./src/common/helpers/app_err.helper.js";
import { PORT } from "./src/common/constant/app.constant.js";
import cookieParser from "cookie-parser"
import { logApiMid } from "./src/common/middlewares/log-api.middleware.js";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(logApiMid)

app.use(cors({ origin: ["http://localhost:3000", "https://google.com"], credentials: true }));

app.use("/api", rootRouter);

app.use(appError);

app.listen(PORT, () => {
    console.log(`Example app listening on port ${PORT}`);
});

// app.use((req, res, next) => {
//     const origin = req.headers?.origin;
//     console.log({ origin });
//     if (origin === "http://localhost:3000") {
//         res.setHeader("Access-Control-Allow-Origin", origin);
//     }

//     if (req.method === "OPTIONS") {
//         if (origin !== "http://localhost:3000") {
//             return res.sendStatus(403);
//         }
//         res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
//         res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
//         res.setHeader("Access-Control-Allow-Origin", origin);
//         return res.sendStatus(204);
//     }

//     next();
// });
