import {
  Injectable,
  NotFoundException,
  ConflictException,
  Logger,
} from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { Book } from './models/book.model';
import { BooksRepository } from './books.repository';
import { IBooksService } from './interfaces/books-service.interface';
import { ERROR_MESSAGES } from '../constants/error-messages';

@Injectable()
export class BooksService implements IBooksService {
  private readonly logger = new Logger(BooksService.name);

  constructor(private readonly booksRepository: BooksRepository) {}

  async findAll(): Promise<Book[]> {
    this.logger.log('Finding all books');
    return this.booksRepository.findAll();
  }

  async findOne(id: string): Promise<Book> {
    this.logger.log(`Finding book with id: ${id}`);
    const book = await this.booksRepository.findByPk(id);
    if (!book) {
      throw new NotFoundException(ERROR_MESSAGES.BOOK_NOT_FOUND);
    }
    return book;
  }

  async create(createBookDto: CreateBookDto): Promise<Book> {
    this.logger.log(`Creating book with ISBN: ${createBookDto.isbn}`);

    const existingBook = await this.booksRepository.findByIsbn(
      createBookDto.isbn,
    );
    if (existingBook) {
      throw new ConflictException(ERROR_MESSAGES.ISBN_ALREADY_EXISTS);
    }

    return this.booksRepository.create({
      ...createBookDto,
      availableCopies: createBookDto.totalCopies,
    });
  }

  async update(id: string, updateBookDto: UpdateBookDto): Promise<Book> {
    this.logger.log(`Updating book with id: ${id}`);

    if (updateBookDto.isbn) {
      const existingBook = await this.booksRepository.findByIsbn(
        updateBookDto.isbn,
      );
      if (existingBook && existingBook.id !== id) {
        throw new ConflictException(ERROR_MESSAGES.ISBN_ALREADY_EXISTS);
      }
    }

    const book = await this.booksRepository.update(id, updateBookDto);
    if (!book) {
      throw new NotFoundException(ERROR_MESSAGES.BOOK_NOT_FOUND);
    }
    return book;
  }

  async remove(id: string): Promise<void> {
    this.logger.log(`Removing book with id: ${id}`);
    const deleted = await this.booksRepository.delete(id);
    if (!deleted) {
      throw new NotFoundException(ERROR_MESSAGES.BOOK_NOT_FOUND);
    }
  }
}
