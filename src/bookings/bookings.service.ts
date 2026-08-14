import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
  Inject,
} from '@nestjs/common';
import { CreateBookingDto } from './dto/create-booking.dto';
import { CreateBookingSimpleDto } from './dto/create-booking-simple.dto';
import { Booking } from './models/booking.model';
import { DoctorSlot } from '../doctor-slots/models/doctor-slot.model';
import { Doctor } from '../doctors/models/doctor.model';
import { ERROR_MESSAGES } from '../constants/error-messages';
import { BOOKING_STATUS } from '../constants/booking-status';
import { SLOT_STATUS } from '../constants/slot-status';
import { BUSINESS_CONSTANTS } from '../constants/business-constants';

@Injectable()
export class BookingsService {
  private readonly logger = new Logger(BookingsService.name);

  constructor(
    @Inject('BOOKINGS_REPOSITORY')
    private readonly bookingModel: typeof Booking,
    @Inject('DOCTOR_SLOTS_REPOSITORY')
    private readonly slotModel: typeof DoctorSlot,
    @Inject('DOCTORS_REPOSITORY')
    private readonly doctorModel: typeof Doctor,
  ) {}

  async findAll(): Promise<Booking[]> {
    this.logger.log('Finding all bookings');
    return this.bookingModel.findAll({
      include: [
        {
          model: DoctorSlot,
          include: [Doctor],
        },
      ],
    });
  }

  async findOne(id: string): Promise<Booking> {
    this.logger.log(`Finding booking with id: ${id}`);
    const booking = await this.bookingModel.findByPk(id, {
      include: [
        {
          model: DoctorSlot,
          include: [Doctor],
        },
      ],
    });
    if (!booking) {
      throw new NotFoundException(ERROR_MESSAGES.BOOKING_NOT_FOUND);
    }
    return booking;
  }

  async create(createBookingDto: CreateBookingDto): Promise<Booking> {
    this.logger.log(`Creating booking for slot: ${createBookingDto.slotId}`);

    const slot = await this.slotModel.findByPk(createBookingDto.slotId);
    if (!slot) {
      throw new NotFoundException(ERROR_MESSAGES.SLOT_NOT_FOUND);
    }

    if (!slot.isActive) {
      throw new BadRequestException(ERROR_MESSAGES.SLOT_NOT_AVAILABLE);
    }

    if (slot.slotStatus !== SLOT_STATUS.AVAILABLE) {
      throw new BadRequestException(ERROR_MESSAGES.SLOT_ALREADY_BOOKED);
    }

    await slot.update({ slotStatus: SLOT_STATUS.BOOKED });

    const booking = await this.bookingModel.create({
      ...createBookingDto,
      bookingStatus: BOOKING_STATUS.INITIATED,
    } as any);

    return this.findOne(booking.id);
  }

  async updateStatus(id: string, status: string): Promise<Booking> {
    this.logger.log(`Updating booking ${id} to status: ${status}`);

    const booking = await this.findOne(id);

    if (status === BOOKING_STATUS.CANCELLED) {
      const slot = await this.slotModel.findByPk(booking.slotId);
      if (slot) {
        await slot.update({ slotStatus: SLOT_STATUS.AVAILABLE });
      }
    }

    await booking.update({ bookingStatus: status });
    return this.findOne(id);
  }

  async createSimpleBooking(dto: CreateBookingSimpleDto): Promise<Booking> {
    this.logger.log(`Creating booking for doctor: ${dto.doctorId} on ${dto.date} at ${dto.time}`);

    // Verify doctor exists
    const doctor = await this.doctorModel.findByPk(dto.doctorId);
    if (!doctor) {
      throw new NotFoundException(ERROR_MESSAGES.DOCTOR_NOT_FOUND);
    }

    // Calculate end time (30 minutes later)
    const startMinutes = this.parseTime(dto.time);
    const endMinutes = startMinutes + BUSINESS_CONSTANTS.SLOT_DURATION_MINUTES;
    const endTime = this.formatTime(endMinutes);

    // Check if slot already exists
    let slot = await this.slotModel.findOne({
      where: {
        doctorId: dto.doctorId,
        date: dto.date,
        startTime: dto.time,
        endTime: endTime,
      },
    });

    // If slot doesn't exist, create it
    if (!slot) {
      this.logger.log(`Creating new slot for ${dto.date} ${dto.time}-${endTime}`);
      slot = await this.slotModel.create({
        doctorId: dto.doctorId,
        date: dto.date,
        startTime: dto.time,
        endTime: endTime,
        slotStatus: SLOT_STATUS.AVAILABLE,
        isActive: true,
      } as any);
    }

    // Check if slot is available
    if (!slot.isActive) {
      throw new BadRequestException(ERROR_MESSAGES.SLOT_NOT_AVAILABLE);
    }

    if (slot.slotStatus !== SLOT_STATUS.AVAILABLE) {
      throw new BadRequestException(ERROR_MESSAGES.SLOT_ALREADY_BOOKED);
    }

    // Update slot status to BOOKED
    await slot.update({ slotStatus: SLOT_STATUS.BOOKED });

    // Create booking
    const booking = await this.bookingModel.create({
      userId: dto.userId,
      slotId: slot.id,
      bookingStatus: BOOKING_STATUS.INITIATED,
    } as any);

    return this.findOne(booking.id);
  }

  private parseTime(timeStr: string): number {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
  }

  private formatTime(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  }
}
