import { IsOptional, IsString, IsInt, Min } from 'class-validator';
import { BUSINESS_CONSTANTS } from '../../constants/business-constants';

export class UpdateBookDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  author?: string;

  @IsOptional()
  @IsString()
  isbn?: string;

  @IsOptional()
  @IsInt()
  @Min(BUSINESS_CONSTANTS.MIN_TOTAL_COPIES)
  totalCopies?: number;
}
