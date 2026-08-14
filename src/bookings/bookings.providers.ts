import { Booking } from './models/booking.model';

export const bookingsProviders = [
  {
    provide: 'BOOKINGS_REPOSITORY',
    useValue: Booking,
  },
];
