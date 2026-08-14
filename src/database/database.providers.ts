import { Sequelize } from 'sequelize-typescript';
import { appConfig } from '../config';
import { Doctor } from '../doctors/models/doctor.model';
import { DoctorSlot } from '../doctor-slots/models/doctor-slot.model';
import { Booking } from '../bookings/models/booking.model';

export const databaseProviders = [
  {
    provide: 'SEQUELIZE',
    useFactory: async () => {
      const sequelize = new Sequelize({
        dialect: appConfig.database.dialect as any,
        host: appConfig.database.host,
        port: appConfig.database.port,
        username: appConfig.database.username,
        password: appConfig.database.password,
        database: appConfig.database.database,
        logging: appConfig.database.logging ? console.log : false,
      });

      sequelize.addModels([Doctor, DoctorSlot, Booking]);
      await sequelize.sync();
      return sequelize;
    },
  },
];
