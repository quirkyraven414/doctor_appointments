import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { CreateBorrowingDto } from './dto/create-borrowing.dto';
import { Borrowing } from './models/borrowing.model';
import { BorrowingsRepository } from './borrowings.repository';
import { IBorrowingsService } from './interfaces/borrowings-service.interface';
import { ERROR_MESSAGES } from '../constants/error-messages';
import { BORROWING_STATUS } from '../constants/borrowing-status';
import { UsersRepository } from '../users/users.repository';
import { BooksRepository } from '../books/books.repository';
import { BUSINESS_CONSTANTS } from '../constants/business-constants';

@Injectable()
export class BorrowingsService implements IBorrowingsService {
  private readonly logger = new Logger(BorrowingsService.name);

  constructor(
    private readonly borrowingsRepository: BorrowingsRepository,
    private readonly usersRepository: UsersRepository,
    private readonly booksRepository: BooksRepository,
  ) {}

  async findAll(): Promise<Borrowing[]> {
    this.logger.log('Finding all borrowings');
    return this.borrowingsRepository.findAll();
  }

  async findOne(id: string): Promise<Borrowing> {
    this.logger.log(`Finding borrowing with id: ${id}`);
    const borrowing = await this.borrowingsRepository.findByPk(id);
    if (!borrowing) {
      throw new NotFoundException(ERROR_MESSAGES.BORROWING_NOT_FOUND);
    }
    return borrowing;
  }

  async findByUserId(userId: string): Promise<Borrowing[]> {
    this.logger.log(`Finding borrowings for user: ${userId}`);
    const user = await this.usersRepository.findByPk(userId);
    if (!user) {
      throw new NotFoundException(ERROR_MESSAGES.USER_NOT_FOUND);
    }
    return this.borrowingsRepository.findByUserId(userId);
  }

  async create(createBorrowingDto: CreateBorrowingDto): Promise<Borrowing> {
    this.logger.log(
      `Creating borrowing for user: ${createBorrowingDto.userId}, book: ${createBorrowingDto.bookId}`,
    );

    const user = await this.usersRepository.findByPk(createBorrowingDto.userId);
    if (!user) {
      throw new NotFoundException(ERROR_MESSAGES.USER_NOT_FOUND);
    }

    const book = await this.booksRepository.findByPk(createBorrowingDto.bookId);
    if (!book) {
      throw new NotFoundException(ERROR_MESSAGES.BOOK_NOT_FOUND);
    }

    if (book.availableCopies <= BUSINESS_CONSTANTS.MIN_AVAILABLE_COPIES) {
      throw new BadRequestException(ERROR_MESSAGES.BOOK_NOT_AVAILABLE);
    }

    const activeBorrowing = await this.borrowingsRepository.findActiveBorrowing(
      createBorrowingDto.userId,
      createBorrowingDto.bookId,
    );

    if (activeBorrowing) {
      throw new BadRequestException(ERROR_MESSAGES.BOOK_ALREADY_BORROWED);
    }

    await book.update({
      availableCopies: book.availableCopies - 1,
    });

    return this.borrowingsRepository.create({
      userId: createBorrowingDto.userId,
      bookId: createBorrowingDto.bookId,
      status: BORROWING_STATUS.BORROWED,
      borrowedAt: new Date(),
      returnedAt: null,
    });
  }

  async returnBook(id: string): Promise<Borrowing> {
    this.logger.log(`Returning book for borrowing: ${id}`);

    const borrowing = await this.borrowingsRepository.findByPk(id);
    if (!borrowing) {
      throw new NotFoundException(ERROR_MESSAGES.BORROWING_NOT_FOUND);
    }

    if (borrowing.status === BORROWING_STATUS.RETURNED) {
      throw new BadRequestException(ERROR_MESSAGES.BORROWING_ALREADY_RETURNED);
    }

    const book = await this.booksRepository.findByPk(borrowing.bookId);
    if (!book) {
      throw new NotFoundException(ERROR_MESSAGES.BOOK_NOT_FOUND);
    }

    await book.update({
      availableCopies: book.availableCopies + 1,
    });

    const updatedBorrowing = await this.borrowingsRepository.update(id, {
      status: BORROWING_STATUS.RETURNED,
      returnedAt: new Date(),
    });

    return updatedBorrowing as Borrowing;
  }

  async remove(id: string): Promise<void> {
    this.logger.log(`Removing borrowing with id: ${id}`);
    const deleted = await this.borrowingsRepository.delete(id);
    if (!deleted) {
      throw new NotFoundException(ERROR_MESSAGES.BORROWING_NOT_FOUND);
    }
  }
}
