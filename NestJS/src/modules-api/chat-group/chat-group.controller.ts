import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ChatGroupService } from './chat-group.service.js';
import { CreateChatGroupDto } from './dto/create-chat-group.dto.js';
import { UpdateChatGroupDto } from './dto/update-chat-group.dto.js';
import { FindAllChatGroupDto } from './dto/find-all-chat-group.dto.js';
import { User } from '../../common/decorator/user.decorator.js';
import type { AuthUser } from '../../common/decorator/user.decorator.js';

@Controller('chat-group')
export class ChatGroupController {
     constructor(private readonly chatGroupService: ChatGroupService) {}

     @Post()
     create(@Body() createChatGroupDto: CreateChatGroupDto) {
          return this.chatGroupService.create(createChatGroupDto);
     }

     @Get()
     findAll(@Query() findAllChatGroupDto: FindAllChatGroupDto, @User() user: AuthUser) {
          return this.chatGroupService.findAll(findAllChatGroupDto, user);
     }

     @Get(':id')
     findOne(@Param('id') id: string) {
          return this.chatGroupService.findOne(+id);
     }

     @Patch(':id')
     update(@Param('id') id: string, @Body() updateChatGroupDto: UpdateChatGroupDto) {
          return this.chatGroupService.update(+id, updateChatGroupDto);
     }

     @Delete(':id')
     remove(@Param('id') id: string) {
          return this.chatGroupService.remove(+id);
     }
}
