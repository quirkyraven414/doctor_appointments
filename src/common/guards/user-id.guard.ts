import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { BUSINESS_CONSTANTS } from '../../constants/business-constants';
import { ERROR_MESSAGES } from '../../constants/error-messages';

@Injectable()
export class UserIdGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const userId = request.headers[BUSINESS_CONSTANTS.HEADER_USER_ID];

    if (!userId) {
      throw new UnauthorizedException(ERROR_MESSAGES.UNAUTHORIZED);
    }

    return true;
  }
}
