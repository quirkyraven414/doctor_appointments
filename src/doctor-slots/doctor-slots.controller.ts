import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  HttpCode,
} from '@nestjs/common';
import { DoctorSlotsService } from './doctor-slots.service';
import { CreateDoctorSlotDto } from './dto/create-doctor-slot.dto';
import { GenerateSlotsDto } from './dto/generate-slots.dto';
import { DoctorSlot } from './models/doctor-slot.model';
import { HTTP_STATUS } from '../constants/http-status-codes';

@Controller('doctor-slots')
export class DoctorSlotsController {
  constructor(private readonly slotsService: DoctorSlotsService) {}

  @Post()
  @HttpCode(HTTP_STATUS.CREATED)
  async create(@Body() createSlotDto: CreateDoctorSlotDto): Promise<DoctorSlot> {
    return this.slotsService.create(createSlotDto);
  }

  @Get()
  async findAll(): Promise<DoctorSlot[]> {
    return this.slotsService.findAll();
  }

  @Get('doctor/:doctorId')
  async findByDoctor(@Param('doctorId') doctorId: string): Promise<DoctorSlot[]> {
    return this.slotsService.findByDoctor(doctorId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<DoctorSlot> {
    return this.slotsService.findOne(id);
  }

  @Post('generate')
  @HttpCode(HTTP_STATUS.CREATED)
  async generateSlots(@Body() generateSlotsDto: GenerateSlotsDto): Promise<DoctorSlot[]> {
    return this.slotsService.generateSlots(generateSlotsDto);
  }
}
