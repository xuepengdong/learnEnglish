import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LearningController } from './learning.controller';
import { LearningService } from './learning.service';
import { Word } from '../../entities/word.entity';
import { Article } from '../../entities/article.entity';
import { AudioMaterial } from '../../entities/audio-material.entity';
import { Record } from '../../entities/record.entity';
import { CheckinModule } from '../checkin/checkin.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Word, Article, AudioMaterial, Record]),
    CheckinModule,
  ],
  controllers: [LearningController],
  providers: [LearningService],
  exports: [LearningService],
})
export class LearningModule {}
