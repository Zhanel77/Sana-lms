import type { organizations } from "@/infrastructure/api/encore/generated/client";
import type {
  Organization,
  OrganizationType,
} from "@/entities/organization/model/organization";

type OrganizationDto = Omit<organizations.Organization, "parent_id" | "type"> & {
  parent_id: string | null;
  type: string;
};

const fallbackOrganizationType: OrganizationType = "subsidiary";

function mapOrganizationType(value: string): OrganizationType {
  switch (value) {
    case "company":
    case "subsidiary":
    case "department":
    case "division":
      return value;
    default:
      return fallbackOrganizationType;
  }
}

export function mapOrganizationDto(dto: OrganizationDto): Organization {
  return {
    code: dto.code,
    createdAt: dto.created_at,
    id: dto.id,
    isActive: dto.is_active,
    name: dto.name,
    parentId: dto.parent_id ?? null,
    type: mapOrganizationType(dto.type),
    updatedAt: dto.updated_at,
  };
}
