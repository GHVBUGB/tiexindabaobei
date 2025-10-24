import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

interface StandardResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
  timestamp: string;
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, StandardResponse<T>> {
  intercept(_context: ExecutionContext, next: CallHandler<T>): Observable<StandardResponse<T>> {
    return next.handle().pipe(
      map((data: any) => {
        // allow controllers to return { code, message, data } directly
        const isAlreadyStandard =
          data && typeof data === 'object' && 'code' in data && 'data' in data;

        if (isAlreadyStandard) {
          return {
            code: data.code ?? 0,
            message: data.message ?? 'OK',
            data: data.data,
            timestamp: new Date().toISOString(),
          };
        }

        return {
          code: 0,
          message: 'OK',
          data: data as T,
          timestamp: new Date().toISOString(),
        };
      }),
    );
  }
}


