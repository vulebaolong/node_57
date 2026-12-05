import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { PORT } from './common/constant/app.constant.js';
import { ValidationPipe } from '@nestjs/common';
import { ResponseSucccessInterceptor } from './common/interceptor/response-success.interceptor.js';
import { LogApiInterceptor } from './common/interceptor/log-api.interceptor.js';

async function bootstrap() {
     const app = await NestFactory.create(AppModule);

     app.setGlobalPrefix('api');

     app.useGlobalPipes(
          new ValidationPipe({
               transform: true,
               transformOptions: {
                    enableImplicitConversion: true,
               },
          }),
     );
     app.useGlobalInterceptors(app.get(ResponseSucccessInterceptor))
     app.useGlobalInterceptors(app.get(LogApiInterceptor))

     await app.listen(PORT);
}
await bootstrap();
