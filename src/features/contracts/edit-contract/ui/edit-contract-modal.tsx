"use client";

import { useEffect } from "react";
import { EditContractForm } from "./edit-contract-form";
import type { Contract } from "@/entities/contract/model/contract.types";
import styles from "@/features/contracts/create-contract/ui/create-contract-modal.module.scss";

interface Props {
  isOpen: boolean;
  contract: Contract | null;
  onClose: () => void;
  onUpdated: (contract: Contract) => void;
}

export function EditContractModal({
  isOpen,
  contract,
  onClose,
  onUpdated,
}: Props) {
  useEffect(() => {
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
    }

    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || !contract) return null;

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />

      <div className={styles.modalLayer}>
        <div
          className={styles.modal}
          onClick={(e) => e.stopPropagation()}
        >
          <div className={styles.headerRow}>
            <h2 className={styles.modalTitle}>Редактировать договор</h2>
            <button onClick={onClose} className={styles.closeButton}>
              ×
            </button>
          </div>

          <EditContractForm
            contract={contract}
            onCancel={onClose}
            onSuccess={onUpdated}
          />
        </div>
      </div>
    </>
  );
}