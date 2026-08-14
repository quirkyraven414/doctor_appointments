import { IsNotEmpty, IsString, IsInt, Min } from 'class-validator';
import { BUSINESS_CONSTANTS } from '../../constants/business-constants';

export class CreateBookDto {
  @IsNotEmpty()
  @IsString()
  title!: string;

  @IsNotEmpty()
  @IsString()
  author!: string;

  @IsNotEmpty()
  @IsString()
  isbn!: string;

  @IsNotEmpty()
  @IsInt()
  @Min(BUSINESS_CONSTANTS.MIN_TOTAL_COPIES)
  totalCopies!: number;
}
