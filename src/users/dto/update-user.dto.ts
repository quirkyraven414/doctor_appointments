import { IsEmail, IsOptional, IsString, IsIn } from 'class-validator';
import { USER_TYPES } from '../../constants/user-types';
import type { UserType } from '../../constants/user-types';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  @IsIn([USER_TYPES.USER, USER_TYPES.LIBRARY])
  userType?: UserType;
}
