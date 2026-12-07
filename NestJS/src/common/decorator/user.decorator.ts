import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export type AuthUser = {
     id: number;
     avatar: null | string;
     createdAt: string;
     email: string;
     fullName: string;
     googleId: null | string;
     password?: null | string;
     totpSecret: null;
     updatedAt: string;
};

export const User = createParamDecorator((data: unknown, ctx: ExecutionContext) => {
     const request = ctx.switchToHttp().getRequest();
     return request.user;
});
