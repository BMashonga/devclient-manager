import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';

import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { CreateInternalUpdateDto } from './dto/create-internal-update.dto';
import { InternalUpdatesService } from './internal-updates.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class InternalUpdatesController {
  constructor(private readonly internalUpdatesService: InternalUpdatesService) {}

  @Roles(Role.DEVELOPER, Role.PROJECT_MANAGER, Role.ADMINISTRATOR)
  @Post('internal-updates')
  create(@Body() createInternalUpdateDto: CreateInternalUpdateDto) {
    return this.internalUpdatesService.create(createInternalUpdateDto);
  }

  @Roles(Role.PROJECT_MANAGER, Role.ADMINISTRATOR)
  @Get('internal-updates')
  findAll() {
    return this.internalUpdatesService.findAll();
  }

  @Roles(Role.PROJECT_MANAGER, Role.ADMINISTRATOR)
  @Get('projects/:id/internal-updates')
  findByProject(@Param('id', ParseIntPipe) id: number) {
    return this.internalUpdatesService.findByProject(id);
  }
}