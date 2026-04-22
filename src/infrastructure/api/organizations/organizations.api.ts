"use server";

import type { organizations } from "@/infrastructure/api/encore/generated/client";
import { getEncoreClient } from "@/infrastructure/api/encore/client";
import { mapOrganizationDto } from "@/entities/organization/lib/organization.mapper";
import type {
  CreateOrganizationInput,
  Organization,
  UpdateOrganizationInput,
} from "@/entities/organization/model/organization";

type CreateOrganizationPayload = Pick<
  organizations.CreateOrgRequest,
  "code" | "name" | "type"
> &
  Partial<Pick<organizations.CreateOrgRequest, "parent_id">>;

type UpdateOrganizationPayload = Partial<organizations.UpdateOrgRequest>;

export async function listOrganizations(): Promise<Organization[]> {
  const response = await getEncoreClient().organizations.ListOrgs();

  return response.organizations.map(mapOrganizationDto);
}

export async function getOrganization(id: string): Promise<Organization> {
  const response = await getEncoreClient().organizations.GetOrg(id);

  return mapOrganizationDto(response.organization);
}

export async function createOrganization(
  input: CreateOrganizationInput,
): Promise<Organization> {
  const payload: CreateOrganizationPayload = {
    code: input.code,
    name: input.name,
    type: input.type,
  };

  if (input.parentId) {
    payload.parent_id = input.parentId;
  }

  const response = await getEncoreClient().organizations.CreateOrg(
    payload as organizations.CreateOrgRequest,
  );


  return mapOrganizationDto(response.organization);
}

export async function updateOrganization(
  id: string,
  input: UpdateOrganizationInput,
): Promise<Organization> {
  const payload: UpdateOrganizationPayload = {};

  if (input.code !== undefined) {
    payload.code = input.code;
  }

  if (input.name !== undefined) {
    payload.name = input.name;
  }

  if (input.parentId) {
    payload.parent_id = input.parentId;
  }

  if (input.type !== undefined) {
    payload.type = input.type;
  }

  if (input.isActive !== undefined) {
    payload.is_active = input.isActive;
  }

  const response = await getEncoreClient().organizations.UpdateOrg(
    id,
    payload as organizations.UpdateOrgRequest,
  );

  return mapOrganizationDto(response.organization);
}

export async function deleteOrganization(id: string): Promise<void> {
  await getEncoreClient().organizations.DeleteOrg(id);
}
