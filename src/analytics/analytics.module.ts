import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import {
  VehicleTelemetry,
  MeterTelemetry,
  VehicleMeterMap,
} from '../database/entities';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      VehicleTelemetry,
      MeterTelemetry,
      VehicleMeterMap,
    ]),
  ],
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
})
export class AnalyticsModule {}
