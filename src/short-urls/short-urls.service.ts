import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { nanoid } from 'nanoid';
import { Repository } from 'typeorm';
import { CreateShortUrl } from './dtos/create-short-url.dto';
import { ShortUrl } from './short-url.entity';

@Injectable()
export class ShortUrlsService {
  constructor(
    @InjectRepository(ShortUrl)
    private readonly shortUrlRepository: Repository<ShortUrl>,
  ) {}

  public async createShortUrl(
    createShortUrl: CreateShortUrl,
  ): Promise<ShortUrl> {
    const shortUrlCode = await this.generateUniqueCode();

    const shortUrl = this.shortUrlRepository.create({
      longUrl: createShortUrl.longUrl,
      shortCode: shortUrlCode,
      clickCount: 0,
    });

    return this.shortUrlRepository.save(shortUrl);
  }

  private async isShortUrlAvailable(shortUrlCode: string): Promise<boolean> {
    const shortUrl = await this.shortUrlRepository.findOneBy({
      shortCode: shortUrlCode,
    });
    return !shortUrl;
  }

  private async generateUniqueCode(): Promise<string> {
    let shortUrlCode: string;
    let isAvailable: boolean;

    do {
      shortUrlCode = nanoid(8);
      isAvailable = await this.isShortUrlAvailable(shortUrlCode);
    } while (!isAvailable);

    return shortUrlCode;
  }

  public async findByShortUrlCode(
    shortUrlCode: string,
  ): Promise<ShortUrl | null> {
    const shortUrl = await this.shortUrlRepository.findOneBy({
      shortCode: shortUrlCode,
    });
    if (!shortUrl) {
      return null;
    }

    return shortUrl;
  }

  public async incrementClickCount(shortUrlCode: string): Promise<void> {
    await this.shortUrlRepository.increment(
      { shortCode: shortUrlCode },
      'clickCount',
      1,
    );
  }
}
