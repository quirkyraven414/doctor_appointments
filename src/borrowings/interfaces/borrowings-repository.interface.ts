import { IBaseRepository } from '../../common/interfaces/base-repository.interface';
import { Borrowing } from '../models/borrowing.model';

export interface IBorrowingsRepository extends IBaseRepository<Borrowing> {
  findByUserId(userId: string): Promise<Borrowing[]>;
  findActiveBorrowing(userId: string, bookId: string): Promise<Borrowing | null>;
}
