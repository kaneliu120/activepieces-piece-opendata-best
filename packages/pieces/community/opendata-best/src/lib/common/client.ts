import { httpClient, HttpMethod } from '@activepieces/pieces-common';

export const OPENDATA_BASE_URL = 'https://ai.opendata.best';
const PROTOCOL_VERSION = '2025-06-18';

export class OpenDataError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly retryable = false,
    public readonly charged = false,
    public readonly nextOffset?: number,
  ) {
    super(message);
    this.name = 'OpenDataError';
  }
}

type JsonRecord = Record<string, unknown>;

export function parseRpcBody(body: unknown): JsonRecord {
  if (body && typeof body === 'object') {
    return body as JsonRecord;
  }
  const text = typeof body === 'string' ? body : '';
  let last: JsonRecord | undefined;
  for (const line of text.split(/\r?\n/)) {
    if (!line.startsWith('data:')) continue;
    const chunk = line.slice(5).trim();
    if (!chunk) continue;
    try {
      const msg = JSON.parse(chunk) as JsonRecord;
      if ('result' in msg || 'error' in msg) last = msg;
    } catch {
      // keep-alive or partial event
    }
  }
  if (!last) {
    try {
      last = JSON.parse(text) as JsonRecord;
    } catch {
      throw new OpenDataError('OpenData Shop returned a response that is not JSON.', 'bad_response', true);
    }
  }
  return last;
}

function toolPayload(result: JsonRecord): unknown {
  if (result['structuredContent'] !== undefined) return result['structuredContent'];
  const content = (result['content'] as JsonRecord[] | undefined) ?? [];
  for (const block of content) {
    if (block['type'] === 'text') {
      try {
        return JSON.parse(String(block['text'] ?? ''));
      } catch {
        return { text: block['text'] };
      }
    }
  }
  return {};
}

/**
 * Calls one OpenData Shop MCP tool over JSON-RPC. Without an API key the keyless catalog
 * endpoint is used, which serves search_sources and describe_source only.
 */
export type ApiKeyValue = string | { secret_text?: string } | undefined;

export async function callTool(apiKey: ApiKeyValue, name: string, args: JsonRecord): Promise<unknown> {
  // Connection values arrive as a plain string in auth validation and as { secret_text } in actions.
  const key = (typeof apiKey === 'string' ? apiKey : apiKey?.secret_text ?? '').trim();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
    'MCP-Protocol-Version': PROTOCOL_VERSION,
  };
  if (key) headers['Authorization'] = `Bearer ${key}`;

  let response;
  try {
    response = await httpClient.sendRequest({
      method: HttpMethod.POST,
      url: `${OPENDATA_BASE_URL}${key ? '/mcp' : '/public/mcp'}`,
      headers,
      body: { jsonrpc: '2.0', id: Date.now(), method: 'tools/call', params: { name, arguments: args } },
      timeout: 240000,
    });
  } catch (e) {
    const status = (e as { response?: { status?: number } }).response?.status;
    if (status === 401 || status === 403) {
      throw new OpenDataError('OpenData Shop rejected the API key. Check it or create a new one at https://shop.opendata.best/pages/account/ai.', 'authentication_required');
    }
    if (status === 429) {
      throw new OpenDataError('OpenData Shop rate limit reached. Wait a moment and retry.', 'rate_limited', true);
    }
    throw new OpenDataError(`Could not reach OpenData Shop${status ? ` (HTTP ${status})` : ''}.`, 'network_error', true);
  }

  const msg = parseRpcBody(response.body);
  if (msg['error']) {
    const err = msg['error'] as JsonRecord;
    throw new OpenDataError(String(err['message'] ?? 'Request failed.'), String(err['code'] ?? 'rpc_error'));
  }
  const result = (msg['result'] as JsonRecord | undefined) ?? {};
  const data = toolPayload(result);
  if (result['isError']) {
    const err = ((data as JsonRecord)?.['error'] as JsonRecord | undefined) ?? { message: 'The tool call failed.' };
    const nextOffset = typeof err['nextOffset'] === 'number' ? (err['nextOffset'] as number) : undefined;
    throw new OpenDataError(
      String(err['message'] ?? 'The tool call failed.'),
      String(err['code'] ?? 'tool_error'),
      Boolean(err['retryable']),
      Boolean(err['charged']),
      nextOffset,
    );
  }
  return data;
}

export function parseArguments(raw: unknown): JsonRecord {
  if (raw === undefined || raw === null || raw === '') return {};
  let value = raw;
  if (typeof raw === 'string') {
    try {
      value = JSON.parse(raw);
    } catch {
      throw new OpenDataError('Arguments must be a JSON object, for example {"keywords": ["usb hub"], "market": "US"}.', 'invalid_input');
    }
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new OpenDataError('Arguments must be a JSON object, not a list or a single value.', 'invalid_input');
  }
  return value as JsonRecord;
}
