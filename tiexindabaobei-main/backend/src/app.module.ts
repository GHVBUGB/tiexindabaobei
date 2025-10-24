import { Module } from '@nestjs/common';
import { RedisModule } from './common/redis/redis.module';
import { OssModule } from './common/oss/oss.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [RedisModule, OssModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
