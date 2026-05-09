import { DataSource } from 'typeorm';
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

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_DATABASE || 'postgres',
  synchronize: true,
  logging: false,
  entities: [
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
  ],
  migrations: [],
  subscribers: [],
});
