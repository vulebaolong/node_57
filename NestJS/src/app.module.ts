import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DemoModule } from './modules-api/demo/demo.module.js';
import { ArticleModule } from './modules-api/article/article.module.js';
import { RepositoryModule } from './repositories/repository.module.js';
import { AuthModule } from './modules-api/auth/auth.module.js';
import { ResponseSucccessInterceptor } from './common/interceptor/response-success.interceptor.js';
import { LogApiInterceptor } from './common/interceptor/log-api.interceptor.js';
import { TokenModule } from './modules-system/token/token.module.js';
import { AuthGuard } from './common/guard/auth.guard.js';
import { HttpExceptionFilter } from './common/filter/http-exception.filter.js';

@Module({
  imports: [RepositoryModule, DemoModule, ArticleModule, AuthModule, TokenModule],
  controllers: [AppController],
  providers: [AppService, ResponseSucccessInterceptor, LogApiInterceptor, AuthGuard, HttpExceptionFilter],
})
export class AppModule {}
