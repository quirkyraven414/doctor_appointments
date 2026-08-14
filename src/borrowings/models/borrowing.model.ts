import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  ForeignKey,
  BelongsTo,
  CreatedAt,
  UpdatedAt,
} from 'sequelize-typescript';
import { User } from '../../users/models/user.model';
import { Book } from '../../books/models/book.model';
import type { BorrowingStatus } from '../../constants/borrowing-status';

@Table({ tableName: 'borrowings' })
export class Borrowing extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  userId!: string;

  @BelongsTo(() => User)
  user!: User;

  @ForeignKey(() => Book)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  bookId!: string;

  @BelongsTo(() => Book)
  book!: Book;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  status!: BorrowingStatus;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  borrowedAt!: Date;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  returnedAt!: Date | null;

  @CreatedAt
  @Column(DataType.DATE)
  declare createdAt: Date;

  @UpdatedAt
  @Column(DataType.DATE)
  declare updatedAt: Date;
}
