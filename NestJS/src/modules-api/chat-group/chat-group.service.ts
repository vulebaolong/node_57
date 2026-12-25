import { Injectable } from '@nestjs/common';
import { CreateChatGroupDto } from './dto/create-chat-group.dto.js';
import { UpdateChatGroupDto } from './dto/update-chat-group.dto.js';
import { FindAllChatGroupDto } from './dto/find-all-chat-group.dto.js';
import { AuthUser } from '../../common/decorator/user.decorator.js';
import { ChatGroupRepository } from '../../repositories/chat-group.repository.js';

@Injectable()
export class ChatGroupService {
     constructor(private readonly chatGroupRepository: ChatGroupRepository) {}

     create(createChatGroupDto: CreateChatGroupDto) {
          return 'This action adds a new chatGroup';
     }

     async findAll(findAllChatGroupDto: FindAllChatGroupDto, user: AuthUser) {
          const { page, pageSize, name } = findAllChatGroupDto;

          const offset = (page - 1) * pageSize;

          const data = await this.chatGroupRepository.getList({ offset: offset, limit: pageSize, userId: user.id, name });

          const totalItem = await this.chatGroupRepository.count({ userId: user.id, name });

          return {
               page: page,
               pageSize: pageSize,
               totalPage: Math.ceil(totalItem / pageSize),
               totalItem: totalItem,
               items: data,
          };
     }

     findOne(id: number) {
          return `This action returns a #${id} chatGroup`;
     }

     update(id: number, updateChatGroupDto: UpdateChatGroupDto) {
          return `This action updates a #${id} chatGroup`;
     }

     remove(id: number) {
          return `This action removes a #${id} chatGroup`;
     }
}
