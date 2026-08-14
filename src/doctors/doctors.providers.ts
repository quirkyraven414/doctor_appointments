import { Doctor } from './models/doctor.model';

export const doctorsProviders = [
  {
    provide: 'DOCTORS_REPOSITORY',
    useValue: Doctor,
  },
];
