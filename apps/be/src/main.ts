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
    // always: true, // áp dụng validation cho tất cả các property, kể cả những property ko có groups
    
    transform: true, // chuyển đổi kiểu dữ liệu từ string sang các kiểu dữ liệu dựa trên các decorator của class-validator
    
    transformOptions: { enableImplicitConversion: true }, 
    // cho phép chuyển đổi kiểu dữ liệu từ string sang các 
    // kiểu dữ liệu dựa trên các decorator của class-validator 
    // mà không cần phải khai báo @Type(() => Number) ở từng property

    // strictGroups: true, // chỉ áp dụng validation cho các property có groups được khai báo
  }));

  await app.listen(process.env.PORT ?? 3001);
}
await bootstrap();
