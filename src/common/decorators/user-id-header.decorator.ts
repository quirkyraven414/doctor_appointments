import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { BUSINESS_CONSTANTS } from '../../constants/business-constants';

export const UserId = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.headers[BUSINESS_CONSTANTS.HEADER_USER_ID] as string;
  },
);
