import { DoctorSlot } from './models/doctor-slot.model';

export const doctorSlotsProviders = [
  {
    provide: 'DOCTOR_SLOTS_REPOSITORY',
    useValue: DoctorSlot,
  },
];
