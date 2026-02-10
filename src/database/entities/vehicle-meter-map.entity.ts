import { Entity, Column, PrimaryColumn, Index } from 'typeorm';

@Entity({ name: 'vehicle_meter_map' })
export class VehicleMeterMap {
  @PrimaryColumn()
  @Index()
  vehicleId: string;

  @Column()
  meterId: string;
}
