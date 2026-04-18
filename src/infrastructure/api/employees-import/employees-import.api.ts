"use client";

import { getSession } from "next-auth/react";

const encoreApiUrl =
  process.env.NEXT_PUBLIC_ENCORE_API_URL || "http://127.0.0.1:4000";

export type ImportEmployeesResponse = {
  imported_count: number;
  message: string;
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
    return (payload as ApiErrorPayload).message as string;
  }

  return `Import request failed with status ${status}`;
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

export async function importEmployeesFile(
  file: File,
): Promise<ImportEmployeesResponse> {
  const session = await getSession();
  const fileData = arrayBufferToBase64(await file.arrayBuffer());
  const headers = new Headers({
    "Content-Type": "application/json",
  });

  if (session?.accessToken) {
    headers.set("Authorization", `Bearer ${session.accessToken}`);
  }

  const response = await fetch(`${encoreApiUrl}/employees/import`, {
    body: JSON.stringify({
      file_data: fileData,
      file_name: file.name,
    }),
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

  return payload as ImportEmployeesResponse;
}
