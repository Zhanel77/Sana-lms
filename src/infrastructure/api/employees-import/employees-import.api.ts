"use client";

import { getSession } from "next-auth/react";

import { formatEmployeeImportMessage } from "./employee-import-error-message";

export { formatEmployeeImportMessage };

const encoreApiUrl =
  process.env.NEXT_PUBLIC_ENCORE_API_URL || "http://127.0.0.1:4000";

export type ImportEmployeesResponse = {
  imported_count: number;
  message: string;
};

export type UploadEmployeeRow = {
  birth_date?: string | null;
  department?: string | null;
  direction?: string | null;
  dzo_name: string;
  email: string;
  errors: string[];
  full_name: string;
  include: boolean;
  internal_phone?: string | null;
  is_valid: boolean;
  position?: string | null;
  row_number: number;
  short_name?: string | null;
  user_id?: string | null;
};

export type UploadEmployeesResponse = {
  errors: string[];
  invalid_rows: number;
  is_valid: boolean;
  rows: UploadEmployeeRow[];
  total_rows: number;
  valid_rows: number;
};

type ApiErrorPayload = {
  code?: string;
  details?: unknown;
  message?: string;
};

export class EmployeeImportError extends Error {
  payload: unknown;
  status: number;

  constructor(status: number, message: string, payload?: unknown) {
    super(message);
    this.name = "EmployeeImportError";
    this.status = status;
    this.payload = payload;
  }
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = "";

  for (let index = 0; index < bytes.length; index += chunkSize) {
    const chunk = bytes.subarray(index, index + chunkSize);
    binary += String.fromCharCode(...chunk);
  }

  return window.btoa(binary);
}

function getErrorMessage(payload: unknown, status: number): string {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "message" in payload &&
    typeof (payload as ApiErrorPayload).message === "string"
  ) {
    return formatEmployeeImportMessage((payload as ApiErrorPayload).message as string);
  }

  return formatEmployeeImportMessage(`Import request failed with status ${status}`);
}

async function parseResponsePayload(response: Response): Promise<unknown> {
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

async function buildEmployeeImportBody(
  file: File,
  selectedRows?: number[],
): Promise<string> {
  const fileData = arrayBufferToBase64(await file.arrayBuffer());

  return JSON.stringify({
    file_data: fileData,
    file_name: file.name,
    selected_rows: selectedRows,
  });
}

async function requestEmployeesEndpoint<T>(
  path: "/employees/import" | "/employees/upload",
  body: string,
): Promise<T> {
  const session = await getSession();
  const headers = new Headers({
    "Content-Type": "application/json",
  });

  if (session?.accessToken) {
    headers.set("Authorization", `Bearer ${session.accessToken}`);
  }

  const response = await fetch(`${encoreApiUrl}${path}`, {
    body,
    cache: "no-store",
    headers,
    method: "POST",
  });
  const payload = await parseResponsePayload(response);

  if (!response.ok) {
    throw new EmployeeImportError(
      response.status,
      getErrorMessage(payload, response.status),
      payload,
    );
  }

  return payload as T;
}

export async function uploadEmployeesFile(
  file: File,
): Promise<UploadEmployeesResponse> {
  return requestEmployeesEndpoint<UploadEmployeesResponse>(
    "/employees/upload",
    await buildEmployeeImportBody(file),
  );
}

export async function importEmployeesFile(
  file: File,
  selectedRows: number[],
): Promise<ImportEmployeesResponse> {
  return requestEmployeesEndpoint<ImportEmployeesResponse>(
    "/employees/import",
    await buildEmployeeImportBody(file, selectedRows),
  );
}
