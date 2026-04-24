"use client";

import { useEffect, useMemo, useState } from "react";

import { mapContractFromDto } from "@/entities/contract/lib/map-contract-from-dto";
import type {
  Contract,
  ContractHistoryItem,
} from "@/entities/contract/model/contract.types";
import { ContractHistoryTable } from "@/features/contracts/history/ui/contract-history-modal";
import {
  AmendmentModal,
  type AmendmentFormValues,
} from "@/features/contracts/amendment-form/ui/amendment-form-modal";
import {
  addAmendment,
  updateContract,
  uploadContractFile,
} from "@/infrastructure/api/contracts/contracts-api";
import { isAPIError, contractsuppliershistory } from "@/infrastructure/api/encore/generated/client";
import { getContractHistory } from "@/infrastructure/api/contracts/contracts-api";
import styles from "@/features/contracts/create-contract/ui/create-contract-modal.module.scss";
import {
  EditAmendmentModal,
  type EditableAmendment,
} from "./edit-amendment";
import { FileInput } from "@mantine/core";

interface Props {
  contract: Contract;
  onCancel: () => void;
  onRequestDelete?: (contractId: string) => void;
  onSuccess: (contract: Contract) => void | Promise<void>;
}

interface EditContractFormState {
  contractNumber: string;
  signedAt: string;
  endDate: string;
  vat: boolean;
  amountWithVatKzt: string;
  currency: string;
  balanceAtYearEnd: string;
  fileName: string;
  file: File | null;
}

type HistoryTableItem = ContractHistoryItem;

