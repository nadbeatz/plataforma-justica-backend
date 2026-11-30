import { Test } from '@nestjs/testing';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('reports the API as healthy', async () => {
    const moduleRef = await Test.createTestingModule({ controllers: [HealthController] }).compile();
    const result = moduleRef.get(HealthController).getHealth();
    expect(result.status).toBe('ok');
    expect(result.service).toBe('justica-api');
    expect(result.timestamp).toBeDefined();
  });
});
