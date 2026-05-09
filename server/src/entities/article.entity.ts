import { Entity, Column, PrimaryGeneratedColumn, UpdateDateColumn, CreateDateColumn } from 'typeorm';

@Entity('articles')
export class Article {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 256 })
  title: string;

  @Column({ nullable: true, length: 256 })
  titleCn: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ nullable: true, type: 'text' })
  summary: string;

  @Column({ nullable: true })
  wordCount: number;

  @Column({ nullable: true })
  readingTime: number;

  @Column({ nullable: true, length: 32 })
  difficulty: string;

  @Column({ nullable: true, length: 64 })
  category: string;

  @Column({ nullable: true, type: 'jsonb' })
  tags: any;

  @Column({ nullable: true, length: 512 })
  coverImage: string;

  @Column({ nullable: true, length: 512 })
  audioUrl: string;

  @Column({ nullable: true, length: 128 })
  source: string;

  @Column({ default: false })
  isFeatured: boolean;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
