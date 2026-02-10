import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IngestionController } from './ingestion.controller';
import { IngestionService } from './ingestion.service';
import {
  MeterLiveStatus,
  MeterTelemetry,
  VehicleLiveStatus,
  VehicleTelemetry,
  VehicleMeterMap,
} from '../database/entities';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      MeterTelemetry,
      VehicleTelemetry,
      MeterLiveStatus,
      VehicleLiveStatus,
      VehicleMeterMap,
    ]),
  ],
  controllers: [IngestionController],
  providers: [IngestionService],
})
export class IngestionModule {}
