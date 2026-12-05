import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LogApiInterceptor implements NestInterceptor {
     intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
          const req = context.switchToHttp().getRequest();

          const method = req.method;
          const ip = req.ip;
          const url = req.originalUrl;

          const mess = `${new Date().toLocaleString()} \t ${method} \t ${url} \t ${ip}`;

          const now = Date.now();

          return next.handle().pipe(tap(() => console.log(`${mess} - ${Date.now() - now}ms`)));
     }
}
