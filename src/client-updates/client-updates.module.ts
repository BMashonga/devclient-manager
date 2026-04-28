import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ProjectsModule } from '../projects/projects.module';
import { User } from '../users/entities/user.entity';
import { ClientUpdate } from './entities/client-update.entity';
import { ClientUpdatesController } from './client-updates.controller';
import { ClientUpdatesService } from './client-updates.service';

@Module({
  imports: [TypeOrmModule.forFeature([ClientUpdate, User]), ProjectsModule],
  controllers: [ClientUpdatesController],
  providers: [ClientUpdatesService],
})
export class ClientUpdatesModule {}