export const logApiMid = (req, res, next) => {
    const method = req.method;
    const ip = req.ip;
    const url = req.originalUrl;

    const mess = `${new Date().toLocaleString()} \t ${method} \t ${url} \t ${ip}`

    console.log(mess);

    next()
};
