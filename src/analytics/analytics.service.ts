import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  VehicleTelemetry,
  MeterTelemetry,
  VehicleMeterMap,
} from '../database/entities';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(VehicleTelemetry)
    private readonly vehicleTelemetryRepo: Repository<VehicleTelemetry>,

    @InjectRepository(MeterTelemetry)
    private readonly meterTelemetryRepo: Repository<MeterTelemetry>,

    @InjectRepository(VehicleMeterMap)
    private readonly vehicleMeterMapRepo: Repository<VehicleMeterMap>,
  ) {}

  async getVehiclePerformance(vehicleId: string) {
    // 1️⃣ Resolve meterId
    const mapping = await this.vehicleMeterMapRepo.findOne({
      where: { vehicleId },
    });

    if (!mapping) {
      throw new NotFoundException(`No meter mapped to vehicle ${vehicleId}`);
    }

    const meterId = mapping.meterId;

    // 2️⃣ Time window (last 24 hours)
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);

    // 3️⃣ Aggregate VEHICLE telemetry (DC + temp)
    const vehicleAgg = await this.vehicleTelemetryRepo
      .createQueryBuilder('vt')
      .select('SUM(vt.kwhDeliveredDc)', 'totalDc')
      .addSelect('AVG(vt.batteryTemp)', 'avgBatteryTemp')
      .where('vt.vehicleId = :vehicleId', { vehicleId })
      .andWhere('vt.timestamp >= :since', { since })
      .getRawOne();

    // 4️⃣ Aggregate METER telemetry (AC)
    const meterAgg = await this.meterTelemetryRepo
      .createQueryBuilder('mt')
      .select('SUM(mt.kwhConsumedAc)', 'totalAc')
      .where('mt.meterId = :meterId', { meterId })
      .andWhere('mt.timestamp >= :since', { since })
      .getRawOne();

    const totalDc = Number(vehicleAgg?.totalDc || 0);
    const totalAc = Number(meterAgg?.totalAc || 0);

    // 5️⃣ Efficiency calculation
    const efficiency = totalAc > 0 ? Number((totalDc / totalAc).toFixed(3)) : 0;

    return {
      vehicleId,
      meterId,
      last24Hours: {
        totalAcKwh: totalAc,
        totalDcKwh: totalDc,
        efficiencyRatio: efficiency,
        avgBatteryTemp: Number(vehicleAgg?.avgBatteryTemp || 0),
      },
    };
  }
}
