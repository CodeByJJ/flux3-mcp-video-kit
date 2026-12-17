import test from 'node:test';
import assert from 'node:assert/strict';
import { compileFlux3Prompt, validateBeatSheet } from '../src/index.mjs';
import { buildRpcEnvelope, callKavelMcp, DEFAULT_MCP_ENDPOINT } from '../src/mcp-client.mjs';

test('validateBeatSheet enforces non-overlapping timestamps within 20s ceiling', () => {
  const ok = validateBeatSheet([
    { startSec: 0, endSec: 6, visual: 'establishing shot' },
    { startSec: 6, endSec: 20, visual: 'dialogue close-up', dialogue: 'Ready.' },
  ], 20);
  assert.equal(ok.coveredSec, 20);
  assert.equal(ok.beats.length, 2);

  assert.throws(() => validateBeatSheet([{ startSec: 0, endSec: 25, visual: 'too long' }], 20));
  assert.throws(() => validateBeatSheet([
    { startSec: 0, endSec: 8, visual: 'a' },
    { startSec: 6, endSec: 12, visual: 'overlap' },
  ], 15));
});

test('compileFlux3Prompt builds 1080p shot prompt and valid MCP request', () => {
  const out = compileFlux3Prompt({
    title: 'Harbor Fog Departure',
    resolution: '1080p',
    aspectRatio: '16:9',
    durationSec: 12,
    beats: [
      { startSec: 0, endSec: 6, camera: 'wide tracking', visual: 'ferry horn echoes across misty dock', audioCue: 'low foghorn' },
      { startSec: 6, endSec: 12, camera: 'close-up', visual: 'deckhand uncoils mooring line', dialogue: 'Cast off bow line!', audioCue: 'rope creak' },
    ],
  });
  assert.equal(out.model, 'FLUX 3');
  assert.match(out.prompt, /Cast off bow line!/);
  assert.equal(out.mcpRequest.endpoint, DEFAULT_MCP_ENDPOINT);
  assert.equal(out.mcpRequest.params.name, 'find_kavel_tool');
});

test('callKavelMcp sends JSON-RPC 2.0 Streamable HTTP envelope', async () => {
  let captured = null;
  const mockFetch = async (url, init) => {
    captured = { url, init };
    return { ok: true, status: 200, text: async () => JSON.stringify({ jsonrpc: '2.0', id: 1, result: { tools: [] } }) };
  };
  const env = buildRpcEnvelope('tools/list');
  assert.equal(env.jsonrpc, '2.0');
  const res = await callKavelMcp({ fetchImpl: mockFetch });
  assert.equal(captured.url, DEFAULT_MCP_ENDPOINT);
  assert.equal(res.jsonrpc, '2.0');
});
