import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';

import { CreateClientUpdateDto } from './dto/create-client-update.dto';
import { ClientUpdatesService } from './client-updates.service';

@Controller()
export class ClientUpdatesController {
  constructor(private readonly service: ClientUpdatesService) {}

  @Post('client-updates')
  create(@Body() dto: CreateClientUpdateDto) {
    return this.service.create(dto);
  }

  @Get('client-updates')
  findAll() {
    return this.service.findAll();
  }

  @Get('projects/:id/client-updates')
  findByProject(@Param('id', ParseIntPipe) id: number) {
    return this.service.findByProject(id);
  }
}