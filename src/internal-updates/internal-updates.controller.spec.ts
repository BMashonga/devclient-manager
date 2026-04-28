import { Test, TestingModule } from '@nestjs/testing';
import { InternalUpdatesController } from './internal-updates.controller';

describe('InternalUpdatesController', () => {
  let controller: InternalUpdatesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [InternalUpdatesController],
    }).compile();

    controller = module.get<InternalUpdatesController>(InternalUpdatesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
