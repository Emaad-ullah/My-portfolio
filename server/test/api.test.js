import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { app } from '../src/app.js';
import { Project, Service } from '../src/models/content.js';
import { projects, services } from '../../shared/content.js';
test('API reports database unavailability without leaking internals', async () => {
  for (const route of ['projects', 'services', 'health']) {
    const res = await request(app).get(`/api/${route}`);
    assert.equal(res.status, 503);
    assert.equal(res.headers['x-powered-by'], undefined);
  }
});
test('Unknown routes return JSON 404; public writes are disabled', async () => {
  assert.equal((await request(app).get('/api/missing')).status, 404);
  assert.equal((await request(app).post('/api/projects').send(projects[0])).status, 404);
});
test('Malformed JSON returns a safe 400', async () => {
  const res = await request(app)
    .post('/api/projects')
    .set('Content-Type', 'application/json')
    .send('{oops');
  assert.equal(res.status, 400);
  assert.deepEqual(res.body, { error: 'Invalid JSON' });
});
test('Seed content satisfies MongoDB schemas', async () => {
  for (const p of projects) await new Project(p).validate();
  for (const s of services) await new Service(s).validate();
});
test('Rejects unsafe project URLs and missing content', async () => {
  await assert.rejects(new Project({ ...projects[0], url: 'javascript:alert(1)' }).validate());
  await assert.rejects(new Service({ title: 'Incomplete' }).validate());
});
test('Rejects project covers outside the portfolio collection', async () => {
  await assert.rejects(new Project({ ...projects[0], cover: 'unknown' }).validate(), /cover/);
});
