import { IsNotEmpty, IsUrl, MaxLength } from 'class-validator';

export class CreateShortUrl {
  @IsUrl({ allow_fragments: true, require_protocol: false })
  @IsNotEmpty()
  @MaxLength(2048)
  longUrl: string;
}
