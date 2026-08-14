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
} from 'sequelize-typescript';
import { DoctorSlot } from '../../doctor-slots/models/doctor-slot.model';
import type { BookingStatus } from '../../constants/booking-status';

@Table({ tableName: 'bookings' })
export class Booking extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  userId!: string;

  @ForeignKey(() => DoctorSlot)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  slotId!: string;

  @BelongsTo(() => DoctorSlot)
  slot!: DoctorSlot;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  bookingStatus!: BookingStatus;

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: Date;

  @UpdatedAt
  @Column(DataType.DATE)
  declare updatedAt: Date;
}
