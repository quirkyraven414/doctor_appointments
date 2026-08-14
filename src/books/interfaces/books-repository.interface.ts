import { IBaseRepository } from '../../common/interfaces/base-repository.interface';
import { Book } from '../models/book.model';

export interface IBooksRepository extends IBaseRepository<Book> {
  findByIsbn(isbn: string): Promise<Book | null>;
}
