import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DemoModule } from './modules-api/demo/demo.module.js';
import { ArticleModule } from './modules-api/article/article.module.js';
import { RepositoryModule } from './repositories/repository.module.js';
import { AuthModule } from './modules-api/auth/auth.module.js';

@Module({
  imports: [RepositoryModule, DemoModule, ArticleModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
