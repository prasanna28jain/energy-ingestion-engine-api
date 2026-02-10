import 'reflect-metadata';
import { DataSource } from 'typeorm';

import { VehicleMeterMap } from '../src/database/entities/vehicle-meter-map.entity';
import { VehicleTelemetry } from '../src/database/entities/vehicle-telemetry.entity';
import { MeterTelemetry } from '../src/database/entities/meter-telemetry.entity';

const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'fleet_user',
  password: 'fleet_pass',
  database: 'fleet',

  // 🔥 IMPORTANT: Explicitly register entities
  entities: [VehicleMeterMap, VehicleTelemetry, MeterTelemetry],

  synchronize: false, // DB already exists
});

async function seed() {
  await AppDataSource.initialize();
  console.log('🌱 Seeding database...');

  const vehicleMeterRepo = AppDataSource.getRepository(VehicleMeterMap);
  const vehicleTelemetryRepo = AppDataSource.getRepository(VehicleTelemetry);
  const meterTelemetryRepo = AppDataSource.getRepository(MeterTelemetry);

  // 1️⃣ Mapping
  await vehicleMeterRepo.save({
    vehicleId: 'V1001',
    meterId: 'M9001',
  });

  // 2️⃣ Telemetry (24h, 1-min intervals)
  const now = Date.now();
  const minutes = 24 * 60;

  for (let i = 0; i < minutes; i++) {
    const timestamp = new Date(now - i * 60 * 1000);

    await vehicleTelemetryRepo.insert({
      vehicleId: 'V1001',
      soc: Math.max(20, 80 - i * 0.02),
      kwhDeliveredDc: 0.09,
      batteryTemp: 34 + Math.random(),
      timestamp,
    });

    await meterTelemetryRepo.insert({
      meterId: 'M9001',
      kwhConsumedAc: 0.1,
      voltage: 230,
      timestamp,
    });
  }

  console.log('✅ Seed data inserted successfully');
  await AppDataSource.destroy();
}

seed().catch((err) => {
  console.error('❌ Seeding failed', err);
  process.exit(1);
});
