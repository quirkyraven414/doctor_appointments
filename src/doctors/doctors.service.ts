import { Injectable, NotFoundException, Logger, Inject } from '@nestjs/common';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { Doctor } from './models/doctor.model';
import { ERROR_MESSAGES } from '../constants/error-messages';

@Injectable()
export class DoctorsService {
  private readonly logger = new Logger(DoctorsService.name);

  constructor(
    @Inject('DOCTORS_REPOSITORY')
    private readonly doctorModel: typeof Doctor,
  ) {}

  async findAll(): Promise<Doctor[]> {
    this.logger.log('Finding all doctors');
    return this.doctorModel.findAll();
  }

  async findOne(id: string): Promise<Doctor> {
    this.logger.log(`Finding doctor with id: ${id}`);
    const doctor = await this.doctorModel.findByPk(id);
    if (!doctor) {
      throw new NotFoundException(ERROR_MESSAGES.DOCTOR_NOT_FOUND);
    }
    return doctor;
  }

  async create(createDoctorDto: CreateDoctorDto): Promise<Doctor> {
    this.logger.log(`Creating doctor: ${createDoctorDto.doctorName}`);
    return this.doctorModel.create(createDoctorDto as any);
  }
}
