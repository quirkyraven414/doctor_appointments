import { CreateBookDto } from '../dto/create-book.dto';
import { UpdateBookDto } from '../dto/update-book.dto';
import { Book } from '../models/book.model';

export interface IBooksController {
  findAll(): Promise<Book[]>;
  findOne(id: string): Promise<Book>;
  create(createBookDto: CreateBookDto): Promise<Book>;
  update(id: string, updateBookDto: UpdateBookDto): Promise<Book>;
  remove(id: string): Promise<void>;
}
