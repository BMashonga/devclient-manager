import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ProjectsModule } from '../projects/projects.module';
import { User } from '../users/entities/user.entity';
import { InternalUpdate } from './entities/internal-update.entity';
import { InternalUpdatesController } from './internal-updates.controller';
import { InternalUpdatesService } from './internal-updates.service';

@Module({
  imports: [TypeOrmModule.forFeature([InternalUpdate, User]), ProjectsModule],
  controllers: [InternalUpdatesController],
  providers: [InternalUpdatesService],
  exports: [InternalUpdatesService],
})
export class InternalUpdatesModule {}