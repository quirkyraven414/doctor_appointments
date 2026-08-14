import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  ForeignKey,
  BelongsTo,
  CreatedAt,
  UpdatedAt,
  HasMany,
} from 'sequelize-typescript';
import { Doctor } from '../../doctors/models/doctor.model';
import { Booking } from '../../bookings/models/booking.model';
import type { SlotStatus } from '../../constants/slot-status';

@Table({ tableName: 'doctor_slots' })
export class DoctorSlot extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @ForeignKey(() => Doctor)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  doctorId!: string;

  @BelongsTo(() => Doctor)
  doctor!: Doctor;

  @Column({
    type: DataType.DATEONLY,
    allowNull: false,
  })
  date!: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  startTime?: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  endTime?: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  slotStatus!: SlotStatus;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  })
  isActive!: boolean;

  @HasMany(() => Booking)
  bookings!: Booking[];

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: Date;

  @UpdatedAt
  @Column(DataType.DATE)
  declare updatedAt: Date;
}
