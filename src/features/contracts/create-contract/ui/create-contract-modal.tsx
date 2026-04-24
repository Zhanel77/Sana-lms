"use client";

import { useEffect, useMemo, useState } from "react";

import { mapContractFromDto } from "@/entities/contract/lib/map-contract-from-dto";
import type { Contract } from "@/entities/contract/model/contract.types";
import {
  addAmendment,
  createContract,
  getSuppliers,
  type SupplierDto,
  uploadContractFile,
} from "@/infrastructure/api/contracts/contracts-api";
import { isAPIError } from "@/infrastructure/api/encore/generated/client";

import {
  CreateContractForm,
  type CreateContractSubmitPayload,
} from "./create-contract-form";
import styles from "./create-contract-modal.module.scss";

interface CreateContractModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (contract: Contract) => void | Promise<void>;
  preselectedSupplierId?: string | null;
}

export function CreateContractModal({
  isOpen,
  onClose,
  onCreated,
  preselectedSupplierId,
}: CreateContractModalProps) {
  const [suppliers, setSuppliers] = useState<SupplierDto[]>([]);
  const [isLoadingSuppliers, setIsLoadingSuppliers] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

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

  useEffect(() => {
    if (!isOpen) return;

    async function loadSuppliers() {
      try {
        setIsLoadingSuppliers(true);
        setLoadError(null);

        const data = await getSuppliers({
          isActive: "true",
        });

        setSuppliers(data);
      } catch (error) {
        console.error(error);
        setLoadError("Не удалось загрузить поставщиков");
      } finally {
        setIsLoadingSuppliers(false);
      }
    }

    loadSuppliers();
  }, [isOpen]);

  const suppliersMap = useMemo(() => {
    return new Map(suppliers.map((supplier) => [supplier.id, supplier]));
  }, [suppliers]);

  async function handleSubmit(payload: CreateContractSubmitPayload) {
    try {
      setIsSubmitting(true);

      let createdContractDto = await createContract(payload.supplierId, {
        contract_number: payload.contractNumber,
        vat_flag: payload.vatPercent > 0,
        signed_date: payload.signedAt,
        end_date: payload.endDate,
        amount: payload.amountKzt,
        amount_currency: payload.foreignAmount ?? 0,
        currency: payload.foreignCurrency?.trim() || "KZT",
        balance_at_year_end: 0,
      });

      if (payload.file) {
        createdContractDto = await uploadContractFile(
          createdContractDto.id,
          payload.file,
        );
      }

      if (payload.amendments.length > 0) {
        const amendment = payload.amendments[0];

        createdContractDto = await addAmendment(createdContractDto.id, {
          amendment_number: amendment.number,
          amendment_date: amendment.date,
          amendment_amount: amendment.amountKzt,
        });
      }

      const supplier = suppliersMap.get(createdContractDto.supplier_id);
      const mappedContract = mapContractFromDto(createdContractDto, supplier);

      await onCreated(mappedContract);
      onClose();
    } catch (error) {
      console.error(error);

      if (isAPIError(error) && error.status === 409) {
        alert("Для этого договора дополнительное соглашение уже существует");
        return;
      }

      alert("Не удалось создать договор");
    } finally {
      setIsSubmitting(false);
    }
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
              disabled={isSubmitting}
            >
              ×
            </button>
          </div>

          {isLoadingSuppliers ? (
            <div className={styles.body}>Загрузка поставщиков...</div>
          ) : loadError ? (
            <div className={styles.body}>{loadError}</div>
          ) : (
            <CreateContractForm
              suppliers={suppliers}
              preselectedSupplierId={preselectedSupplierId}
              onSubmit={handleSubmit}
              onCancel={onClose}
              isSubmitting={isSubmitting}
            />
          )}
        </div>
      </div>
    </>
  );
}