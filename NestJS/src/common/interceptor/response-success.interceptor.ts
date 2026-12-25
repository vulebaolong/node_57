import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable, tap } from 'rxjs';

@Injectable()
export class ResponseSucccessInterceptor implements NestInterceptor {
     intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
          // console.log('context.getType()', context.getType());

          if (context.getType() != 'http') return next.handle();

          const res = context.switchToHttp().getResponse();
          return next.handle().pipe(
               map((data) => {
                    return {
                         status: 'success',
                         statusCode: res.statusCode,
                         data: data,
                    };
               }),
          );
     }
}
