import { Injectable } from '@nestjs/common';
import { db } from '../common/prisma/db.js';

type TCreateUser = {
     email: string;
     fullName: string;
     password?: string;
     googleId?: string;
     avatar?: string;
};

@Injectable()
export class UserRepository {
     async getUserByEmail(email: string) {
          return await db.orm.public.Users.whereUnique({ email: email }).first();
     }

     async createUser(input: TCreateUser) {
          return await db.orm.public.Users.create({
               email: input.email,
               fullName: input.fullName,
               password: input.password,
               avatar: input.avatar,
               googleId: input.googleId,
          });
     }

     async getUserById(userId: number) {
          return await db.orm.public.Users.whereUnique({ id: userId }).first();
     }
}
