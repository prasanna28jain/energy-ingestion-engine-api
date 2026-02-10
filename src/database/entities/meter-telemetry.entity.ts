import { Entity, Column, PrimaryGeneratedColumn, Index } from 'typeorm';

@Entity({ name: 'meter_telemetry' })
@Index(['meterId', 'timestamp'])
export class MeterTelemetry {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  meterId: string;

  @Column('decimal', { precision: 10, scale: 3 })
  kwhConsumedAc: number;

  @Column('decimal', { precision: 6, scale: 2 })
  voltage: number;

  @Column({ type: 'timestamptz' })
  timestamp: Date;
}
