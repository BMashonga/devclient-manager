import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateClientDto } from './dto/create-client.dto';
import { Client } from './entities/client.entity';

@Injectable()
export class ClientsService {
  constructor(
    @InjectRepository(Client)
    private readonly clientRepo: Repository<Client>,
  ) {}

  async create(dto: CreateClientDto) {
    const client = this.clientRepo.create(dto);
    return this.clientRepo.save(client);
  }

  async findAll() {
    return this.clientRepo.find({
      order: { id: 'DESC' },
    });
  }

  async findOne(id: number) {
    const client = await this.clientRepo.findOne({ where: { id } });

    if (!client) {
      throw new NotFoundException('Client not found');
    }

    return client;
  }
}