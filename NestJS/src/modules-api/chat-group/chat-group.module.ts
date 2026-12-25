import { Module } from '@nestjs/common';
import { ChatGroupService } from './chat-group.service.js';
import { ChatGroupController } from './chat-group.controller.js';

@Module({
  controllers: [ChatGroupController],
  providers: [ChatGroupService],
})
export class ChatGroupModule {}
