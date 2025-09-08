import { Column, CreateDateColumn, PrimaryGeneratedColumn } from 'typeorm';

export class ShortUrl {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 2048, nullable: false })
  longUrl: string;

  @Column({ type: 'varchar', length: 2048, nullable: false, unique: true })
  shortCode: string;

  @Column({ type: 'int', nullable: false, default: 0 })
  clickCount: number;

  @CreateDateColumn()
  createdAt: Date;
}
