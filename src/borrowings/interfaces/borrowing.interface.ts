import { BorrowingStatus } from '../../constants/borrowing-status';

export interface IBorrowing {
  id: string;
  userId: string;
  bookId: string;
  status: BorrowingStatus;
  borrowedAt: Date;
  returnedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}
