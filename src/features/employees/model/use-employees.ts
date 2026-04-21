"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createEmployee,
  deleteEmployees,
  getEmployee,
  listEmployees,
  updateEmployee,
} from "@/infrastructure/api/employees/employees.api";
import type {
  CreateEmployeeInput,
  UpdateEmployeeInput,
} from "@/entities/employee/model/employee";
import { employeesQueryKeys } from "./employees-query-keys";

export function useEmployees(params: { search?: string; dzoId?: string } = {}) {
  return useQuery({
    queryFn: () => listEmployees(params),
    queryKey: employeesQueryKeys.list(params),
  });
}

export function useEmployee(id: string | null) {
  return useQuery({
    enabled: Boolean(id),
    queryFn: () => getEmployee(id as string),
    queryKey: id ? employeesQueryKeys.detail(id) : employeesQueryKeys.detail("none"),
  });
}

export function useCreateEmployee() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateEmployeeInput) => createEmployee(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: employeesQueryKeys.all });
    },
  });
}

export function useUpdateEmployee() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateEmployeeInput }) =>
      updateEmployee(id, input),
    onSuccess: (employee) => {
      void queryClient.invalidateQueries({ queryKey: employeesQueryKeys.all });
      void queryClient.invalidateQueries({
        queryKey: employeesQueryKeys.detail(employee.id),
      });
    },
  });
}

export function useDeleteEmployees() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (ids: string[]) => deleteEmployees(ids),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: employeesQueryKeys.all });
    },
  });
}
