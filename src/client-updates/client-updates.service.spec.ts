import { Test, TestingModule } from '@nestjs/testing';
import { ClientUpdatesService } from './client-updates.service';

describe('ClientUpdatesService', () => {
  let service: ClientUpdatesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ClientUpdatesService],
    }).compile();

    service = module.get<ClientUpdatesService>(ClientUpdatesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
