import { Injectable } from '@nestjs/common';
import { Strategy } from 'passport-google-oauth20';
import { PassportStrategy } from '@nestjs/passport';
import { GOOGLE_CALLBACK_URL, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } from '../../common/constant/app.constant.js';

// https://docs.nestjs.com/recipes/passport#implementing-passport-local
@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google-login') {
     constructor() {
          super({
               clientID: GOOGLE_CLIENT_ID as string,
               clientSecret: GOOGLE_CLIENT_SECRET as string,
               callbackURL: GOOGLE_CALLBACK_URL,
               scope: ['profile', 'email'],
          });
     }

     validate(accessToken: any, refreshToken: any, profile: any) {
          console.log({
               accessToken,
               refreshToken,
               profile,
          });
     }
}
