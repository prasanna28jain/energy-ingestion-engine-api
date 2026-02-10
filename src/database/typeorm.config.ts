import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || 'fleet_user',
  password: process.env.DB_PASSWORD || 'fleet_pass',
  database: process.env.DB_NAME || 'fleet',
  autoLoadEntities: true,
  synchronize: true,
};
