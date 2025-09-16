/**
 * 跨浏览器 fetch 兼容层
 */

interface FetchOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers?: Record<string, string>;
  body?: string;
  credentials?: 'include' | 'same-origin' | 'omit';
  timeout?: number;
}

interface FetchResponse {
  ok: boolean;
  status: number;
  statusText: string;
  headers: Record<string, string>;
  text(): Promise<string>;
  json(): Promise<any>;
  blob(): Promise<Blob>;
}

export class FetchError extends Error {
  constructor(
    message: string,
    public status: number,
    public response: FetchResponse
  ) {
    super(message);
    this.name = 'FetchError';
  }
}

function createResponse(xhr: XMLHttpRequest): FetchResponse {
  const headers: Record<string, string> = {};
  const headerLines = xhr.getAllResponseHeaders().split('\r\n');

  headerLines.forEach(line => {
    const [key, value] = line.split(': ');
    if (key && value) {
      headers[key.toLowerCase()] = value;
    }
  });

  return {
    ok: xhr.status >= 200 && xhr.status < 300,
    status: xhr.status,
    statusText: xhr.statusText,
    headers,
    text: () => Promise.resolve(xhr.responseText),
    json: () => {
      try {
        return Promise.resolve(JSON.parse(xhr.responseText));
      } catch (error) {
        return Promise.reject(new Error('Invalid JSON response'));
      }
    },
    blob: () => Promise.resolve(new Blob([xhr.response]))
  };
}

export function fetch(url: string, options: FetchOptions = {}): Promise<FetchResponse> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const method = options.method || 'GET';

    xhr.open(method, url, true);

    // 设置请求头
    if (options.headers) {
      Object.entries(options.headers).forEach(([key, value]) => {
        xhr.setRequestHeader(key, value);
      });
    }

    // 设置凭据
    if (options.credentials) {
      xhr.withCredentials = options.credentials === 'include';
    }

    // 超时处理
    const timeout = options.timeout || 30000;
    xhr.timeout = timeout;

    xhr.ontimeout = () => {
      reject(new FetchError('Request timeout', 408, createResponse(xhr)));
    };

    xhr.onerror = () => {
      reject(new FetchError('Network error', 0, createResponse(xhr)));
    };

    xhr.onload = () => {
      const response = createResponse(xhr);
      if (response.ok) {
        resolve(response);
      } else {
        reject(new FetchError(`HTTP ${xhr.status}: ${xhr.statusText}`, xhr.status, response));
      }
    };

    xhr.send(options.body || null);
  });
}

export async function getJSON(url: string, options: FetchOptions = {}): Promise<any> {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Accept': 'application/json',
      ...options.headers
    }
  });
  return response.json();
}

export async function postJSON(url: string, data: any, options: FetchOptions = {}): Promise<any> {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...options.headers
    },
    body: JSON.stringify(data),
    ...options
  });
  return response.json();
}

export function createCORSRequest(method: string, url: string): XMLHttpRequest {
  const xhr = new XMLHttpRequest();

  if ('withCredentials' in xhr) {
    xhr.open(method, url, true);
  }

  return xhr;
}

export function isCORSsupported(): boolean {
  return 'withCredentials' in new XMLHttpRequest();
}