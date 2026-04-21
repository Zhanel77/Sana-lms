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
<<<<<<< HEAD
=======
  onRenewContract: (contract: Contract) => void;
  onIgnoreExpiringSoon: (contractId: string) => void;
>>>>>>> feat/contracts-suppliers-actions
}

export function SupplierContractsGroup({
  group,
  selectedContractIds,
  onToggleContract,
  onToggleAllContracts,
  onOpenContract,
  onAddSingleContract,
<<<<<<< HEAD
=======
  onRenewContract,
  onIgnoreExpiringSoon,
>>>>>>> feat/contracts-suppliers-actions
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
          onClick={onAddSingleContract}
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
<<<<<<< HEAD
=======
        onRenewContract={onRenewContract}
        onIgnoreExpiringSoon={onIgnoreExpiringSoon}
>>>>>>> feat/contracts-suppliers-actions
      />
    </div>
  );
}