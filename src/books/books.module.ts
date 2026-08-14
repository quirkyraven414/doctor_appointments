import { Module } from '@nestjs/common';
import { BooksService } from './books.service';
import { BooksController } from './books.controller';
import { BooksRepository } from './books.repository';
import { booksProviders } from './books.providers';
import { DatabaseModule } from '../database/database.module';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [DatabaseModule, UsersModule],
  controllers: [BooksController],
  providers: [BooksService, BooksRepository, ...booksProviders],
  exports: [BooksService, BooksRepository, ...booksProviders],
})
export class BooksModule {}
