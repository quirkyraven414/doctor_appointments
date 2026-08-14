import { IsNotEmpty, IsUUID, IsDateString, IsBoolean, IsOptional } from 'class-validator';

export class CreateDoctorSlotDto {
  @IsNotEmpty()
  @IsUUID()
  doctorId!: string;

  @IsNotEmpty()
  @IsDateString()
  date!: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
