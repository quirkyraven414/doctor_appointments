import { Module } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { bookingsProviders } from './bookings.providers';
import { DoctorSlotsModule } from '../doctor-slots/doctor-slots.module';
import { DoctorsModule } from '../doctors/doctors.module';

@Module({
  imports: [DoctorSlotsModule, DoctorsModule],
  controllers: [BookingsController],
  providers: [BookingsService, ...bookingsProviders],
  exports: [BookingsService, ...bookingsProviders],
})
export class BookingsModule {}
