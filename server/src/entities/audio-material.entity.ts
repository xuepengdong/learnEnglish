import { Entity, Column, PrimaryGeneratedColumn, UpdateDateColumn, CreateDateColumn } from 'typeorm';

@Entity('audio_materials')
export class AudioMaterial {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 256 })
  title: string;

  @Column({ nullable: true, length: 256 })
  titleCn: string;

  @Column({ nullable: true, type: 'text' })
  content: string;

  @Column({ length: 512 })
  audioUrl: string;

  @Column({ nullable: true })
  duration: number;

  @Column({ nullable: true, type: 'text' })
  transcript: string;

  @Column({ nullable: true, length: 32 })
  difficulty: string;

  @Column({ nullable: true, length: 64 })
  category: string;

  @Column({ nullable: true, type: 'jsonb' })
  tags: any;

  @Column({ default: false })
  isFeatured: boolean;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: 0 })
  playCount: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
