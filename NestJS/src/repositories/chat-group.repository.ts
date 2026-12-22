import { Injectable } from '@nestjs/common';
import { db } from '../common/prisma/db.js';

type TGetOneToOne = {
     userIdA: number;
     userIdB: number;
};

type TCreate = {
     name?: string;
     ownerId: number;
};

@Injectable()
export class ChatGroupRepository {
     async getOneToOne({ userIdA, userIdB }: TGetOneToOne) {
          let query = db.orm.public.ChatGroups;

          // trong nhóm có userIdA hay không
          query = query.where((row) => {
               return row.chatGroupMembers.some({ userId: userIdA });
          });

          // trong nhóm có userIdB hay không
          query = query.where((row) => {
               return row.chatGroupMembers.some({ userId: userIdB });
          });

          // không có người thứ 3
          query = query.where((row) => {
               return row.chatGroupMembers.every((row) => {
                    return row.userId.in([userIdA, userIdB]);
               });
          });

          return await query.first();
     }

     async create({ name, ownerId }: TCreate) {
          return await db.orm.public.ChatGroups.create({
               name: name,
               ownerId: ownerId,
          });
     }
}
