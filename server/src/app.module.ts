import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { UsersModule } from './modules/users/users.module';
import { CheckinModule } from './modules/checkin/checkin.module';
import { LearningModule } from './modules/learning/learning.module';
import { RankingModule } from './modules/ranking/ranking.module';
import { AiModule } from './modules/ai/ai.module';

@Module({
  imports: [
    DatabaseModule,
    UsersModule,
    CheckinModule,
    LearningModule,
    RankingModule,
    AiModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
