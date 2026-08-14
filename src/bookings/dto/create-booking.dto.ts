import { IsNotEmpty, IsUUID, IsString } from 'class-validator';

export class CreateBookingDto {
  @IsNotEmpty()
  @IsString()
  userId!: string;

  @IsNotEmpty()
  @IsUUID()
  slotId!: string;
}
