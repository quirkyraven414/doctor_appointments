import { IsEmail, IsNotEmpty, IsString, IsIn } from 'class-validator';
import { USER_TYPES } from '../../constants/user-types';
import type { UserType } from '../../constants/user-types';

export class CreateUserDto {
  @IsNotEmpty()
  @IsString()
  name!: string;

  @IsNotEmpty()
  @IsEmail()
  email!: string;

  @IsNotEmpty()
  @IsString()
  @IsIn([USER_TYPES.USER, USER_TYPES.LIBRARY])
  userType!: UserType;
}
