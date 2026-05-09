import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RankingController } from './ranking.controller';
import { RankingService } from './ranking.service';
import { User } from '../../entities/user.entity';
import { Record } from '../../entities/record.entity';
import { Checkin } from '../../entities/checkin.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Record, Checkin])],
  controllers: [RankingController],
  providers: [RankingService],
  exports: [RankingService],
})
export class RankingModule {}
