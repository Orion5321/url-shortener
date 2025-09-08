import { Module } from '@nestjs/common';
import { ShortUrlsModule } from './short-urls/short-urls.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [],
      inject: [],
      useFactory: () => ({
        type: 'postgres',
        synchronize: true,
        port: 5432,
        username: 'postgres',
        password: '',
        host: 'localhost',
        autoLoadEntities: true,
        database: 'url-shortener',
      }),
    }),
    ShortUrlsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
