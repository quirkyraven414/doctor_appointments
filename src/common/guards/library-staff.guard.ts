import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Inject,
} from '@nestjs/common';
import { ERROR_MESSAGES } from '../../constants/error-messages';
import { USER_TYPES } from '../../constants/user-types';
import { BUSINESS_CONSTANTS } from '../../constants/business-constants';

@Injectable()
export class LibraryStaffGuard implements CanActivate {
  constructor(
    @Inject('USERS_REPOSITORY')
    private readonly usersRepository: any,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const userId = request.headers[BUSINESS_CONSTANTS.HEADER_USER_ID];

    const user = await this.usersRepository.findByPk(userId);

    if (!user || user.userType !== USER_TYPES.LIBRARY) {
      throw new ForbiddenException(ERROR_MESSAGES.FORBIDDEN);
    }

    request.user = user;
    return true;
  }
}
