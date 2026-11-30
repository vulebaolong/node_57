import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { PORT } from './common/constant/app.constant.js';
import { ValidationPipe } from '@nestjs/common';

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

     await app.listen(PORT);
}
await bootstrap();
