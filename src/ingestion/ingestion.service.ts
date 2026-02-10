import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  MeterTelemetry,
  MeterLiveStatus,
  VehicleTelemetry,
  VehicleLiveStatus,
} from '../database/entities';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { VehicleTelemetryDto } from './dto/vehicle-telemetry.dto';
import { MeterTelemetryDto } from './dto/meter-telemetry.dto';

@Injectable()
export class IngestionService {
  constructor(
    @InjectRepository(VehicleTelemetry)
    private readonly vehicleTelemetryRepo: Repository<VehicleTelemetry>,

    @InjectRepository(VehicleLiveStatus)
    private readonly vehicleLiveRepo: Repository<VehicleLiveStatus>,

    @InjectRepository(MeterTelemetry)
    private readonly meterTelemetryRepo: Repository<MeterTelemetry>,

    @InjectRepository(MeterLiveStatus)
    private readonly meterLiveRepo: Repository<MeterLiveStatus>,
  ) {}

  async process(payload: any) {
    // VEHICLE STREAM
    if (payload.vehicleId) {
      const dto = plainToInstance(VehicleTelemetryDto, payload);
      const errors = validateSync(dto);

      if (errors.length) {
        throw new BadRequestException(errors);
      }

      return this.handleVehicle(dto);
    }

    // METER STREAM
    if (payload.meterId) {
      const dto = plainToInstance(MeterTelemetryDto, payload);
      const errors = validateSync(dto);

      if (errors.length) {
        throw new BadRequestException(errors);
      }

      return this.handleMeter(dto);
    }

    throw new BadRequestException('Unknown telemetry payload');
  }

  private async handleVehicle(data: VehicleTelemetryDto) {
    // COLD: INSERT history
    await this.vehicleTelemetryRepo.insert({
      vehicleId: data.vehicleId,
      kwhDeliveredDc: data.kwhDeliveredDc,
      batteryTemp: data.batteryTemp,
      soc: data.soc,
      timestamp: new Date(data.timestamp),
    });

    // HOT: UPSERT live state
    await this.vehicleLiveRepo.save({
      vehicleId: data.vehicleId,
      soc: data.soc,
      lastKwhDeliveredDc: data.kwhDeliveredDc,
      avgBatteryTemp: data.batteryTemp,
    });

    return { status: 'vehicle telemetry ingested' };
  }

  private async handleMeter(data: MeterTelemetryDto) {
    // COLD: INSERT history
    await this.meterTelemetryRepo.insert({
      meterId: data.meterId,
      kwhConsumedAc: data.kwhConsumedAc,
      voltage: data.voltage,
      timestamp: new Date(data.timestamp),
    });

    // HOT: UPSERT live state
    await this.meterLiveRepo.save({
      meterId: data.meterId,
      lastKwhConsumedAc: data.kwhConsumedAc,
      voltage: data.voltage,
    });

    return { status: 'meter telemetry ingested' };
  }
}
