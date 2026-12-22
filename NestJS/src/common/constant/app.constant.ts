import 'dotenv/config';

export const PORT = Number(process.env.PORT) || 8000;

export const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
export const ACCESS_TOKEN_EXPIRES = process.env.ACCESS_TOKEN_EXPIRES;

export const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET;
export const REFRESH_TOKEN_EXPIRES = process.env.REFRESH_TOKEN_EXPIRES;

export const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
export const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
export const GOOGLE_CALLBACK_URL = process.env.GOOGLE_CALLBACK_URL;

export const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY;
export const CLOUDINARY_SECRET = process.env.CLOUDINARY_SECRET;

export const ORIGIN = { origin: ['http://localhost:3000', 'https://google.com'], credentials: true }

console.log({
     PORT,
     ACCESS_TOKEN_SECRET,
     ACCESS_TOKEN_EXPIRES,
     REFRESH_TOKEN_SECRET,
     REFRESH_TOKEN_EXPIRES,
     GOOGLE_CLIENT_ID,
     GOOGLE_CLIENT_SECRET,
     GOOGLE_CALLBACK_URL,
     CLOUDINARY_API_KEY,
     CLOUDINARY_SECRET,
});
