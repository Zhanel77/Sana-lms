"use server";

import { delay } from "@/shared/lib/mock/delay";
import { MOCK_EMPLOYEES } from "@/shared/lib/mock/employees.mock";
import type {
  CreateEmployeeInput,
  Employee,
  UpdateEmployeeInput,
} from "@/entities/employee/model/employee";
import { MOCK_DZO_LIST } from "@/shared/lib/mock/dzo.mock";

export type ListEmployeesParams = {
  search?: string;
  dzoId?: string;
};

export async function listEmployees(
  params: ListEmployeesParams = {},
): Promise<Employee[]> {
  await delay(300);
  let result = [...MOCK_EMPLOYEES];

  if (params.dzoId) {
    result = result.filter((e) => e.dzoId === params.dzoId);
  }

  if (params.search && params.search.length >= 3) {
    const q = params.search.toLowerCase();
    result = result.filter((e) => e.fullName.toLowerCase().includes(q));
  }

  return result;
}

export async function getEmployee(id: string): Promise<Employee> {
  await delay(200);
  const emp = MOCK_EMPLOYEES.find((e) => e.id === id);
  if (!emp) throw new Error(`Employee ${id} not found`);
  return { ...emp };
}

export async function createEmployee(input: CreateEmployeeInput): Promise<Employee> {
  await delay(400);

  const dzo = MOCK_DZO_LIST.find((d) => d.id === input.dzoId);

  const newEmp: Employee = {
    id: `emp-${Date.now()}`,
    clientId: "client-1",
    dzoId: input.dzoId,
    dzoName: dzo?.name ?? "",
    positionId: input.positionId,
    positionName: input.positionId,
    fullName: input.fullName,
    shortName: input.shortName ?? null,
    department: input.department ?? null,
    direction: input.direction ?? null,
    email: input.email,
    internalPhone: input.internalPhone ?? null,
    birthDate: input.birthDate ?? null,
    isActive: input.isActive ?? true,
    userId: null,
  };

  // Проверка уникальности email
  const emailExists = MOCK_EMPLOYEES.some((e) => e.email === input.email);
  if (emailExists) {
    throw new Error("EMAIL_ALREADY_EXISTS");
  }

  MOCK_EMPLOYEES.push(newEmp);
  return { ...newEmp };
}

export async function updateEmployee(
  id: string,
  input: UpdateEmployeeInput,
): Promise<Employee> {
  await delay(400);

  const index = MOCK_EMPLOYEES.findIndex((e) => e.id === id);
  if (index === -1) throw new Error(`Employee ${id} not found`);

  // Проверка уникальности email при обновлении
  if (input.email && input.email !== MOCK_EMPLOYEES[index].email) {
    const emailExists = MOCK_EMPLOYEES.some(
      (e) => e.email === input.email && e.id !== id,
    );
    if (emailExists) throw new Error("EMAIL_ALREADY_EXISTS");
  }

  const dzo = input.dzoId ? MOCK_DZO_LIST.find((d) => d.id === input.dzoId) : undefined;

  MOCK_EMPLOYEES[index] = {
    ...MOCK_EMPLOYEES[index],
    ...(input.dzoId !== undefined && {
      dzoId: input.dzoId,
      dzoName: dzo?.name ?? MOCK_EMPLOYEES[index].dzoName,
    }),
    ...(input.positionId !== undefined && {
      positionId: input.positionId,
      positionName: input.positionId,
    }),
    ...(input.fullName !== undefined && { fullName: input.fullName }),
    ...(input.shortName !== undefined && { shortName: input.shortName }),
    ...(input.department !== undefined && { department: input.department }),
    ...(input.direction !== undefined && { direction: input.direction }),
    ...(input.email !== undefined && { email: input.email }),
    ...(input.internalPhone !== undefined && { internalPhone: input.internalPhone }),
    ...(input.birthDate !== undefined && { birthDate: input.birthDate }),
    ...(input.isActive !== undefined && { isActive: input.isActive }),
  };

  return { ...MOCK_EMPLOYEES[index] };
}

export async function deleteEmployees(ids: string[]): Promise<void> {
  await delay(300);
  ids.forEach((id) => {
    const index = MOCK_EMPLOYEES.findIndex((e) => e.id === id);
    if (index !== -1) MOCK_EMPLOYEES.splice(index, 1);
  });
}
