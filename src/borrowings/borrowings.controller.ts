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
import { BorrowingsService } from './borrowings.service';
import { CreateBorrowingDto } from './dto/create-borrowing.dto';
import { UserIdGuard } from '../common/guards/user-id.guard';
import { LibraryStaffGuard } from '../common/guards/library-staff.guard';
import { IBorrowingsController } from './interfaces/borrowings-controller.interface';
import { Borrowing } from './models/borrowing.model';
import { HTTP_STATUS } from '../constants/http-status-codes';

@Controller('borrowings')
@UseGuards(UserIdGuard, LibraryStaffGuard)
export class BorrowingsController implements IBorrowingsController {
  constructor(private readonly borrowingsService: BorrowingsService) {}

  @Post()
  @HttpCode(HTTP_STATUS.CREATED)
  async create(
    @Body() createBorrowingDto: CreateBorrowingDto,
  ): Promise<Borrowing> {
    return this.borrowingsService.create(createBorrowingDto);
  }

  @Get()
  async findAll(): Promise<Borrowing[]> {
    return this.borrowingsService.findAll();
  }

  @Get('user/:userId')
  async findByUserId(@Param('userId') userId: string): Promise<Borrowing[]> {
    return this.borrowingsService.findByUserId(userId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Borrowing> {
    return this.borrowingsService.findOne(id);
  }

  @Patch(':id/return')
  async returnBook(@Param('id') id: string): Promise<Borrowing> {
    return this.borrowingsService.returnBook(id);
  }

  @Delete(':id')
  @HttpCode(HTTP_STATUS.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    return this.borrowingsService.remove(id);
  }
}
