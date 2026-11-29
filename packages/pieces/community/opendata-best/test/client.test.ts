import { beforeEach, describe, expect, it, vi } from 'vitest';

const sendRequest = vi.fn();
// Errors raised from inside a vi.fn are reported as test failures by vitest, so failing
// requests go through this plain function instead.
let failWith: unknown = null;

vi.mock('@activepieces/pieces-common', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@activepieces/pieces-common')>();
  return {
    ...actual,
    httpClient: {
      sendRequest: async (...args: unknown[]) => {
        if (failWith) throw failWith;
        return sendRequest(...args);
      },
    },
  };
});

import { opendataBest } from '../src';
import { callTool, parseArguments, parseRpcBody, OpenDataError } from '../src/lib/common/client';

const live = process.env['OPENDATA_LIVE'] === '1';

describe('client', () => {
  beforeEach(() => {
    sendRequest.mockReset();
    failWith = null;
  });

  it('uses the keyless endpoint without a key and sends no Authorization header', async () => {
    sendRequest.mockResolvedValue({ status: 200, headers: {}, body: { jsonrpc: '2.0', id: 1, result: { structuredContent: { count: 1 } } } });
    await expect(callTool(undefined, 'search_sources', { query: 'amazon' })).resolves.toEqual({ count: 1 });
    const req = sendRequest.mock.calls[0][0];
    expect(req.url).toBe('https://ai.opendata.best/public/mcp');
    expect(req.headers['Authorization']).toBeUndefined();
    expect(req.body.params).toEqual({ name: 'search_sources', arguments: { query: 'amazon' } });
  });

  it('uses the authenticated endpoint with a bearer key', async () => {
    sendRequest.mockResolvedValue({ status: 200, headers: {}, body: { result: { structuredContent: { rows: [] } } } });
    await callTool({ secret_text: 'odk_x' }, 'run_extraction', {});
    const req = sendRequest.mock.calls[0][0];
    expect(req.url).toBe('https://ai.opendata.best/mcp');
    expect(req.headers['Authorization']).toBe('Bearer odk_x');
  });

  it('parses event-stream bodies', () => {
    const body = 'event: message\ndata: {"jsonrpc":"2.0","id":1,"result":{"structuredContent":{"ok":true}}}\n\n';
    expect(parseRpcBody(body)).toEqual({ jsonrpc: '2.0', id: 1, result: { structuredContent: { ok: true } } });
  });

  it('maps tool errors including nextOffset', async () => {
    sendRequest.mockResolvedValue({
      status: 200,
      headers: {},
      body: { result: { isError: true, structuredContent: { error: { code: 'offset_ahead', message: 'ahead', retryable: true, charged: false, nextOffset: 3 } } } },
    });
    const err = await callTool('odk_x', 'get_job_results', { jobId: 'j', offset: 9 }).catch((e) => e);
    expect(err).toBeInstanceOf(OpenDataError);
    expect(err.code).toBe('offset_ahead');
    expect(err.nextOffset).toBe(3);
  });

  it('maps HTTP 401 to authentication_required', async () => {
    failWith = Object.assign(new Error('Unauthorized'), { response: { status: 401 } });
    const err = await callTool('bad', 'get_account_usage', {}).catch((e) => e);
    expect(err).toBeInstanceOf(OpenDataError);
    expect(err.code).toBe('authentication_required');
  });

  it('validates arguments', () => {
    expect(parseArguments('{"query":"coffee"}')).toEqual({ query: 'coffee' });
    expect(parseArguments({ a: 1 })).toEqual({ a: 1 });
    expect(() => parseArguments('[1]')).toThrow(OpenDataError);
    expect(() => parseArguments('nope')).toThrow(OpenDataError);
  });
});

describe('piece', () => {
  it('registers the five actions', () => {
    expect(Object.keys(opendataBest.actions()).sort()).toEqual(
      ['describe_source', 'get_account_usage', 'get_job_results', 'run_extraction', 'search_sources'],
    );
  });
});

describe.skipIf(!live)('live keyless catalog', () => {
  it('searches and describes real sources', async () => {
    const actual = await vi.importActual<typeof import('@activepieces/pieces-common')>('@activepieces/pieces-common');
    sendRequest.mockImplementation((req) => actual.httpClient.sendRequest(req));
    const found = (await callTool(undefined, 'search_sources', { query: 'amazon', limit: 3 })) as { matches: { site: string }[] };
    expect(found.matches.some((m) => m.site === 'amazon-com')).toBe(true);
    const desc = (await callTool(undefined, 'describe_source', { site: 'indeed-com' })) as { endpoints: Record<string, unknown> };
    expect(Object.keys(desc.endpoints)).toContain('search');
    const err = await callTool('odk_invalid_test_key', 'get_account_usage', {}).catch((e) => e);
    expect(err.code).toBe('authentication_required');
  }, 60000);
});
