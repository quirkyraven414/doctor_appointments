import { IBaseRepository } from '../../common/interfaces/base-repository.interface';
import { User } from '../models/user.model';

export interface IUsersRepository extends IBaseRepository<User> {
  findByEmail(email: string): Promise<User | null>;
}
