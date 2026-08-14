import { UserType } from '../../constants/user-types';

export interface IUser {
  id: string;
  name: string;
  email: string;
  userType: UserType;
  createdAt: Date;
  updatedAt: Date;
}
