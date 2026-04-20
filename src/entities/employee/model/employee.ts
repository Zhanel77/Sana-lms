export type Employee = {
  id: string;
  clientId: string;
  dzoId: string;
  dzoName: string;
  positionId: string;
  positionName: string;
  fullName: string;
  shortName: string | null;
  department: string | null;
  direction: string | null;
  email: string;
  internalPhone: string | null;
  birthDate: string | null;
  isActive: boolean;
  userId: string | null;
};

export type CreateEmployeeInput = {
  dzoId: string;
  positionId: string;
  fullName: string;
  shortName?: string | null;
  department?: string | null;
  direction?: string | null;
  email: string;
  internalPhone?: string | null;
  birthDate?: string | null;
  isActive?: boolean;
};

export type UpdateEmployeeInput = Partial<CreateEmployeeInput>;
