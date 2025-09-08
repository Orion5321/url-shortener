import { Module } from '@nestjs/common';
import { ShortUrlsController } from './short-urls.controller';
import { ShortUrlsService } from './short-urls.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ShortUrl } from './short-url.entity';

@Module({
  controllers: [ShortUrlsController],
  providers: [ShortUrlsService],
  imports: [TypeOrmModule.forFeature([ShortUrl])],
})
export class ShortUrlsModule {}
