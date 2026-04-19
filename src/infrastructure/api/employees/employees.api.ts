"use server";

import { authHttpClient } from "@/shared/api/http-client";
import { auth } from "@/shared/auth/auth";
import type {
  CreateEmployeeInput,
  Employee,
  UpdateEmployeeInput,
} from "@/entities/employee/model/employee";

export type ListEmployeesParams = {
  search?: string;
  dzoId?: string;
};

// Тип ответов бэкенда (по документации)
type GetEmployeeResponse = { employee: Employee };
type ListEmployeesResponse = { employees: Employee[]; total: number };
type DeleteEmployeeResponse = { message: string };

async function getToken(): Promise<string> {
  const session = await auth();
  return session?.accessToken ?? "";
}

// GET /employees
export async function listEmployees(
  params: ListEmployeesParams = {},
): Promise<Employee[]> {
  const token = await getToken();
  const query = new URLSearchParams();
  if (params.search) query.set("search", params.search);
  if (params.dzoId) query.set("dzo_id", params.dzoId);

  const url = `/employees${query.toString() ? `?${query}` : ""}`;
  const res = await authHttpClient.get<ListEmployeesResponse>(url, token);
  return res.employees.map(mapEmployee);
}

// GET /employees/:id
export async function getEmployee(id: string): Promise<Employee> {
  const token = await getToken();
  const res = await authHttpClient.get<GetEmployeeResponse>(`/employees/${id}`, token);
  return mapEmployee(res.employee);
}

// POST /employees/create
export async function createEmployee(input: CreateEmployeeInput): Promise<Employee> {
  const token = await getToken();
  const res = await authHttpClient.post<GetEmployeeResponse>("/employees/create", token, {
    dzo_id: input.dzoId,
    full_name: input.fullName,
    short_name: input.shortName ?? null,
    email: input.email,
    position: input.positionId,
    department: input.department ?? null,
    direction: input.direction ?? null,
    internal_phone: input.internalPhone ?? null,
    birth_date: input.birthDate ?? null,
  });
  return mapEmployee(res.employee);
}

// PATCH /employees/:id
export async function updateEmployee(
  id: string,
  input: UpdateEmployeeInput,
): Promise<Employee> {
  const token = await getToken();
  const res = await authHttpClient.patch<GetEmployeeResponse>(`/employees/${id}`, token, {
    ...(input.dzoId !== undefined && { dzo_id: input.dzoId }),
    ...(input.fullName !== undefined && { full_name: input.fullName }),
    ...(input.shortName !== undefined && { short_name: input.shortName }),
    ...(input.email !== undefined && { email: input.email }),
    ...(input.positionId !== undefined && { position: input.positionId }),
    ...(input.department !== undefined && { department: input.department }),
    ...(input.direction !== undefined && { direction: input.direction }),
    ...(input.internalPhone !== undefined && { internal_phone: input.internalPhone }),
    ...(input.birthDate !== undefined && { birth_date: input.birthDate }),
    ...(input.isActive !== undefined && { is_active: input.isActive }),
  });
  return mapEmployee(res.employee);
}

// DELETE /employees/:id
export async function deleteEmployees(ids: string[]): Promise<void> {
  const token = await getToken();
  // Бэкенд принимает один id — делаем запросы по очереди
  await Promise.all(
    ids.map((id) =>
      authHttpClient.delete<DeleteEmployeeResponse>(`/employees/${id}`, token),
    ),
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapEmployee(raw: any): Employee {
  return {
    id: raw.id,
    clientId: raw.client_id ?? "",
    dzoId: raw.dzo_id ?? "",
    dzoName: raw.dzo_name ?? raw.dzo_id ?? "",
    positionId: raw.position ?? "",
    positionName: raw.position ?? "",
    fullName: raw.full_name ?? "",
    shortName: raw.short_name ?? null,
    department: raw.department ?? null,
    direction: raw.direction ?? null,
    email: raw.email ?? "",
    internalPhone: raw.internal_phone ?? null,
    birthDate: raw.birth_date ?? null,
    isActive: raw.is_active ?? false,
    userId: raw.user_id ?? null,
  };
}
