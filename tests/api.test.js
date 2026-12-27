import test from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/chat.js';

function makeResponse() {
  return {
    statusCode: 200,
    headers: {},
    body: undefined,
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.statusCode = code; return this; },
    json(value) { this.body = value; return this; }
  };
}

async function invoke(req) {
  const res = makeResponse();
  await handler(req, res);
  return res;
}

test('rejects methods other than POST', async () => {
  const res = await invoke({ method: 'GET', headers: { 'x-forwarded-for': 'test-get' } });
  assert.equal(res.statusCode, 405);
  assert.equal(res.body.error, 'Method not allowed.');
});

test('returns a clear setup error when the API key is missing', async () => {
  const previous = process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;
  try {
    const res = await invoke({ method: 'POST', headers: { 'x-forwarded-for': 'test-no-key' }, body: { messages: [{ role: 'user', content: 'Hello' }] } });
    assert.equal(res.statusCode, 503);
    assert.match(res.body.error, /not configured/i);
  } finally {
    if (previous === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = previous;
  }
});

test('rejects an invalid messages payload', async () => {
  const previous = process.env.OPENAI_API_KEY;
  process.env.OPENAI_API_KEY = 'test-key';
  try {
    const res = await invoke({ method: 'POST', headers: { 'x-forwarded-for': 'test-invalid-body' }, body: { messages: 'not-an-array' } });
    assert.equal(res.statusCode, 400);
    assert.match(res.body.error, /valid chat message/i);
  } finally {
    if (previous === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = previous;
  }
});

test('returns the assistant reply from a successful provider response', async () => {
  const previousKey = process.env.OPENAI_API_KEY;
  const previousFetch = globalThis.fetch;
  process.env.OPENAI_API_KEY = 'test-key';
  globalThis.fetch = async (url, options) => {
    assert.equal(url, 'https://api.openai.com/v1/chat/completions');
    assert.match(options.headers.Authorization, /^Bearer test-key$/);
    return { ok: true, status: 200, json: async () => ({ choices: [{ message: { content: 'A mocked study answer.' } }] }) };
  };
  try {
    const res = await invoke({ method: 'POST', headers: { 'x-forwarded-for': 'test-success' }, body: { messages: [{ role: 'user', content: 'Explain photosynthesis.' }] } });
    assert.equal(res.statusCode, 200);
    assert.equal(res.body.reply, 'A mocked study answer.');
  } finally {
    globalThis.fetch = previousFetch;
    if (previousKey === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = previousKey;
  }
});
