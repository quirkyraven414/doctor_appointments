import { Module } from '@nestjs/common';
import { BorrowingsService } from './borrowings.service';
import { BorrowingsController } from './borrowings.controller';
import { BorrowingsRepository } from './borrowings.repository';
import { borrowingsProviders } from './borrowings.providers';
import { DatabaseModule } from '../database/database.module';
import { UsersModule } from '../users/users.module';
import { BooksModule } from '../books/books.module';

@Module({
  imports: [DatabaseModule, UsersModule, BooksModule],
  controllers: [BorrowingsController],
  providers: [BorrowingsService, BorrowingsRepository, ...borrowingsProviders],
  exports: [BorrowingsService, BorrowingsRepository, ...borrowingsProviders],
})
export class BorrowingsModule {}
