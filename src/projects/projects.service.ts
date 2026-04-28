import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Role } from '../common/enums/role.enum';
import { ClientsService } from '../clients/clients.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { Project } from './entities/project.entity';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private readonly projectsRepository: Repository<Project>,
    private readonly clientsService: ClientsService,
  ) {}

  async create(createProjectDto: CreateProjectDto) {
    const client = await this.clientsService.findOne(
      createProjectDto.clientId,
    );

    const project = this.projectsRepository.create({
      title: createProjectDto.title,
      description: createProjectDto.description,
      deadline: new Date(createProjectDto.deadline),
      status: createProjectDto.status,
      client,
    });

    return this.projectsRepository.save(project);
  }

  async findAll(currentUser: any) {
    // CLIENT → only their projects
    if (currentUser.role === Role.CLIENT) {
      return this.projectsRepository.find({
        where: {
          client: {
            id: currentUser.userId,
          },
        },
        order: { id: 'DESC' },
      });
    }

    // others → everything
    return this.projectsRepository.find({
      order: { id: 'DESC' },
    });
  }

  async findOne(id: number) {
    const project = await this.projectsRepository.findOne({
      where: { id },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  async update(id: number, updateProjectDto: UpdateProjectDto) {
    const project = await this.findOne(id);

    if (updateProjectDto.clientId) {
      project.client = await this.clientsService.findOne(
        updateProjectDto.clientId,
      );
    }

    if (updateProjectDto.title !== undefined)
      project.title = updateProjectDto.title;
    if (updateProjectDto.description !== undefined)
      project.description = updateProjectDto.description;
    if (updateProjectDto.deadline !== undefined)
      project.deadline = new Date(updateProjectDto.deadline);
    if (updateProjectDto.status !== undefined)
      project.status = updateProjectDto.status;

    return this.projectsRepository.save(project);
  }
}