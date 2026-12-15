import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { PORT } from './common/constant/app.constant.js';
import { ValidationPipe } from '@nestjs/common';
import { ResponseSucccessInterceptor } from './common/interceptor/response-success.interceptor.js';
import { LogApiInterceptor } from './common/interceptor/log-api.interceptor.js';
import { AuthGuard } from './common/guard/auth.guard.js';
import cookieParser from 'cookie-parser';
import { HttpExceptionFilter } from './common/filter/http-exception.filter.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
     const app = await NestFactory.create(AppModule);

     app.enableCors({ origin: ['http://localhost:3000', 'https://google.com'], credentials: true });

     app.use(cookieParser());

     app.setGlobalPrefix('api');

     app.useGlobalPipes(
          new ValidationPipe({
               transform: true,
               transformOptions: {
                    enableImplicitConversion: true,
               },
          }),
     );
     app.useGlobalInterceptors(app.get(ResponseSucccessInterceptor));
     app.useGlobalInterceptors(app.get(LogApiInterceptor));
     app.useGlobalGuards(app.get(AuthGuard));
     app.useGlobalFilters(app.get(HttpExceptionFilter));

     const config = new DocumentBuilder().setTitle('NestJS').setDescription('NestJS description').setVersion('1.0').build();
     const documentFactory = () => SwaggerModule.createDocument(app, config);
     SwaggerModule.setup('docs', app, documentFactory);

     await app.listen(PORT);
}
await bootstrap();
