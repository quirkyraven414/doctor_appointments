import { Borrowing } from './models/borrowing.model';

export const borrowingsProviders = [
  {
    provide: 'BORROWINGS_REPOSITORY',
    useValue: Borrowing,
  },
];
