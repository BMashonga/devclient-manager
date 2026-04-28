import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ProjectsService } from '../projects/projects.service';
import { User } from '../users/entities/user.entity';
import { CreateClientUpdateDto } from './dto/create-client-update.dto';
import { ClientUpdate } from './entities/client-update.entity';

@Injectable()
export class ClientUpdatesService {
  constructor(
    @InjectRepository(ClientUpdate)
    private readonly repo: Repository<ClientUpdate>,

    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,

    private readonly projectsService: ProjectsService,
  ) {}

  async create(dto: CreateClientUpdateDto) {
    const project = await this.projectsService.findOne(dto.projectId);

    const projectManager = await this.usersRepository.findOne({
      where: { id: dto.projectManagerId },
    });

    if (!projectManager) {
      throw new NotFoundException('Project manager not found');
    }

    const update = this.repo.create({
      title: dto.title,
      content: dto.content,
      project,
      projectManager,
    });

    return this.repo.save(update);
  }

  async findAll() {
    return this.repo.find({
      order: { id: 'DESC' },
    });
  }

  async findByProject(projectId: number) {
    const project = await this.projectsService.findOne(projectId);

    return this.repo.find({
      where: {
        project: {
          id: project.id,
        },
      },
      order: { id: 'DESC' },
    });
  }
}