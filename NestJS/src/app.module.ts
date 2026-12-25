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
import { UserModule } from './modules-api/user/user.module.js';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'node:path';
import { SocketModule } from './modules-system/socket/socket.module.js';
import { ChatGroupModule } from './modules-api/chat-group/chat-group.module.js';

@Module({
     imports: [
          ServeStaticModule.forRoot({
               /**
            // https://docs.nestjs.com/recipes/serve-static
            rootPath: folder của source
              - process.cwd(): NesstJS
              - + "/images"
            serveRoot: quy định cho trình duyệt
             */
               rootPath: join(process.cwd(), 'images'),
               serveRoot: '/images',
          }),

          RepositoryModule,
          DemoModule,
          ArticleModule,
          AuthModule,
          TokenModule,
          UserModule,
          SocketModule,
          ChatGroupModule,
     ],
     controllers: [AppController],
     providers: [AppService, ResponseSucccessInterceptor, LogApiInterceptor, AuthGuard, HttpExceptionFilter],
})
export class AppModule {}
