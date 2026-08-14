import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class CreateDoctorDto {
  @IsNotEmpty()
  @IsString()
  doctorName!: string;

  @IsOptional()
  @IsString()
  doctorAvailability?: string;
}
