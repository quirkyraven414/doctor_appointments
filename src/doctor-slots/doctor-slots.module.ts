import { Module } from '@nestjs/common';
import { DoctorSlotsService } from './doctor-slots.service';
import { DoctorSlotsController } from './doctor-slots.controller';
import { doctorSlotsProviders } from './doctor-slots.providers';
import { DoctorsModule } from '../doctors/doctors.module';

@Module({
  imports: [DoctorsModule],
  controllers: [DoctorSlotsController],
  providers: [DoctorSlotsService, ...doctorSlotsProviders],
  exports: [DoctorSlotsService, ...doctorSlotsProviders],
})
export class DoctorSlotsModule {}
