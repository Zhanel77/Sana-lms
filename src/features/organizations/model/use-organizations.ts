"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createOrganization,
  deleteOrganization,
  getOrganization,
  listOrganizations,
  updateOrganization,
} from "@/infrastructure/api/organizations/organizations.api";
import type {
  CreateOrganizationInput,
  UpdateOrganizationInput,
} from "@/entities/organization/model/organization";
import { organizationsQueryKeys } from "@/features/organizations/model/organizations-query-keys";

export function useOrganizations() {
  return useQuery({
    queryFn: listOrganizations,
    queryKey: organizationsQueryKeys.list(),
  });
}

export function useOrganizationDetails(id: string | null) {
  return useQuery({
    enabled: Boolean(id),
    queryFn: () => getOrganization(id as string),
    queryKey: id
      ? organizationsQueryKeys.detail(id)
      : organizationsQueryKeys.detail("none"),
  });
}

export function useCreateOrganization() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateOrganizationInput) => createOrganization(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: organizationsQueryKeys.all,
      });
    },
  });
}

export function useUpdateOrganization() {
  const queryClient = useQueryClient();

  return useMutation({
<<<<<<< HEAD
    mutationFn: ({ id, input }: { id: string; input: UpdateOrganizationInput }) =>
      updateOrganization(id, input),
=======
    mutationFn: ({
      id,
      input,
    }: {
      id: string;
      input: UpdateOrganizationInput;
    }) => updateOrganization(id, input),
>>>>>>> feat/contracts-suppliers-actions
    onSuccess: (organization) => {
      void queryClient.invalidateQueries({
        queryKey: organizationsQueryKeys.all,
      });
      void queryClient.invalidateQueries({
        queryKey: organizationsQueryKeys.detail(organization.id),
      });
    },
  });
}

export function useDeleteOrganization() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteOrganization(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: organizationsQueryKeys.all,
      });
    },
  });
}
