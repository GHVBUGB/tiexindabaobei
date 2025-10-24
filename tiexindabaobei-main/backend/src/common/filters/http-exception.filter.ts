import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const isHttp = exception instanceof HttpException;
    const status = isHttp ? (exception as HttpException).getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const message = isHttp
      ? (exception as HttpException).message
      : 'Internal server error';

    const payload = {
      code: status,
      message,
      data: null,
      timestamp: new Date().toISOString(),
      path: request?.url,
      method: request?.method,
    };

    // structured log
    this.logger.error({
      ...payload,
      stack: isHttp ? undefined : (exception as any)?.stack,
    });

    response.status(status).json(payload);
  }
}


