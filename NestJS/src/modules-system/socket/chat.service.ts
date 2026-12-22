import { WebSocketGateway, OnGatewayConnection, SubscribeMessage, MessageBody, ConnectedSocket } from '@nestjs/websockets';
import { Socket } from 'socket.io';
import { Public } from '../../common/decorator/public.decorator.js';
import { ORIGIN } from '../../common/constant/app.constant.js';
import { TokenService } from '../token/token.service.js';
import { JwtPayload } from 'jsonwebtoken';
import { UserRepository } from '../../repositories/user.repository.js';
import { ChatGroupRepository } from '../../repositories/chat-group.repository.js';
import { ChatGroupMemberRepository } from '../../repositories/chat-group-member.repository.js';

/**
npm install @nestjs/websockets
npm install socket.io
npm install @nestjs/platform-socket.io
 */

@Public()
@WebSocketGateway(ORIGIN)
export class ChatService implements OnGatewayConnection {
     constructor(
          private readonly tokenService: TokenService,
          private readonly userRepository: UserRepository,
          private readonly chatGroupRepository: ChatGroupRepository,
          private readonly chatGroupMemberRepository: ChatGroupMemberRepository,
     ) {}

     handleConnection(client: Socket) {
          console.log('socket-id', client.id);
     }

     //  CREATE ROOM
     @SubscribeMessage('CREATE_ROOM')
     async createRoom(@MessageBody() data: any, @ConnectedSocket() client: Socket) {
          console.log({ data });
          const { targetUserIds, accessToken } = data;

          const decode = this.tokenService.verifyAccessToken(accessToken) as JwtPayload;
          if (!decode.sub) throw new Error('Token không hợp lệ');

          const user = await this.userRepository.getUserById(Number(decode.sub));
          if (!user) throw new Error('User không hợp lệ');

          //   unique các phần tử bên trong
          const targetUserIdsSet = new Set([...targetUserIds, user.id]);
          const targetUserIdsUnique = Array.from(targetUserIdsSet);
          if (targetUserIdsUnique.length < 2) throw new Error('Chat không hợp lệ');

          if (targetUserIdsUnique.length === 2) {
               // chat 1 - 1

               // kiểm tra xem chatGroup 1 - 1 đó đã tồn tại hay chưa
               let chatGroup = await this.chatGroupRepository.getOneToOne({ userIdA: targetUserIdsUnique[0], userIdB: targetUserIdsUnique[1] });

               //  nếu chatGroup chưa có thì tạo mới
               if (!chatGroup) {
                    // Atomic: cùng hoàn thành, hoặc cùng thất bại
                    chatGroup = await this.chatGroupRepository.create({ ownerId: user.id });
                    for (let index = 0; index < targetUserIdsUnique.length; index++) {
                         const element = targetUserIdsUnique[index];
                         await this.chatGroupMemberRepository.create({ chatGroupId: chatGroup.id, userId: element });
                    }
               }

               await client.join(`chat:${chatGroup.id}`);

               console.log({ chatGroup });

               return {
                    status: 'success',
                    message: 'Tạo phòng thành công',
                    data: {
                         chatGroupId: chatGroup.id,
                    },
               };
          } else if (targetUserIdsUnique.length > 2) {
               // chat nhóm
          } else {
               throw new Error('Chat không hợp lệ');
          }
     }
}
