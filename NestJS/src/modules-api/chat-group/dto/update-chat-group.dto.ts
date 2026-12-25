import { PartialType } from '@nestjs/swagger';
import { CreateChatGroupDto } from './create-chat-group.dto.js';

export class UpdateChatGroupDto extends PartialType(CreateChatGroupDto) {}
