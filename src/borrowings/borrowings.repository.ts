import { Injectable, Inject } from '@nestjs/common';
import { Borrowing } from './models/borrowing.model';
import { IBorrowingsRepository } from './interfaces/borrowings-repository.interface';
import { BORROWING_STATUS } from '../constants/borrowing-status';
import { User } from '../users/models/user.model';
import { Book } from '../books/models/book.model';

@Injectable()
export class BorrowingsRepository implements IBorrowingsRepository {
  constructor(
    @Inject('BORROWINGS_REPOSITORY')
    private readonly borrowingModel: typeof Borrowing,
  ) {}

  async findAll(): Promise<Borrowing[]> {
    return this.borrowingModel.findAll({
      include: [User, Book],
    });
  }

  async findByPk(id: string): Promise<Borrowing | null> {
    return this.borrowingModel.findByPk(id, {
      include: [User, Book],
    });
  }

  async findByUserId(userId: string): Promise<Borrowing[]> {
    return this.borrowingModel.findAll({
      where: { userId },
      include: [User, Book],
    });
  }

  async findActiveBorrowing(
    userId: string,
    bookId: string,
  ): Promise<Borrowing | null> {
    return this.borrowingModel.findOne({
      where: {
        userId,
        bookId,
        status: BORROWING_STATUS.BORROWED,
      },
      include: [User, Book],
    });
  }

  async create(data: Partial<Borrowing>): Promise<Borrowing> {
    const borrowing = await this.borrowingModel.create(data as any);
    return this.findByPk(borrowing.id) as Promise<Borrowing>;
  }

  async update(id: string, data: Partial<Borrowing>): Promise<Borrowing | null> {
    const borrowing = await this.findByPk(id);
    if (!borrowing) {
      return null;
    }
    await borrowing.update(data);
    return this.findByPk(id);
  }

  async delete(id: string): Promise<boolean> {
    const borrowing = await this.findByPk(id);
    if (!borrowing) {
      return false;
    }
    await borrowing.destroy();
    return true;
  }
}
