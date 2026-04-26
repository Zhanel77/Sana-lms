import type {
  contractssuppliers,
  suppliers,
} from "@/infrastructure/api/encore/generated/client";
import type {
  Contract,
  SupplierContractsGroup,
} from "@/entities/contract/model/contract.types";
import { getContractStatus } from "./get-contract-status";

export function mapContractFromDto(
  dto: contractssuppliers.ContractSupplier,
  supplier?: suppliers.Supplier,
): Contract {
  return {
    id: dto.id,
    supplierId: dto.supplier_id,
    supplierName: supplier?.name ?? "Без названия",
    number: dto.contract_number,
    vatPercent: dto.vat_flag ?? 0,
    signedDate: dto.signed_date,
    endDate: dto.end_date ?? null,
    amountKzt: dto.amount,
    amountWithVatKzt: dto.amount_currency,
    currency: dto.currency,
    status: getContractStatus(dto.end_date),
    balanceAtYearEnd: dto.balance_at_year_end,
    fileName: dto.file_name || null,
    fileUrl: null,
    ignoredExpiringSoon: false,
    amendments:
      dto.amendment_number && dto.amendment_date
        ? [
            {
              id: `${dto.id}-amendment`,
              number: dto.amendment_number,
              date: dto.amendment_date,
              amountKzt: dto.amendment_amount,
              fileName: dto.file_name || null,
            },
          ]
        : [],
    history: [],
  };
}

export function mapContractsToGroups(
  contracts: contractssuppliers.ContractSupplier[],
  suppliersList: suppliers.Supplier[],
): SupplierContractsGroup[] {
  const suppliersMap = new Map(
    suppliersList.map((supplier) => [supplier.id, supplier]),
  );

  const groupsMap = new Map<string, SupplierContractsGroup>();

  for (const dto of contracts) {
    const supplier = suppliersMap.get(dto.supplier_id);
    const contract = mapContractFromDto(dto, supplier);

    const existingGroup = groupsMap.get(contract.supplierId);

    if (existingGroup) {
      existingGroup.contracts.push(contract);
      continue;
    }

    groupsMap.set(contract.supplierId, {
      supplierId: contract.supplierId,
      supplierName: contract.supplierName,
      contracts: [contract],
    });
  }

  return Array.from(groupsMap.values());
}