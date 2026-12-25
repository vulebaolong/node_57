import { WebSocketGateway, OnGatewayConnection, SubscribeMessage, MessageBody, ConnectedSocket, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Public } from '../../common/decorator/public.decorator.js';
import { ORIGIN } from '../../common/constant/app.constant.js';
import { TokenService } from '../token/token.service.js';
import { JwtPayload } from 'jsonwebtoken';
import { UserRepository } from '../../repositories/user.repository.js';
import { ChatGroupRepository } from '../../repositories/chat-group.repository.js';
import { ChatGroupMemberRepository } from '../../repositories/chat-group-member.repository.js';
import jwt from 'jsonwebtoken';

/**
npm install @nestjs/websockets
npm install socket.io
npm install @nestjs/platform-socket.io
 */

@Public()
@WebSocketGateway(ORIGIN)
export class ChatService implements OnGatewayConnection {
     @WebSocketServer()
     server: Server;

     constructor(
          private readonly tokenService: TokenService,
          private readonly userRepository: UserRepository,
          private readonly chatGroupRepository: ChatGroupRepository,
          private readonly chatGroupMemberRepository: ChatGroupMemberRepository,
     ) {}

     handleConnection(client: Socket) {
          console.log('socket-id', client.id);
     }

     toError(error: any) {
          let code = 'ERROR';
          // nếu token hết hạn thì trả code="TOKEN_EXPIRED" để FE gọi api refresh-token
          if (error instanceof jwt.TokenExpiredError) code = 'TOKEN_EXPIRED';
          return { status: 'error', message: error?.message, code: code };
     }

     async getUser(accessToken: string) {
          const decode = this.tokenService.verifyAccessToken(accessToken) as JwtPayload;
          if (!decode.sub) throw new Error('Token không hợp lệ');

          const user = await this.userRepository.getUserById(Number(decode.sub));
          if (!user) throw new Error('User không hợp lệ');

          return user;
     }

     //  CREATE ROOM
     @SubscribeMessage('CREATE_ROOM')
     async createRoom(@MessageBody() data: any, @ConnectedSocket() socket: Socket) {
          try {
               console.log({ data });
               const { targetUserIds, accessToken, name } = data;

               const user = await this.getUser(accessToken);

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

                    await socket.join(`chat:${chatGroup.id}`);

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

                    const chatGroup = await this.chatGroupRepository.create({
                         ownerId: user.id,
                         name: name,
                    });

                    for (let index = 0; index < targetUserIdsUnique.length; index++) {
                         const element = targetUserIdsUnique[index];
                         await this.chatGroupMemberRepository.create({ chatGroupId: chatGroup.id, userId: element });
                    }

                    await socket.join(`chat:${chatGroup.id}`);

                    return {
                         status: 'success',
                         message: 'Tạo phòng thành công',
                         data: {
                              chatGroupId: chatGroup.id,
                         },
                    };
               } else {
                    throw new Error('Chat không hợp lệ');
               }
          } catch (error: any) {
               this.toError(error);
          }
     }

     // JOIN_ROOM
     @SubscribeMessage('JOIN_ROOM')
     async joinRoom(@MessageBody() data: any, @ConnectedSocket() socket: Socket) {
          try {
               let { accessToken, chatGroupId } = data;
               chatGroupId = Number(chatGroupId);

               const user = await this.getUser(accessToken);

               // kiểm tra xem user có ở trong chatGroupId
               // gọi repository chatGroup

               await socket.join(`chat:${chatGroupId}`);

               return {
                    status: 'succes',
                    message: 'Vào phòng thành công',
                    data: {
                         chatGroupId: chatGroupId,
                    },
               };
          } catch (error) {
               this.toError(error);
          }
     }

     // SEND_MESSAGE
     @SubscribeMessage('SEND_MESSAGE')
     async sendMessage(@MessageBody() data: any, @ConnectedSocket() socket: Socket) {
          try {
               console.log(`SEND_MESSAGE`,data);

               const { message, accessToken, chatGroupId } = data;

               const user = await this.getUser(accessToken);

               // kiểm tra xem user có ở trong chatGroupId
               // gọi repository chatGroup

               const createdAt = new Date();

               // lưu tin nhắn db

               this.server.to(`chat:${chatGroupId}`).emit(`SEND_MESSAGE`, {
                    messageText: message,
                    userIdSender: user.id,
                    chatGroupId: chatGroupId,
                    createdAt: createdAt.toISOString(),
               });

               // lưu tin nhắn db


               return {
                    status: 'success',
                    message: 'gửi tin nhắn thành công',
                    data: null,
               };
          } catch (error) {
               this.toError(error);
          }
     }
}
