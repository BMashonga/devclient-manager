import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ProjectsService } from '../projects/projects.service';
import { User } from '../users/entities/user.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly tasksRepository: Repository<Task>,

    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,

    private readonly projectsService: ProjectsService,
  ) {}

  async create(createTaskDto: CreateTaskDto) {
    const project = await this.projectsService.findOne(createTaskDto.projectId);

    const assignedTo = await this.usersRepository.findOne({
      where: { id: createTaskDto.assignedToId },
    });

    if (!assignedTo) {
      throw new NotFoundException('Assigned developer not found');
    }

    const task = this.tasksRepository.create({
      title: createTaskDto.title,
      description: createTaskDto.description,
      status: createTaskDto.status,
      priority: createTaskDto.priority,
      dueDate: new Date(createTaskDto.dueDate),
      project,
      assignedTo,
    });

    return this.tasksRepository.save(task);
  }

  async findAll() {
    return this.tasksRepository.find({
      order: { id: 'DESC' },
    });
  }

  async findOne(id: number) {
    const task = await this.tasksRepository.findOne({
      where: { id },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return task;
  }

  async update(id: number, updateTaskDto: UpdateTaskDto) {
    const task = await this.findOne(id);

    if (updateTaskDto.projectId) {
      task.project = await this.projectsService.findOne(updateTaskDto.projectId);
    }

    if (updateTaskDto.assignedToId) {
      const assignedTo = await this.usersRepository.findOne({
        where: { id: updateTaskDto.assignedToId },
      });

      if (!assignedTo) {
        throw new NotFoundException('Assigned developer not found');
      }

      task.assignedTo = assignedTo;
    }

    if (updateTaskDto.title !== undefined) task.title = updateTaskDto.title;
    if (updateTaskDto.description !== undefined)
      task.description = updateTaskDto.description;
    if (updateTaskDto.status !== undefined) task.status = updateTaskDto.status;
    if (updateTaskDto.priority !== undefined)
      task.priority = updateTaskDto.priority;
    if (updateTaskDto.dueDate !== undefined)
      task.dueDate = new Date(updateTaskDto.dueDate);

    return this.tasksRepository.save(task);
  }
}