import { IsNotEmpty, IsUUID, IsString, IsDateString } from 'class-validator';

export class CreateBookingSimpleDto {
  @IsNotEmpty()
  @IsString()
  userId!: string;

  @IsNotEmpty()
  @IsUUID()
  doctorId!: string;

  @IsNotEmpty()
  @IsDateString()
  date!: string;

  @IsNotEmpty()
  @IsString()
  time!: string; // Format: "09:00"
}
