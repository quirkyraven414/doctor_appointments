import { Injectable, Inject } from '@nestjs/common';
import { User } from './models/user.model';
import { IUsersRepository } from './interfaces/users-repository.interface';

@Injectable()
export class UsersRepository implements IUsersRepository {
  constructor(
    @Inject('USERS_REPOSITORY')
    private readonly userModel: typeof User,
  ) {}

  async findAll(): Promise<User[]> {
    return this.userModel.findAll();
  }

  async findByPk(id: string): Promise<User | null> {
    return this.userModel.findByPk(id);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userModel.findOne({ where: { email } });
  }

  async create(data: Partial<User>): Promise<User> {
    return this.userModel.create(data as any);
  }

  async update(id: string, data: Partial<User>): Promise<User | null> {
    const user = await this.findByPk(id);
    if (!user) {
      return null;
    }
    await user.update(data);
    return user;
  }

  async delete(id: string): Promise<boolean> {
    const user = await this.findByPk(id);
    if (!user) {
      return false;
    }
    await user.destroy();
    return true;
  }
}
