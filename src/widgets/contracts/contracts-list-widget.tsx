import type {
  Contract,
  SupplierContractsGroup,
} from "@/entities/contract/model/contract.types";
import { SupplierContractsGroup as SupplierContractsGroupBlock } from "./supplier-contracts-group";
import styles from "./contracts-page.module.scss";



interface ContractsListWidgetProps {
  groups: SupplierContractsGroup[];
  selectedContractIds: string[];
  onToggleContract: (contractId: string) => void;
  onToggleAllContracts: (contracts: Contract[]) => void;
  onOpenContract: (contract: Contract) => void;
  onAddSingleContract: () => void;
  onRenewContract: (contract: Contract) => void;
  onIgnoreExpiringSoon: (contractId: string) => void;
  onAddContractForSupplier: (supplierId: string) => void;
  onDeleteContract: (contractId: string) => void;
  onDownloadContractFile: (contract: Contract) => void;
  onOpenHistory: (contract: Contract) => void;
}

export function ContractsListWidget({
  groups,
  selectedContractIds,
  onToggleContract,
  onToggleAllContracts,
  onOpenContract,
  onAddSingleContract,
  onRenewContract,
  onIgnoreExpiringSoon,
  onAddContractForSupplier,
  onDeleteContract,
  onDownloadContractFile,
  onOpenHistory,
}: ContractsListWidgetProps) {
  return (
    <div className={styles.groups}>
      {groups.map((group) => (
        <SupplierContractsGroupBlock
          key={group.supplierId}
          group={group}
          selectedContractIds={selectedContractIds}
          onToggleContract={onToggleContract}
          onToggleAllContracts={() => onToggleAllContracts(group.contracts)}
          onOpenContract={onOpenContract}
          onAddSingleContract={onAddSingleContract}
          onAddContractForSupplier={onAddContractForSupplier}
          onRenewContract={onRenewContract}
          onIgnoreExpiringSoon={onIgnoreExpiringSoon}
          onDeleteContract={onDeleteContract}
          onDownloadContractFile={onDownloadContractFile}
          onOpenHistory={onOpenHistory}
        />
      ))}
    </div>
  );
}