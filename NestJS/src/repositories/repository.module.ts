import { Global, Module } from '@nestjs/common';
import { ArticleRepository } from './article.repository.js';
import { UserRepository } from './user.repository.js';
import { ChatGroupRepository } from './chat-group.repository.js';
import { ChatGroupMemberRepository } from './chat-group-member.repository.js';

const listRepository = [
     ArticleRepository, //
     UserRepository,
     ChatGroupRepository,
     ChatGroupMemberRepository,
];

@Global()
@Module({
     providers: listRepository,
     exports: listRepository,
})
export class RepositoryModule {}
