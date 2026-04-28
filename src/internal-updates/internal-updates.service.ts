import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ProjectsService } from '../projects/projects.service';
import { User } from '../users/entities/user.entity';
import { CreateInternalUpdateDto } from './dto/create-internal-update.dto';
import { InternalUpdate } from './entities/internal-update.entity';

@Injectable()
export class InternalUpdatesService {
  constructor(
    @InjectRepository(InternalUpdate)
    private readonly internalUpdatesRepository: Repository<InternalUpdate>,

    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,

    private readonly projectsService: ProjectsService,
  ) {}

  async create(createInternalUpdateDto: CreateInternalUpdateDto) {
    const project = await this.projectsService.findOne(
      createInternalUpdateDto.projectId,
    );

    const developer = await this.usersRepository.findOne({
      where: { id: createInternalUpdateDto.developerId },
    });

    if (!developer) {
      throw new NotFoundException('Developer not found');
    }

    const update = this.internalUpdatesRepository.create({
      content: createInternalUpdateDto.content,
      blocker: createInternalUpdateDto.blocker,
      project,
      developer,
    });

    return this.internalUpdatesRepository.save(update);
  }

  async findAll() {
    return this.internalUpdatesRepository.find({
      order: { id: 'DESC' },
    });
  }

  async findByProject(projectId: number) {
    const project = await this.projectsService.findOne(projectId);

    return this.internalUpdatesRepository.find({
      where: {
        project: {
          id: project.id,
        },
      },
      order: { id: 'DESC' },
    });
  }
}