import { Test, TestingModule } from '@nestjs/testing';
import { InternalUpdatesService } from './internal-updates.service';

describe('InternalUpdatesService', () => {
  let service: InternalUpdatesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [InternalUpdatesService],
    }).compile();

    service = module.get<InternalUpdatesService>(InternalUpdatesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
