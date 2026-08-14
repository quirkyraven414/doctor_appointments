import { CreateBorrowingDto } from '../dto/create-borrowing.dto';
import { Borrowing } from '../models/borrowing.model';

export interface IBorrowingsService {
  findAll(): Promise<Borrowing[]>;
  findOne(id: string): Promise<Borrowing>;
  findByUserId(userId: string): Promise<Borrowing[]>;
  create(createBorrowingDto: CreateBorrowingDto): Promise<Borrowing>;
  returnBook(id: string): Promise<Borrowing>;
  remove(id: string): Promise<void>;
}
