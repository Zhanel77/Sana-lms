"use client";

import { useEffect } from "react";
import {
  CreateContractForm,
  type CreateContractSubmitPayload,
} from "./create-contract-form";
import type {
  Contract,
  ContractAmendment,
} from "@/entities/contract/model/contract.types";
import styles from "./create-contract-modal.module.scss";

interface CreateContractModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (contract: Contract) => void;
}

function getSupplierNameById(supplierId: string): string {
  switch (supplierId) {
    case "supplier-1":
      return 'АО "Растория"';
    case "supplier-2":
      return 'ИП "Курмагазы күй"';
    default:
      return "Неизвестный поставщик";
  }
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

  function handleSubmit(payload: CreateContractSubmitPayload) {
    const supplierName = getSupplierNameById(payload.supplierId);

    const amendments: ContractAmendment[] = payload.amendments.map(
      (amendment) => ({
        id: amendment.id,
        number: amendment.number,
        date: amendment.date,
        amountKzt: amendment.amountKzt,
        fileName: null,
      }),
    );

    const newContract: Contract = {
      id: crypto.randomUUID(),
      supplierId: payload.supplierId,
      supplierName: supplierName,

      number: payload.contractNumber,

      vatPercent: payload.vatPercent,
      amountKzt: payload.amountKzt,
      foreignAmount: payload.foreignAmount || null,
      currencyCode: payload.foreignCurrency || "KZT",

      extraBudgetKzt: null,
      spentBudgetKzt: 0,

      signedAt: payload.signedAt,
      endDate: payload.endDate,

      fileName: payload.file?.name || null,
      amendments: amendments,

      status: "ACTIVE",
    };

    onCreated(newContract);
    onClose();
  }

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />

      <div className={styles.modalLayer}>
        <div
          className={styles.modal}
          onClick={(event) => event.stopPropagation()}
        >
          <div className={styles.headerRow}>
            <h2 className={styles.modalTitle}>Добавить договор</h2>

            <button
              type="button"
              onClick={onClose}
              className={styles.closeButton}
              aria-label="Закрыть"
            >
              ×
            </button>
          </div>

          <CreateContractForm
            onSubmit={handleSubmit}
            onCancel={onClose}
          />
        </div>
      </div>
    </>
  );
}  