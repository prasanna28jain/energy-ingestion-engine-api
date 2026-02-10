import { Entity, Column, PrimaryGeneratedColumn, Index } from 'typeorm';

@Entity({ name: 'vehicle_telemetry' })
@Index(['vehicleId', 'timestamp'])
export class VehicleTelemetry {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  vehicleId: string;

  @Column('decimal', { precision: 10, scale: 3 })
  kwhDeliveredDc: number;

  @Column('decimal', { precision: 5, scale: 2 })
  batteryTemp: number;

  @Column('decimal', { precision: 5, scale: 2 })
  soc: number;

  @Column({ type: 'timestamptz' })
  timestamp: Date;
}
