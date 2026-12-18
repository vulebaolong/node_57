import { Injectable } from '@nestjs/common';
import { db } from '../common/prisma/db.js';

type TCreateUser = {
     email: string;
     fullName: string;
     password?: string;
     googleId?: string;
     avatar?: string;
};

type TUpdateUser = {
     email?: string;
     fullName?: string;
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

     async updateUserById(userId: number, updateUser: TUpdateUser) {
          return await db.orm.public.Users.where({ id: userId }).update(updateUser);
     }

     async getList({ limit, offset, id, email }: any) {
          let query = db.orm.public.Users;

          if (id != null) {
               query = query.where({ id: id });
          }

          if (email) {
               query = query.where((row) => {
                    return row.email.ilike(`%${email}%`);
               });
          }

          const result = await query
               .limit(limit)
               .offset(offset)
               .orderBy((a) => {
                    return a.createdAt.desc();
               })
               .all();

          return result;
     }

     async count({ id, email }: any) {
          let query = db.orm.public.Users;

          if (id != null) {
               query = query.where({ id: id });
          }

          if (email) {
               query = query.where((row) => {
                    return row.email.ilike(`%${email}%`);
               });
          }

          const result = await query.aggregate((row) => {
               return {
                    total: row.count(),
               };
          });

          return result.total;
     }
}
