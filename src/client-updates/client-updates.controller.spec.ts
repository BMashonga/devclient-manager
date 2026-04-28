import { Test, TestingModule } from '@nestjs/testing';
import { ClientUpdatesController } from './client-updates.controller';

describe('ClientUpdatesController', () => {
  let controller: ClientUpdatesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ClientUpdatesController],
    }).compile();

    controller = module.get<ClientUpdatesController>(ClientUpdatesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
