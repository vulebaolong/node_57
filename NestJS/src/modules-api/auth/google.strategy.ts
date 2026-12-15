import { Injectable, UnauthorizedException } from '@nestjs/common';
import { Strategy } from 'passport-google-oauth20';
import { PassportStrategy } from '@nestjs/passport';
import { GOOGLE_CALLBACK_URL, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } from '../../common/constant/app.constant.js';
import { UserRepository } from '../../repositories/user.repository.js';

// https://docs.nestjs.com/recipes/passport#implementing-passport-local
@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google-login') {
     constructor(private readonly userRepository: UserRepository) {
          super({
               clientID: GOOGLE_CLIENT_ID as string,
               clientSecret: GOOGLE_CLIENT_SECRET as string,
               callbackURL: GOOGLE_CALLBACK_URL,
               scope: ['profile', 'email'],
          });
     }

     async validate(accessToken: any, refreshToken: any, profile: any) {
          const fullName = profile._json.name;
          const googleId = profile._json.sub;
          const avatar = profile._json.picture;
          const email = profile._json.email;
          const email_verified = profile._json.email_verified;

          if (!email_verified) throw new UnauthorizedException('email not verify');

          let userExits = await this.userRepository.getUserByEmail(email);

          if (!userExits) {
               userExits = await this.userRepository.createUser({
                    email: email,
                    fullName: fullName,
                    googleId: googleId,
                    avatar: avatar,
               });
          }

          return userExits
     }
}
