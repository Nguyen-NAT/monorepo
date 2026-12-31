import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common/pipes/index.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
  routeConflictPolicy: { duplicate: 'error', shadow: 'warn' },
  });


  // nếu áp dụng ở global level thì sẽ áp dụng cho tất cả các route, không cần phải khai báo ở từng controller nữa
  // bù lại ko áp dụng được groups hoặc cần custom validation pipe thì phải khai báo ở từng controller
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, 
    forbidNonWhitelisted: true,
    validateCustomDecorators: true, 
    transform: true, 
    transformOptions: { enableImplicitConversion: true }, 
    
  }));
  // console.log('current db port', process.env.dbPort ?? 3307);
  await app.listen(process.env.PORT ?? 3001);
}
await bootstrap();
