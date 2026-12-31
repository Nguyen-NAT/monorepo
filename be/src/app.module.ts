import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PropertyModule } from './module/property/property.module.js';

import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createDbConfig } from './config/db.config.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      expandVariables: true,
      envFilePath: join(__dirname, '..', '.env'),
    }),
    PropertyModule,
    TypeOrmModule.forRootAsync({ useFactory: createDbConfig }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
