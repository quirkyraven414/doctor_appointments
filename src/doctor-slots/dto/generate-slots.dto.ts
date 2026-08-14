import { IsNotEmpty, IsUUID, IsDateString, IsString } from 'class-validator';

export class GenerateSlotsDto {
  @IsNotEmpty()
  @IsUUID()
  doctorId!: string;

  @IsNotEmpty()
  @IsDateString()
  date!: string;

  @IsNotEmpty()
  @IsString()
  startTime!: string; // Format: "09:00"

  @IsNotEmpty()
  @IsString()
  endTime!: string; // Format: "17:00"
}
