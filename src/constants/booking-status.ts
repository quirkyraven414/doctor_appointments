export const BOOKING_STATUS = {
  INITIATED: 'INITIATED',
  INPROCESS: 'INPROCESS',
  BOOKED: 'BOOKED',
  CANCELLED: 'CANCELLED',
} as const;

export type BookingStatus = typeof BOOKING_STATUS[keyof typeof BOOKING_STATUS];
