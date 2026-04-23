"use client";

import { useEffect, useState } from "react";
import { EditContractForm } from "./edit-contract-form";
import type { Contract } from "@/entities/contract/model/contract.types";
import { DeleteContractDialog } from "@/features/contracts/delete-contract/ui/delete-contract-dialog";
import styles from "@/features/contracts/create-contract/ui/create-contract-modal.module.scss";

interface Props {
  isOpen: boolean;
  contract: Contract | null;
  onClose: () => void;
  onUpdated: (contract: Contract) => void | Promise<void>;
  onDelete?: (contractId: string) => void | Promise<void>;
}

export function EditContractModal({
  isOpen,
  contract,
  onClose,
  onUpdated,
  onDelete,
}: Props) {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [contractToDeleteId, setContractToDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleEsc);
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

            <button
              type="button"
              onClick={onClose}
              className={styles.closeButton}
              aria-label="Закрыть"
            >
              ×
            </button>
          </div>

          <EditContractForm
            contract={contract}
            onCancel={onClose}
            onSuccess={onUpdated}
            onRequestDelete={(contractId) => {
              setContractToDeleteId(contractId);
              setIsDeleteDialogOpen(true);
            }}
          />
        </div>
      </div>

      <DeleteContractDialog
        isOpen={isDeleteDialogOpen}
        count={1}
        onClose={() => {
          setIsDeleteDialogOpen(false);
          setContractToDeleteId(null);
        }}
        onConfirm={() => {
          if (!contractToDeleteId) return;

          onDelete?.(contractToDeleteId);
          setIsDeleteDialogOpen(false);
          setContractToDeleteId(null);
          onClose();
        }}
      />
    </>
  );
}