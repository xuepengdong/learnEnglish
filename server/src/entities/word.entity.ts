import { Entity, Column, PrimaryGeneratedColumn, UpdateDateColumn, CreateDateColumn } from 'typeorm';

@Entity('words')
export class Word {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 128 })
  word: string;

  @Column({ nullable: true, length: 128 })
  phoneticUk: string;

  @Column({ nullable: true, length: 128 })
  phoneticUs: string;

  @Column({ nullable: true, length: 512 })
  phoneticAudioUk: string;

  @Column({ nullable: true, length: 512 })
  phoneticAudioUs: string;

  @Column({ nullable: true, type: 'text' })
  definition: string;

  @Column({ nullable: true, type: 'text' })
  definitionCn: string;

  @Column({ nullable: true, type: 'jsonb' })
  examples: any;

  @Column({ default: 1 })
  difficulty: number;

  @Column({ nullable: true, length: 32 })
  wordLevel: string;

  @Column({ nullable: true, type: 'jsonb' })
  tags: any;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
