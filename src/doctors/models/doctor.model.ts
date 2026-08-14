import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  CreatedAt,
  UpdatedAt,
  HasMany,
} from 'sequelize-typescript';
import { DoctorSlot } from '../../doctor-slots/models/doctor-slot.model';

@Table({ tableName: 'doctors' })
export class Doctor extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  doctorName!: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  doctorAvailability!: string;

  @HasMany(() => DoctorSlot)
  slots!: DoctorSlot[];

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: Date;

  @UpdatedAt
  @Column(DataType.DATE)
  declare updatedAt: Date;
}
