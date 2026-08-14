import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  HttpCode,
} from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { UserIdGuard } from '../common/guards/user-id.guard';
import { LibraryStaffGuard } from '../common/guards/library-staff.guard';
import { IBooksController } from './interfaces/books-controller.interface';
import { Book } from './models/book.model';
import { HTTP_STATUS } from '../constants/http-status-codes';

@Controller('books')
@UseGuards(UserIdGuard)
export class BooksController implements IBooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post()
  @UseGuards(LibraryStaffGuard)
  @HttpCode(HTTP_STATUS.CREATED)
  async create(@Body() createBookDto: CreateBookDto): Promise<Book> {
    return this.booksService.create(createBookDto);
  }

  @Get()
  async findAll(): Promise<Book[]> {
    return this.booksService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Book> {
    return this.booksService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(LibraryStaffGuard)
  async update(
    @Param('id') id: string,
    @Body() updateBookDto: UpdateBookDto,
  ): Promise<Book> {
    return this.booksService.update(id, updateBookDto);
  }

  @Delete(':id')
  @UseGuards(LibraryStaffGuard)
  @HttpCode(HTTP_STATUS.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    return this.booksService.remove(id);
  }
}
