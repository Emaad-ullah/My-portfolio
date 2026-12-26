import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { projects, services } from '../../shared/content.js';

test('Vercel serves the read-only portfolio without a configured database', async () => {
  process.env.MONGODB_URI = '';
  const { default: app } = await import('../src/vercel.js');
  for (const [route, data] of Object.entries({ projects, services })) {
    const response = await request(app)
      .get('/api/' + route)
      .expect(200);
    assert.equal(response.headers['x-portfolio-source'], 'bundled');
    assert.deepEqual(response.body.data, data);
  }
  const health = await request(app).get('/api/health').expect(200);
  assert.equal(health.body.database, 'unconfigured');
  await request(app).post('/api/projects').send(projects[0]).expect(404);
});
