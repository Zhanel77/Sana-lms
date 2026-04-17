"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  listSuppliers,
  createSupplier,
  updateSupplier,
  deleteSupplier,
} from "@/infrastructure/api/suppliers/suppliers.api";
import type {
  CreateSupplierInput,
  UpdateSupplierInput,
  SupplierFilters,
} from "@/entities/supplier/model/supplier";
import { suppliersQueryKeys } from "@/features/suppliers/model/suppliers-query-keys";

export function useSuppliers(filters?: SupplierFilters) {
  return useQuery({
    queryFn: () => listSuppliers(filters),
    queryKey: [...suppliersQueryKeys.list(), filters],
  });
}

export function useCreateSupplier() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateSupplierInput) => createSupplier(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: suppliersQueryKeys.all,
      });
    },
  });
}

export function useUpdateSupplier() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateSupplierInput }) =>
      updateSupplier(id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: suppliersQueryKeys.all,
      });
    },
  });
}

export function useDeleteSupplier() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteSupplier(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: suppliersQueryKeys.all,
      });
    },
  });
}

export function useDeleteSuppliers() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (ids: string[]) => Promise.all(ids.map(deleteSupplier)),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: suppliersQueryKeys.all,
      });
    },
  });
}
