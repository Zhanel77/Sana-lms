export class HttpError extends Error {
  status: number;
  payload: unknown;

  constructor(status: number, message: string, payload?: unknown) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.payload = payload;
  }
}

type HttpMethod = "GET" | "POST" | "PATCH" | "DELETE";

type RequestOptions = {
  body?: unknown;
  headers?: HeadersInit;
  method?: HttpMethod;
};

<<<<<<< HEAD
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

=======
>>>>>>> feat/contracts-suppliers-actions
async function parseJsonSafely(response: Response): Promise<unknown> {
  const text = await response.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const response = await fetch(url, {
    method: options.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    cache: "no-store",
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });

  const payload = await parseJsonSafely(response);

  if (!response.ok) {
    const message =
      typeof payload === "object" &&
      payload !== null &&
      "message" in payload &&
      typeof payload.message === "string"
        ? payload.message
        : `Request failed with status ${response.status}`;

    throw new HttpError(response.status, message, payload);
  }

  return payload as T;
}

export const httpClient = {
  get<T>(url: string, options?: Omit<RequestOptions, "body" | "method">) {
    return request<T>(url, { ...options, method: "GET" });
  },
<<<<<<< HEAD
  post<T>(
    url: string,
    body?: unknown,
    options?: Omit<RequestOptions, "body" | "method">,
  ) {
    return request<T>(url, { ...options, method: "POST", body });
  },
  patch<T>(
    url: string,
    body?: unknown,
    options?: Omit<RequestOptions, "body" | "method">,
  ) {
=======
  post<T>(url: string, body?: unknown, options?: Omit<RequestOptions, "body" | "method">) {
    return request<T>(url, { ...options, method: "POST", body });
  },
  patch<T>(url: string, body?: unknown, options?: Omit<RequestOptions, "body" | "method">) {
>>>>>>> feat/contracts-suppliers-actions
    return request<T>(url, { ...options, method: "PATCH", body });
  },
  delete<T>(url: string, options?: Omit<RequestOptions, "body" | "method">) {
    return request<T>(url, { ...options, method: "DELETE" });
  },
};
<<<<<<< HEAD

function authRequest<T>(
  url: string,
  accessToken: string,
  options: RequestOptions = {},
): Promise<T> {
  return request<T>(`${API_BASE_URL}${url}`, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${accessToken}`,
    },
  });
}

export const authHttpClient = {
  get<T>(
    url: string,
    accessToken: string,
    options?: Omit<RequestOptions, "body" | "method">,
  ) {
    return authRequest<T>(url, accessToken, { ...options, method: "GET" });
  },
  post<T>(
    url: string,
    accessToken: string,
    body?: unknown,
    options?: Omit<RequestOptions, "body" | "method">,
  ) {
    return authRequest<T>(url, accessToken, { ...options, method: "POST", body });
  },
  patch<T>(
    url: string,
    accessToken: string,
    body?: unknown,
    options?: Omit<RequestOptions, "body" | "method">,
  ) {
    return authRequest<T>(url, accessToken, { ...options, method: "PATCH", body });
  },
  delete<T>(
    url: string,
    accessToken: string,
    options?: Omit<RequestOptions, "body" | "method">,
  ) {
    return authRequest<T>(url, accessToken, { ...options, method: "DELETE" });
  },
};
=======
>>>>>>> feat/contracts-suppliers-actions
