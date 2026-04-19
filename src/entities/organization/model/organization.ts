export const organizationTypes = [
  "company",
  "subsidiary",
  "department",
  "division",
] as const;

export type OrganizationType = (typeof organizationTypes)[number];

export type Organization = {
  code: string;
  createdAt: string;
  id: string;
  isActive: boolean;
  name: string;
  parentId: string | null;
  type: OrganizationType;
  updatedAt: string;
};

export type CreateOrganizationInput = {
  code: string;
  name: string;
  parentId?: string | null;
  type: OrganizationType;
};

export type UpdateOrganizationInput = Partial<CreateOrganizationInput> & {
  isActive?: boolean;
};
