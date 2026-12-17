/**
 * Minimal zero-dependency Streamable HTTP MCP client for https://www.kavel.ai/api/mcp.
 * Supports tools/list and tools/call (find_kavel_tool, generate_kavel_image,
 * check_kavel_generation, get_kavel_balance).
 */

export const DEFAULT_MCP_ENDPOINT = 'https://www.kavel.ai/api/mcp';

export function buildRpcEnvelope(method, params = {}, id = 1) {
  return {
    jsonrpc: '2.0',
    id,
    method,
    params,
  };
}

export async function callKavelMcp({
  endpoint = DEFAULT_MCP_ENDPOINT,
  method = 'tools/list',
  params = {},
  apiKey = process.env.KAVEL_API_KEY,
  fetchImpl = globalThis.fetch,
} = {}) {
  if (typeof fetchImpl !== 'function') {
    throw new Error('fetch implementation is required');
  }
  const headers = {
    'content-type': 'application/json',
    accept: 'application/json, text/event-stream',
  };
  if (apiKey) {
    headers.authorization = `Bearer ${apiKey}`;
  }
  const res = await fetchImpl(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify(buildRpcEnvelope(method, params)),
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`MCP HTTP ${res.status}: ${text.slice(0, 240)}`);
  }
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}
