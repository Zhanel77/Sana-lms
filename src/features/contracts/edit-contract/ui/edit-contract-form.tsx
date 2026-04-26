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
// import {
//   EditAmendmentModal,
//   type EditableAmendment,
// } from "./edit-amendment";
import { FileInput } from "@mantine/core";

interface Props {
  contract: Contract;
  onCancel: () => void;
  onRequestDelete?: (contractId: string) => void;
  onSuccess: (contract: Contract) => void | Promise<void>;
}

type EditContractFormState = {
  supplierId: string;
  number: string;
  signedAt: string;
  endDate: string;
  vatPercent: string;

  amountKzt: string;
  foreignAmount: string;
  foreignCurrency: string;

  file: File | null;
  fileName: string;
};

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
    supplierId: contract.supplierId,
    number: contract.number,
    signedAt: toDateInputValue(contract.signedDate),
    endDate: toDateInputValue(contract.endDate),
    vatPercent: String(contract.vatPercent ?? 0),

    amountKzt: String(contract.amountKzt ?? ""),
    foreignAmount: String(contract.amountWithVatKzt ?? ""),
    foreignCurrency: contract.currency ?? "KZT",

    file: null,
    fileName: contract.fileName ?? "",
  });

  const [history, setHistory] = useState<HistoryTableItem[]>(
    contract.history ?? [],
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  // const [isCreateAmendmentOpen, setIsCreateAmendmentOpen] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  // const [localAmendments, setLocalAmendments] = useState(contract.amendments ?? []);
  // const [selectedAmendment, setSelectedAmendment] =
  //   useState<EditableAmendment | null>(null);
  // const [isEditAmendmentOpen, setIsEditAmendmentOpen] = useState(false);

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

    if (!form.number.trim()) {
      nextErrors.number = "Введите номер договора";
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

    if (!form.foreignAmount.trim()) {
      nextErrors.foreignAmount = "Введите сумму";
    } else {
      const value = toNumber(form.foreignAmount);

      if (Number.isNaN(value) || value < 0) {
        nextErrors.foreignAmount = "Введите корректную сумму";
      }
    }

    if (!form.amountKzt.trim()) {
      nextErrors.amountKzt = "Введите сумму";
    } else {
      const value = toNumber(form.amountKzt);

      if (Number.isNaN(value) || value < 0) {
        nextErrors.amountKzt = "Введите корректную сумму";
      }
    }

    if (!form.foreignCurrency.trim()) {
      nextErrors.foreignCurrency = "Укажите валюту";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit() {
    if (!validate()) return;

    try {
      setIsSubmitting(true);

      let updatedDto = await updateContract(contract.id, {
        contract_number: form.number.trim(),
        vat_flag: toNumber(form.vatPercent),
        signed_date: form.signedAt,
        end_date: form.endDate,
        amount: toNumber(form.amountKzt),
        amount_currency: form.foreignAmount.trim()
          ? toNumber(form.foreignAmount)
          : 0,
        currency: form.foreignCurrency.trim() || "KZT",
        balance_at_year_end: contract.balanceAtYearEnd ?? 0,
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

  function toDateInputValue(value?: string | null) {
    if (!value) return "";
    return value.slice(0, 10);
  }

  // async function handleAddAmendment(
  //   values: AmendmentFormValues,
  //   file: File | null,
  // ): Promise<void> {
  //   try {
  //     setIsSubmitting(true);

  //     const amount = Number(values.amount.replace(",", "."));

  //     let updatedDto = await addAmendment(contract.id, {
  //       amendment_number: values.number.trim(),
  //       amendment_date: values.date,
  //       amendment_amount: amount,
  //     });

  //     if (file) {
  //       updatedDto = await uploadContractFile(contract.id, file);
  //     }

  //     const updatedContract = mapContractFromDto(updatedDto, {
  //       id: contract.supplierId,
  //       client_id: "",
  //       type: "",
  //       name: contract.supplierName,
  //       bin_or_iin: "",
  //       local_content_pct: 0,
  //       is_active: true,
  //     });

  //     setIsCreateAmendmentOpen(false);
  //     await onSuccess(updatedContract);
  //   } catch (error) {
  //     console.error(error);

  //     if (isAPIError(error) && error.status === 409) {
  //       alert("Для этого договора дополнительное соглашение уже существует");
  //       return;
  //     }

  //     alert("Не удалось добавить дополнительное соглашение");
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // }

  const total = useMemo(() => {
    return toNumber(form.amountKzt || "0") || 0;
  }, [form.amountKzt]);

  // const total = useMemo(() => {
  //   const baseAmount = toNumber(form.amountKzt || "0") || 0;

  //   const amendmentsTotal = localAmendments.reduce(
  //     (sum, item) => sum + item.amountKzt,
  //     0,
  //   );

  //   return baseAmount + amendmentsTotal;
  // }, [form.amountKzt, localAmendments]);

  // function handleOpenEditAmendment(amendment: EditableAmendment) {
  //   setSelectedAmendment(amendment);
  //   setIsEditAmendmentOpen(true);
  // }

  // function handleCloseEditAmendment() {
  //   setSelectedAmendment(null);
  //   setIsEditAmendmentOpen(false);
  // }

  // function handleSaveLocalAmendment(updatedAmendment: EditableAmendment) {
  //   setLocalAmendments((prev) =>
  //     prev.map((item) =>
  //       item.id === updatedAmendment.id ? updatedAmendment : item,
  //     ),
  //   );

  //   setHistory((prev) => [
  //     {
  //       id: crypto.randomUUID(),
  //       date: new Date().toISOString(),
  //       user: "Администратор",
  //       action: "AMENDMENT_UPDATED_LOCAL",
  //       changes: `Локально изменено доп. соглашение ${updatedAmendment.number}`,
  //     },
  //     ...prev,
  //   ]);

  //   handleCloseEditAmendment();
  // }

  // function handleDeleteLocalAmendment(amendmentId: string) {
  //   setLocalAmendments((prev) => prev.filter((item) => item.id !== amendmentId));
  //   handleCloseEditAmendment();
  // }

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
            className={getFieldClass(errors.number)}
            placeholder="Номер"
            value={form.number}
            onChange={(e) => handleChange("number", e.target.value)}
            disabled={isSubmitting}
          />
          {errors.number ? (
            <span className={styles.errorText}>{errors.number}</span>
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
        <label className={styles.label}>Процент НДС (Нету НДС - 0) *</label>
        <input
          className={getFieldClass(errors.vatPercent)}
          placeholder="Введите процент НДС"
          value={form.vatPercent}
          onChange={(e) =>
            handleChange("vatPercent", sanitizeDecimalInput(e.target.value))
          }
          disabled={isSubmitting}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Сумма договора *</label>
        <input
          className={getFieldClass(errors.amountKzt)}
          placeholder="Введите сумму"
          value={form.amountKzt}
          onChange={(event) =>
            handleChange("amountKzt", sanitizeDecimalInput(event.target.value))
          }
          disabled={isSubmitting}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>
          Сумма договора в иностранной валюте
        </label>
        <input
          className={getFieldClass(errors.foreignAmount)}
          placeholder="Введите сумму"
          value={form.foreignAmount}
          onChange={(event) =>
            handleChange("foreignAmount", sanitizeDecimalInput(event.target.value))
          }
          disabled={isSubmitting}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>
          Введите иностранную валюту (ISO 4217)
        </label>
        <input
          className={styles.input}
          placeholder="3-х буквенный код валюты"
          value={form.foreignCurrency}
          onChange={(event) =>
            handleChange("foreignCurrency", event.target.value.toUpperCase())
          }
          disabled={isSubmitting}
        />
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
        {/* <button
          type="button"
          className={styles.amendmentButton}
          onClick={() => setIsCreateAmendmentOpen(true)}
          disabled={contract.amendments.length >= 1 || isSubmitting}
        >
          Добавить доп. соглашение
        </button> */}

        {/* {localAmendments.length > 0 ? (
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
        ) : null} */}

        <div className={styles.summary}>
          <div className={styles.summaryText}>
            <span className={styles.summaryTitle}>Сумма договора</span>
            {/* <span className={styles.summarySubtitle}>С доп. соглашением</span> */}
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

      {/* <AmendmentModal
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
      /> */}
    </>
  );
}