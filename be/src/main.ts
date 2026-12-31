import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common/pipes/index.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
  routeConflictPolicy: { duplicate: 'error', shadow: 'warn' },
  });
  // cors - cross origin resource sharing
  app.enableCors({
    origin: ['http://localhost:3000'],
    credentials: true, // cho phép trình duyệt gửi cookie/credentials
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],// method CORS cho phép. Thiếu method có thể khiến trình duyệt chặn request cross-origin
    allowedHeaders: ['Content-Type', 'Authorization'], // uy định header request nào được phép qua CORS preflight
    exposedHeaders: ['Authorization'], //cho phép JavaScript đọc header trong response.Nếu backend thực sự trả header đó và frontend cần đọc nó.
  })


  // đặt prefix cho tất cả các route, ví dụ: http://localhost:3001/api/...
  // exclude dùng loại từ route nào không áp dụng prefix, 
  // ví dụ: http://localhost:3001/route_name
  app.setGlobalPrefix('v1',{exclude: ['route_name']});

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
