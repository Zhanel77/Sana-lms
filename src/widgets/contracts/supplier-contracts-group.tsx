"use client";

import type {
  Contract,
  SupplierContractsGroup as SupplierContractsGroupType,
} from "@/entities/contract/model/contract.types";
import { ContractsTable } from "./contracts-table";
import styles from "./contracts-page.module.scss";

interface SupplierContractsGroupProps {
  group: SupplierContractsGroupType;
  selectedContractIds: string[];
  onToggleContract: (contractId: string) => void;
  onToggleAllContracts: () => void;
  onOpenContract: (contract: Contract) => void;
  onAddSingleContract: () => void;
  onAddContractForSupplier: (supplierId: string) => void;
  onRenewContract: (contract: Contract) => void;
  onIgnoreExpiringSoon: (contractId: string) => void;
  onDeleteContract: (contractId: string) => void;
  onDownloadContractFile: (contract: Contract) => void;
  onOpenHistory: (contract: Contract) => void;
}

export function SupplierContractsGroup({
  group,
  selectedContractIds,
  onToggleContract,
  onToggleAllContracts,
  onOpenContract,
  onAddSingleContract,
  onAddContractForSupplier,
  onRenewContract,
  onIgnoreExpiringSoon,
  onDeleteContract,
  onDownloadContractFile,
  onOpenHistory,
}: SupplierContractsGroupProps) {
  return (
    <div className={styles.groupCard}>
      <div
        className={styles.groupHeader}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <h2 className={styles.groupTitle}>{group.supplierName}</h2>

        <button
          type="button"
          className={styles.addButton}
          onClick={() => onAddContractForSupplier(group.supplierId)}
          style={{
            minWidth: 84,
            height: 30,
            borderRadius: 8,
            padding: "0 16px",
            fontSize: 14,
          }}
        >
          Добавить
        </button>
      </div>

      <ContractsTable
        contracts={group.contracts}
        selectedContractIds={selectedContractIds}
        onToggleAllContracts={onToggleAllContracts}
        onToggleContract={onToggleContract}
        onOpenContract={onOpenContract}
        onRenewContract={onRenewContract}
        onIgnoreExpiringSoon={onIgnoreExpiringSoon}
        onDeleteContract={onDeleteContract}
        onDownloadContractFile={onDownloadContractFile}
        onOpenHistory={onOpenHistory}
      />
    </div>
  );
}