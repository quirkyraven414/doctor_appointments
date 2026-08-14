import { Injectable, NotFoundException, Logger, Inject, BadRequestException } from '@nestjs/common';
import { CreateDoctorSlotDto } from './dto/create-doctor-slot.dto';
import { GenerateSlotsDto } from './dto/generate-slots.dto';
import { DoctorSlot } from './models/doctor-slot.model';
import { ERROR_MESSAGES } from '../constants/error-messages';
import { SLOT_STATUS } from '../constants/slot-status';
import { BUSINESS_CONSTANTS } from '../constants/business-constants';
import { Doctor } from '../doctors/models/doctor.model';

@Injectable()
export class DoctorSlotsService {
  private readonly logger = new Logger(DoctorSlotsService.name);

  constructor(
    @Inject('DOCTOR_SLOTS_REPOSITORY')
    private readonly slotModel: typeof DoctorSlot,
    @Inject('DOCTORS_REPOSITORY')
    private readonly doctorModel: typeof Doctor,
  ) {}

  async findAll(): Promise<DoctorSlot[]> {
    this.logger.log('Finding all slots');
    return this.slotModel.findAll({
      include: [Doctor],
    });
  }

  async findByDoctor(doctorId: string): Promise<DoctorSlot[]> {
    this.logger.log(`Finding slots for doctor: ${doctorId}`);
    return this.slotModel.findAll({
      where: { doctorId, isActive: true },
      include: [Doctor],
    });
  }

  async findOne(id: string): Promise<DoctorSlot> {
    this.logger.log(`Finding slot with id: ${id}`);
    const slot = await this.slotModel.findByPk(id, {
      include: [Doctor],
    });
    if (!slot) {
      throw new NotFoundException(ERROR_MESSAGES.SLOT_NOT_FOUND);
    }
    return slot;
  }

  async create(createSlotDto: CreateDoctorSlotDto): Promise<DoctorSlot> {
    this.logger.log(`Creating slot for doctor: ${createSlotDto.doctorId}`);
    const slot = await this.slotModel.create({
      ...createSlotDto,
      slotStatus: SLOT_STATUS.AVAILABLE,
      isActive: createSlotDto.isActive ?? true,
    } as any);
    return this.findOne(slot.id);
  }

  async generateSlots(generateSlotsDto: GenerateSlotsDto): Promise<DoctorSlot[]> {
    this.logger.log(`Generating slots for doctor: ${generateSlotsDto.doctorId} on ${generateSlotsDto.date}`);

    // Verify doctor exists
    const doctor = await this.doctorModel.findByPk(generateSlotsDto.doctorId);
    if (!doctor) {
      throw new NotFoundException(ERROR_MESSAGES.DOCTOR_NOT_FOUND);
    }

    // Parse start and end times
    const startTime = this.parseTime(generateSlotsDto.startTime);
    const endTime = this.parseTime(generateSlotsDto.endTime);

    if (startTime >= endTime) {
      throw new BadRequestException('Start time must be before end time');
    }

    // Generate 30-minute slots
    const slots: DoctorSlot[] = [];
    let currentTime = startTime;

    while (currentTime < endTime) {
      const slot = await this.slotModel.create({
        doctorId: generateSlotsDto.doctorId,
        date: generateSlotsDto.date,
        slotStatus: SLOT_STATUS.AVAILABLE,
        isActive: true,
        startTime: this.formatTime(currentTime),
        endTime: this.formatTime(currentTime + BUSINESS_CONSTANTS.SLOT_DURATION_MINUTES),
      } as any);

      slots.push(slot);
      currentTime += BUSINESS_CONSTANTS.SLOT_DURATION_MINUTES;
    }

    this.logger.log(`Generated ${slots.length} slots`);
    return this.findByDoctor(generateSlotsDto.doctorId);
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
