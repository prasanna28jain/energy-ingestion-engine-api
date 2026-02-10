import { Entity, Column, PrimaryColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'vehicle_live_status' })
export class VehicleLiveStatus {
  @PrimaryColumn()
  vehicleId: string;

  @Column('decimal', { precision: 5, scale: 2 })
  soc: number;

  @Column('decimal', { precision: 10, scale: 3 })
  lastKwhDeliveredDc: number;

  @Column('decimal', { precision: 5, scale: 2 })
  avgBatteryTemp: number;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}
