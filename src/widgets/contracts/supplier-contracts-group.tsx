import type { SupplierContractsGroup as SupplierContractsGroupType } from "@/entities/contract/model/contract.types";
import { ContractsTable } from "./contracts-table";
import styles from "./contracts-page.module.scss";

interface SupplierContractsGroupProps {
  group: SupplierContractsGroupType;
  selectedContractIds: string[];
  onToggleContract: (contractId: string) => void;
}

export function SupplierContractsGroup({
  group,
  selectedContractIds,
  onToggleContract,
}: SupplierContractsGroupProps) {
  return (
    <div className={styles.groupCard}>
      <div className={styles.groupHeader}>
        <h2 className={styles.groupTitle}>{group.supplierName}</h2>
      </div>

      <ContractsTable
        contracts={group.contracts}
        selectedContractIds={selectedContractIds}
        onToggleContract={onToggleContract}
      />
    </div>
  );
}