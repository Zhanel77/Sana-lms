"use client";

import { useEffect } from "react";
import { CreateContractForm } from "./create-contract-form";
import type { Contract } from "@/entities/contract/model/contract.types";
import styles from "./create-contract-modal.module.scss";

interface CreateContractModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (contract: Contract) => void;
}

export function CreateContractModal({
  isOpen,
  onClose,
  onCreated,
}: CreateContractModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    function handleEsc(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />

      <div className={styles.modalLayer}>
        <div className={styles.modal} onClick={(event) => event.stopPropagation()}>
          <div className={styles.headerRow}>
            <h2 className={styles.modalTitle}>Добавить договор</h2>

            <button
              type="button"
              onClick={onClose}
              className={styles.closeButton}
            >
              ×
            </button>
          </div>

          <CreateContractForm onCancel={onClose} onCreated={onCreated} />
        </div>
      </div>
    </>
  );
}