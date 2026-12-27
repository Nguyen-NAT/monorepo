import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PropertyModule } from './property/property.module.js';

import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TypeOrmModule } from '@nestjs/typeorm';

const __dirname = dirname(fileURLToPath(import.meta.url));

@Module({
  imports: [PropertyModule, TypeOrmModule.forRoot({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'Tung@nh071106',
    database: 'nestjstestdb',
    entities: [join(__dirname, '**', '*.entity{.ts,.js}')],
    synchronize: true,
    // autoLoadEntities: true,
  })],
  controllers: [AppController], 
  providers: [AppService],
}) 
export class AppModule {}  
