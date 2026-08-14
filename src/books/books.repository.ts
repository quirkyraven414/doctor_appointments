import { Injectable, Inject } from '@nestjs/common';
import { Book } from './models/book.model';
import { IBooksRepository } from './interfaces/books-repository.interface';

@Injectable()
export class BooksRepository implements IBooksRepository {
  constructor(
    @Inject('BOOKS_REPOSITORY')
    private readonly bookModel: typeof Book,
  ) {}

  async findAll(): Promise<Book[]> {
    return this.bookModel.findAll();
  }

  async findByPk(id: string): Promise<Book | null> {
    return this.bookModel.findByPk(id);
  }

  async findByIsbn(isbn: string): Promise<Book | null> {
    return this.bookModel.findOne({ where: { isbn } });
  }

  async create(data: Partial<Book>): Promise<Book> {
    return this.bookModel.create(data as any);
  }

  async update(id: string, data: Partial<Book>): Promise<Book | null> {
    const book = await this.findByPk(id);
    if (!book) {
      return null;
    }
    await book.update(data);
    return book;
  }

  async delete(id: string): Promise<boolean> {
    const book = await this.findByPk(id);
    if (!book) {
      return false;
    }
    await book.destroy();
    return true;
  }
}
