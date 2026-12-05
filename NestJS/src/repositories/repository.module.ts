import { Global, Module } from '@nestjs/common';
import { ArticleRepository } from './article.repository.js';
import { UserRepository } from './user.repository.js';

@Global()
@Module({
     providers: [ArticleRepository, UserRepository],
     exports: [ArticleRepository, UserRepository],
})
export class RepositoryModule {}
