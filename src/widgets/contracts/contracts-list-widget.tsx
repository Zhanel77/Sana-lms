import type { SupplierContractsGroup } from "@/entities/contract/model/contract.types";
import { SupplierContractsGroup as SupplierContractsGroupBlock } from "./supplier-contracts-group";
import styles from "./contracts-page.module.scss";

interface ContractsListWidgetProps {
  groups: SupplierContractsGroup[];
  selectedContractIds: string[];
  onToggleContract: (contractId: string) => void;
}

export function ContractsListWidget({
  groups,
  selectedContractIds,
  onToggleContract,
}: ContractsListWidgetProps) {
  if (groups.length === 0) {
    return <div className={styles.empty}>Ничего не найдено по текущим фильтрам.</div>;
  }

  return (
    <div className={styles.groups}>
      {groups.map((group) => (
        <SupplierContractsGroupBlock
          key={group.supplierId}
          group={group}
          selectedContractIds={selectedContractIds}
          onToggleContract={onToggleContract}
        />
      ))}
    </div>
  );
}