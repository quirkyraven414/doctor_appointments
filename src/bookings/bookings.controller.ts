import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  HttpCode,
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { CreateBookingSimpleDto } from './dto/create-booking-simple.dto';
import { Booking } from './models/booking.model';
import { HTTP_STATUS } from '../constants/http-status-codes';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  @HttpCode(HTTP_STATUS.CREATED)
  async create(@Body() createBookingDto: CreateBookingDto): Promise<Booking> {
    return this.bookingsService.create(createBookingDto);
  }

  @Get()
  async findAll(): Promise<Booking[]> {
    return this.bookingsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Booking> {
    return this.bookingsService.findOne(id);
  }

  @Patch(':id/status/:status')
  async updateStatus(
    @Param('id') id: string,
    @Param('status') status: string,
  ): Promise<Booking> {
    return this.bookingsService.updateStatus(id, status);
  }

  @Post('simple')
  @HttpCode(HTTP_STATUS.CREATED)
  async createSimple(@Body() createBookingSimpleDto: CreateBookingSimpleDto): Promise<Booking> {
    return this.bookingsService.createSimpleBooking(createBookingSimpleDto);
  }
}
