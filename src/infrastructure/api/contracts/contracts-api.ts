import type {
  contractssuppliers,
  suppliers,
} from "@/infrastructure/api/encore/generated/client";
import { getEncoreClient } from "@/infrastructure/api/encore/client";

export type ContractDto = contractssuppliers.ContractSupplier;
export type ContractStatusDto = contractssuppliers.ContractStatus;
export type CreateContractDto = contractssuppliers.CreateContractRequest;
export type UpdateContractDto = contractssuppliers.UpdateContractRequest;
export type SupplierDto = suppliers.Supplier;

type GetContractsParams = {
  status?: string;
  supplierId?: string;
  search?: string;
  expiryDateFrom?: string;
  expiryDateTo?: string;
  page?: number;
  limit?: number;
  includeInactive?: boolean;
};

type AddAmendmentParams = {
  amendment_number: string;
  amendment_date: string;
  amendment_amount: number;
};

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const MAX_FILE_SIZE = 25 * 1024 * 1024;
const ALLOWED_FILE_TYPES = ["application/pdf", "image/png", "image/jpeg"];

/**
 * Go backend expects RFC3339 (time.Time)
 * So we normalize all YYYY-MM-DD → ISO string
 */
function toRFC3339(date?: string | null): string {
  if (!date) return "";
  return new Date(date).toISOString();
}

export async function getContracts(params?: GetContractsParams) {
  const client = getEncoreClient();

  return client.contractssuppliers.ListContracts({
    Status: params?.status ?? "",
    SupplierID: params?.supplierId ?? "",
    Search: params?.search ?? "",
    ExpiryDateFrom: toRFC3339(params?.expiryDateFrom),
    ExpiryDateTo: toRFC3339(params?.expiryDateTo),
    Page: params?.page ?? DEFAULT_PAGE,
    Limit: params?.limit ?? DEFAULT_LIMIT,
    IncludeInactive: params?.includeInactive ?? false,
  });
}

export async function getContractById(id: string) {
  const client = getEncoreClient();
  const response = await client.contractssuppliers.GetContract(id);

  return response.contract;
}

export async function createContract(
    supplierId: string,
    payload: CreateContractDto,
) {
  const client = getEncoreClient();

  const response = await client.contractssuppliers.CreateContract(
      supplierId,
      {
        ...payload,
        signed_date: toRFC3339((payload as any).signed_date),
        end_date: toRFC3339((payload as any).end_date),
      },
  );

  return response.contract;
}

export async function updateContract(
    id: string,
    payload: UpdateContractDto,
) {
  const client = getEncoreClient();

  const response = await client.contractssuppliers.UpdateContract(id, {
    ...payload,
    signed_date: toRFC3339((payload as any).signed_date),
    end_date: toRFC3339((payload as any).end_date),
  });

  return response.contract;
}

export async function deleteContract(id: string) {
  const client = getEncoreClient();
  return client.contractssuppliers.DeleteContract(id);
}

export async function addAmendment(
    contractId: string,
    payload: AddAmendmentParams,
) {
  const client = getEncoreClient();

  const response = await client.contractssuppliers.AddAmendment(contractId, {
    amendment_number: payload.amendment_number,
    amendment_date: toRFC3339(payload.amendment_date),
    amendment_amount: payload.amendment_amount,
  });

  return response.contract;
}

export async function getSuppliers(params?: {
  type?: string;
  isActive?: string;
  search?: string;
}) {
  const client = getEncoreClient();

  const response = await client.suppliers.ListSuppliers({
    Type: params?.type ?? "",
    IsActive: params?.isActive ?? "true",
    Search: params?.search ?? "",
  });

  return response.suppliers;
}

export async function uploadContractFile(contractId: string, file: File) {
  validateContractFile(file);

  const client = getEncoreClient();
  const fileData = await fileToBase64(file);

  const response = await client.contractssuppliers.UploadFile(contractId, {
    file_name: file.name,
    file_data: fileData,
  });

  return response.contract;
}

export async function getContractFileUrl(contractId: string) {
  const client = getEncoreClient();

  return client.contractssuppliers.GetFileURL(contractId);
}

function validateContractFile(file: File) {
  if (!file) throw new Error("Файл не выбран");
  if (file.size <= 0) throw new Error("Файл пустой");
  if (file.size > MAX_FILE_SIZE)
    throw new Error("Размер файла не должен превышать 25 MB");
  if (!ALLOWED_FILE_TYPES.includes(file.type))
    throw new Error("Разрешены только PDF, PNG и JPEG файлы");
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const result = reader.result;

      if (typeof result !== "string") {
        reject(new Error("Не удалось прочитать файл"));
        return;
      }

      const base64 = result.split(",")[1];

      if (!base64) {
        reject(new Error("Не удалось преобразовать файл в base64"));
        return;
      }

      resolve(base64);
    };

    reader.onerror = () => {
      reject(new Error("Ошибка чтения файла"));
    };

    reader.readAsDataURL(file);
  });
}

export async function getContractHistory(contractId: string) {
  const client = getEncoreClient();
  const response =
      await client.contractsuppliershistory.GetHistory(contractId);

  return response.records;
}

export async function validateContract(contractId: string) {
  const client = getEncoreClient();
  const response =
      await client.contractsuppliershistory.ValidateContract(contractId);

  return response.result;
}