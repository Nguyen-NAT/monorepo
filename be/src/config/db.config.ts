import { readFileSync } from 'node:fs';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));


export function createDbConfig(): TypeOrmModuleOptions {
  return {
    type: 'mysql', 
    host: 'localhost', 
    port: parseInt((process.env.dbPort?.toString()) || '3306'),
    username: process.env.dbUsername,
    password: process.env.dbPassword, 
    database: process.env.database,

    // SSL configuration for MySQL connection
    // which show error sha256_password plugin requires SSL connection
    // ssl: {
    //   ca: readFileSync(requiredEnv('MYSQL_SSL_CA_PATH')),
    //   rejectUnauthorized: true, 
    // },
    // nothing wrong with this but it was a ; in the env file
    entities: [join(__dirname, '..', '**', '*.entity{.ts,.js}')],
    synchronize: true, 
  };
}
 