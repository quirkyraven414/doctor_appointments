import { IsNotEmpty, IsUUID } from 'class-validator';

export class CreateBorrowingDto {
  @IsNotEmpty()
  @IsUUID()
  userId!: string;

  @IsNotEmpty()
  @IsUUID()
  bookId!: string;
}
