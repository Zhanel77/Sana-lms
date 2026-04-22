"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { supplierApi } from "@/infrastructure/api/suppliers/suppliers.api";
import type {
  CreateSupplierInput,
  UpdateSupplierInput,
  SupplierFilters,
} from "@/entities/supplier/model/supplier";
import { suppliersQueryKeys } from "@/features/suppliers/model/suppliers-query-keys";

export function useSuppliers(filters?: SupplierFilters) {
  return useQuery({
    queryFn: () => supplierApi.getList(filters),
    queryKey: [...suppliersQueryKeys.list(), filters],
  });
}

export function useCreateSupplier() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateSupplierInput) => supplierApi.create(input),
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
      supplierApi.update(id, input),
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
    mutationFn: (id: string) => supplierApi.delete(id),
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
    mutationFn: async (ids: string[]) => {
      await Promise.all(ids.map(id => supplierApi.delete(id)));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: suppliersQueryKeys.all });
    },
  });
}
