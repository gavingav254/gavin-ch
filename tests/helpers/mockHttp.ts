import { EventEmitter } from 'node:events';
import type { ApiRequest, ApiResponse } from '../../server/lib/http';

export interface CapturedResponse {
  status: number;
  headers: Record<string, unknown>;
  body: unknown;
}

interface RequestOptions {
  method?: string;
  /** Already-parsed body, the shape serverless platforms hand over. */
  body?: unknown;
  ip?: string;
}

/** Minimal stand-in for an IncomingMessage: the handlers only read method, headers, body and socket. */
export function createRequest({ method = 'POST', body, ip = '203.0.113.1' }: RequestOptions = {}): ApiRequest {
  const request = new EventEmitter() as unknown as ApiRequest;
  request.method = method;
  request.headers = { 'x-forwarded-for': ip };
  request.body = body;
  (request as { socket?: { remoteAddress: string } }).socket = { remoteAddress: ip };
  return request;
}

export function createResponse(): { response: ApiResponse; captured: CapturedResponse } {
  const captured: CapturedResponse = { status: 0, headers: {}, body: null };

  const response = {
    writeHead(status: number, headers?: Record<string, unknown>) {
      captured.status = status;
      captured.headers = headers ?? {};
      return response;
    },
    end(payload?: string) {
      if (typeof payload !== 'string') return;
      try {
        captured.body = JSON.parse(payload);
      } catch {
        captured.body = payload;
      }
    },
  };

  return { response: response as unknown as ApiResponse, captured };
}

let ipCounter = 0;

/** Unique client address per call, so the module-level rate limiters do not leak between tests. */
export function nextIp(): string {
  ipCounter += 1;
  return `198.51.100.${ipCounter}`;
}
