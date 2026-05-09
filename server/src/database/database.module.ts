import { Module, Global } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppDataSource } from '../database/data-source';
import { User } from '../entities/user.entity';
import { Level } from '../entities/level.entity';
import { Checkin } from '../entities/checkin.entity';
import { Record } from '../entities/record.entity';
import { Badge } from '../entities/badge.entity';
import { UserBadge } from '../entities/user-badge.entity';
import { DailyReward } from '../entities/daily-reward.entity';
import { Word } from '../entities/word.entity';
import { Article } from '../entities/article.entity';
import { AudioMaterial } from '../entities/audio-material.entity';

@Global()
@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: async () => ({
        type: 'postgres',
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT || '5432'),
        username: process.env.DB_USERNAME || 'postgres',
        password: process.env.DB_PASSWORD || 'postgres',
        database: process.env.DB_DATABASE || 'english_learning',
        entities: [User, Level, Checkin, Record, Badge, UserBadge, DailyReward, Word, Article, AudioMaterial],
        synchronize: true,
        logging: false,
      }),
    }),
    TypeOrmModule.forFeature([
      User,
      Level,
      Checkin,
      Record,
      Badge,
      UserBadge,
      DailyReward,
      Word,
      Article,
      AudioMaterial,
    ]),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