function formatMoney(value: number): string {
  return new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function sanitizeDecimalInput(value: string) {
  return value.replace(/[^0-9.,]/g, "");
}

function toNumber(value: string) {
  return Number(value.replace(",", "."));
}

function mapHistoryRecordsToUi(
  items: contractsuppliershistory.HistoryRecord[],
): HistoryTableItem[] {
  return items.map((item, index) => ({
    id: item.history_id ?? `${item.contract_id}-${index}`,
    date: item.changed_at ?? "",
    user: item.changed_by ?? "Система",
    action: item.operation_type ?? "UPDATED",
    changes:
      typeof item.diff === "object" && item.diff !== null
        ? JSON.stringify(item.diff)
        : "Изменения зафиксированы",
  }));
}

export function EditContractForm({
  contract,
  onCancel,
  onRequestDelete,
  onSuccess,
}: Props) {
  const [form, setForm] = useState<EditContractFormState>({
    contractNumber: contract.number,
    signedAt: contract.signedDate,
    endDate: contract.endDate ?? "",
    vat: contract.vat,
    amountWithVatKzt: String(contract.amountWithVatKzt ?? 0),
    currency: contract.currency || "KZT",
    balanceAtYearEnd: String(contract.balanceAtYearEnd ?? 0),
    fileName: contract.fileName ?? "",
    file: null,
  });

  const [history, setHistory] = useState<HistoryTableItem[]>(
    contract.history ?? [],
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isCreateAmendmentOpen, setIsCreateAmendmentOpen] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [localAmendments, setLocalAmendments] = useState(contract.amendments ?? []);
  const [selectedAmendment, setSelectedAmendment] =
    useState<EditableAmendment | null>(null);
  const [isEditAmendmentOpen, setIsEditAmendmentOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadContractHistory() {
      try {
        setIsLoadingHistory(true);
        const historyItems = await getContractHistory(contract.id);

        if (isMounted) {
          setHistory(mapHistoryRecordsToUi(historyItems));
        }
      } catch (error) {
        console.error(error);
      } finally {
        if (isMounted) {
          setIsLoadingHistory(false);
        }
      }
    }

    void loadContractHistory();

    return () => {
      isMounted = false;
    };
  }, [contract.id]);

  function handleChange(
    key: keyof EditContractFormState,
    value: string | boolean | File | null,
  ) {
    setForm((prev) => ({ ...prev, [key]: value as never }));

    setErrors((prev) => {
      if (!prev[key]) return prev;

      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function getFieldClass(hasError?: string) {
    return hasError ? `${styles.input} ${styles.inputError}` : styles.input;
  }

  function validate() {
    const nextErrors: Record<string, string> = {};

    if (!form.contractNumber.trim()) {
      nextErrors.contractNumber = "Введите номер договора";
    }

    if (!form.signedAt.trim()) {
      nextErrors.signedAt = "Выберите дату подписания";
    }

    if (!form.endDate.trim()) {
      nextErrors.endDate = "Выберите дату истечения";
    }

    if (form.signedAt && form.endDate) {
      const signedAt = new Date(form.signedAt).getTime();
      const endDate = new Date(form.endDate).getTime();

      if (endDate <= signedAt) {
        nextErrors.endDate = "Дата истечения должна быть позже даты подписания";
      }
    }

    if (!form.amountWithVatKzt.trim()) {
      nextErrors.amountWithVatKzt = "Введите сумму";
    } else {
      const value = toNumber(form.amountWithVatKzt);

      if (Number.isNaN(value) || value < 0) {
        nextErrors.amountWithVatKzt = "Введите корректную сумму";
      }
    }

    if (!form.balanceAtYearEnd.trim()) {
      nextErrors.balanceAtYearEnd = "Введите остаток на конец года";
    } else {
      const value = toNumber(form.balanceAtYearEnd);

      if (Number.isNaN(value) || value < 0) {
        nextErrors.balanceAtYearEnd = "Введите корректную сумму";
      }
    }

    if (!form.currency.trim()) {
      nextErrors.currency = "Укажите валюту";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit() {
    if (!validate()) return;

    try {
      setIsSubmitting(true);

      let updatedDto = await updateContract(contract.id, {
        contract_number: form.contractNumber.trim(),
        vat_flag: form.vat,
        signed_date: form.signedAt,
        end_date: form.endDate,
        amount_currency: toNumber(form.amountWithVatKzt),
        currency: form.currency.trim().toUpperCase(),
        balance_at_year_end: toNumber(form.balanceAtYearEnd),
      });

      if (form.file) {
        updatedDto = await uploadContractFile(contract.id, form.file);
      }

      const updatedContract = mapContractFromDto(updatedDto, {
        id: contract.supplierId,
        client_id: "",
        type: "",
        name: contract.supplierName,
        bin_or_iin: "",
        local_content_pct: 0,
        is_active: true,
      });

      await onSuccess(updatedContract);
    } catch (error) {
      console.error(error);
      alert("Не удалось обновить договор");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleAddAmendment(
    values: AmendmentFormValues,
    file: File | null,
  ): Promise<void> {
    try {
      setIsSubmitting(true);

      const amount = Number(values.amount.replace(",", "."));

      let updatedDto = await addAmendment(contract.id, {
        amendment_number: values.number.trim(),
        amendment_date: values.date,
        amendment_amount: amount,
      });

      if (file) {
        updatedDto = await uploadContractFile(contract.id, file);
      }

      const updatedContract = mapContractFromDto(updatedDto, {
        id: contract.supplierId,
        client_id: "",
        type: "",
        name: contract.supplierName,
        bin_or_iin: "",
        local_content_pct: 0,
        is_active: true,
      });

      setIsCreateAmendmentOpen(false);
      await onSuccess(updatedContract);
    } catch (error) {
      console.error(error);

      if (isAPIError(error) && error.status === 409) {
        alert("Для этого договора дополнительное соглашение уже существует");
        return;
      }

      alert("Не удалось добавить дополнительное соглашение");
    } finally {
      setIsSubmitting(false);
    }
  }

  const total = useMemo(() => {
    const amendmentTotal = localAmendments.reduce(
      (sum, item) => sum + item.amountKzt,
      0,
    );

    return contract.amountKzt + amendmentTotal;
  }, [contract.amountKzt, localAmendments]);

  function handleOpenEditAmendment(amendment: EditableAmendment) {
    setSelectedAmendment(amendment);
    setIsEditAmendmentOpen(true);
  }

  function handleCloseEditAmendment() {
    setSelectedAmendment(null);
    setIsEditAmendmentOpen(false);
  }

  function handleSaveLocalAmendment(updatedAmendment: EditableAmendment) {
    setLocalAmendments((prev) =>
      prev.map((item) =>
        item.id === updatedAmendment.id ? updatedAmendment : item,
      ),
    );

    setHistory((prev) => [
      {
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        user: "Администратор",
        action: "AMENDMENT_UPDATED_LOCAL",
        changes: `Локально изменено доп. соглашение ${updatedAmendment.number}`,
      },
      ...prev,
    ]);

    handleCloseEditAmendment();
  }

  function handleDeleteLocalAmendment(amendmentId: string) {
    setLocalAmendments((prev) => prev.filter((item) => item.id !== amendmentId));
    handleCloseEditAmendment();
  }

  return (
    <>
      <div className={styles.body}>
        <div className={styles.field}>
          <label className={styles.label}>Поставщик</label>
          <input
            className={styles.input}
            value={contract.supplierName}
            disabled
            readOnly
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Номер договора *</label>
          <input
            className={getFieldClass(errors.contractNumber)}
            placeholder="Номер"
            value={form.contractNumber}
            onChange={(e) => handleChange("contractNumber", e.target.value)}
            disabled={isSubmitting}
          />
          {errors.contractNumber ? (
            <span className={styles.errorText}>{errors.contractNumber}</span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Дата подписания *</label>
          <input
            type="date"
            className={getFieldClass(errors.signedAt)}
            value={form.signedAt}
            onChange={(e) => handleChange("signedAt", e.target.value)}
            disabled={isSubmitting}
          />
          {errors.signedAt ? (
            <span className={styles.errorText}>{errors.signedAt}</span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Дата истечения *</label>
          <input
            type="date"
            className={getFieldClass(errors.endDate)}
            value={form.endDate}
            onChange={(e) => handleChange("endDate", e.target.value)}
            disabled={isSubmitting}
          />
          {errors.endDate ? (
            <span className={styles.errorText}>{errors.endDate}</span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>НДС</label>
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: 14,
              color: "#344054",
            }}
          >
            <input
              type="checkbox"
              checked={form.vat}
              onChange={(e) => handleChange("vat", e.target.checked)}
              disabled={isSubmitting}
            />
            Договор с НДС
          </label>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Сумма в валюте</label>
          <input
            type="text"
            className={getFieldClass(errors.amountWithVatKzt)}
            placeholder="Введите сумму"
            value={form.amountWithVatKzt}
            onChange={(e) =>
              handleChange("amountWithVatKzt", sanitizeDecimalInput(e.target.value))
            }
            disabled={isSubmitting}
          />
          {errors.amountWithVatKzt ? (
            <span className={styles.errorText}>{errors.amountWithVatKzt}</span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Валюта</label>
          <input
            className={getFieldClass(errors.currency)}
            placeholder="KZT / USD / EUR"
            value={form.currency}
            onChange={(e) => handleChange("currency", e.target.value.toUpperCase())}
            disabled={isSubmitting}
          />
          {errors.currency ? (
            <span className={styles.errorText}>{errors.currency}</span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Остаток на конец года</label>
          <input
            type="text"
            className={getFieldClass(errors.balanceAtYearEnd)}
            placeholder="Введите сумму"
            value={form.balanceAtYearEnd}
            onChange={(e) =>
              handleChange("balanceAtYearEnd", sanitizeDecimalInput(e.target.value))
            }
            disabled={isSubmitting}
          />
          {errors.balanceAtYearEnd ? (
            <span className={styles.errorText}>{errors.balanceAtYearEnd}</span>
          ) : null}
        </div>

            <div className={styles.field}>
              <label className={styles.label}>Загрузить файл договора</label>
              <FileInput
                placeholder="Выберите файл"
                accept=".pdf,.png,.jpg,.jpeg"
                value={form.file}
                onChange={(file) => {
                  setForm((prev) => ({
                    ...prev,
                    file,
                    fileName: file ? file.name : "",
                  }));
                }}
                classNames={{
                  input: styles.fileInput, 
                }}
              />
              {form.fileName && (
                <div className={styles.filePlaceholder}>
                  {form.fileName}
                </div>
              )}
            </div>


        <button
          type="button"
          className={styles.amendmentButton}
          onClick={() => setIsCreateAmendmentOpen(true)}
          disabled={contract.amendments.length >= 1 || isSubmitting}
        >
          Добавить доп. соглашение
        </button>

        {localAmendments.length > 0 ? (
          <div className={styles.amendmentsList}>
            {localAmendments.map((item) => (
              <button
                key={item.id}
                type="button"
                className={styles.amendmentCard}
                onClick={() => handleOpenEditAmendment(item)}
              >
                <div className={styles.amendmentInfo}>
                  <div className={styles.amendmentTitle}>
                    Доп. соглашение {item.number}
                  </div>

                  <div className={styles.amendmentAmount}>
                    {formatMoney(item.amountKzt)}
                  </div>

                  {item.fileName ? (
                    <div className={styles.filePlaceholder}>{item.fileName}</div>
                  ) : null}
                </div>
              </button>
            ))}
          </div>
        ) : null}

        <div className={styles.summary}>
          <div className={styles.summaryText}>
            <span className={styles.summaryTitle}>Сумма договора</span>
            <span className={styles.summarySubtitle}>С доп. соглашением</span>
          </div>

          <div className={styles.summaryAmount}>{formatMoney(total)}</div>
        </div>

        <div style={{ marginTop: 12 }}>
          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: "#101828",
              marginBottom: 8,
            }}
          >
            История изменений
          </div>

          {isLoadingHistory ? (
            <div>Загрузка истории...</div>
          ) : (
            <ContractHistoryTable items={history} />
          )}
        </div>

        <div className={styles.footer}>
          <button
            type="button"
            className={styles.deleteTextButton}
            onClick={() => onRequestDelete?.(contract.id)}
            disabled={isSubmitting}
          >
            <img src="/icons/trash.png" alt="Удалить" />
            Удалить
          </button>

          <button
            type="button"
            className={styles.textButton}
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Отмена
          </button>

          <button
            type="button"
            className={styles.secondaryButton}
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Сохранение..." : "Изменить"}
          </button>
        </div>
      </div>

      <AmendmentModal
        isOpen={isCreateAmendmentOpen}
        title="Добавить доп. соглашение"
        submitText="Добавить"
        isSubmitting={isSubmitting}
        onClose={() => setIsCreateAmendmentOpen(false)}
        onSubmit={handleAddAmendment}
      />
      <EditAmendmentModal
        isOpen={isEditAmendmentOpen}
        amendment={selectedAmendment}
        onClose={handleCloseEditAmendment}
        onSave={handleSaveLocalAmendment}
        onDelete={handleDeleteLocalAmendment}
      />
    </>
  );
}