import { Injectable } from '@nestjs/common';
import { db } from '../common/prisma/db.js';

type TCreate = {
     userId: number;
     chatGroupId: number;
};

@Injectable()
export class ChatGroupMemberRepository {
     async create({ userId, chatGroupId }: TCreate) {
          return await db.orm.public.ChatGroupMembers.create({
               userId: userId,
               chatGroupId: chatGroupId,
          });
     }
}
