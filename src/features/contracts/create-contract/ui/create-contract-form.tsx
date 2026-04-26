"use client";

import { FileInput } from "@mantine/core";
import { useMemo, useState } from "react";

import {
  AmendmentModal,
  type AmendmentFormValues,
} from "@/features/contracts/amendment-form/ui/amendment-form-modal";
import type { SupplierDto } from "@/infrastructure/api/contracts/contracts-api";
import styles from "./create-contract-modal.module.scss";

type Amendment = {
  id: string;
  number: string;
  date: string;
  amountKzt: number;
  fileName: string | null;
};

export type CreateContractSubmitPayload = {
  supplierId: string;
  contractNumber: string;
  signedAt: string;
  endDate: string;
  vatPercent: number;
  amountKzt: number;
  foreignAmount?: number;
  foreignCurrency?: string;
  file: File | null;
  amendments: Amendment[];
};

type FormState = {
  supplierId: string;
  contractNumber: string;
  signedAt: string;
  endDate: string;
  vatPercent: string;
  amountKzt: string;
  foreignAmount: string;
  foreignCurrency: string;
};

type FormErrors = Partial<Record<keyof FormState | "file", string>>;

interface Props {
  suppliers: SupplierDto[];
  preselectedSupplierId?: string | null;
  onSubmit: (payload: CreateContractSubmitPayload) => void | Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
}

const INITIAL_FORM: FormState = {
  supplierId: "",
  contractNumber: "",
  signedAt: "",
  endDate: "",
  vatPercent: "",
  amountKzt: "",
  foreignAmount: "",
  foreignCurrency: "",
};

function toNumber(value: string) {
  return Number(value.replace(",", "."));
}

function sanitizeDecimalInput(value: string) {
  return value.replace(/[^0-9.,]/g, "");
}

function formatMoney(value: number) {
  return new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}

export function CreateContractForm({
  suppliers,
  preselectedSupplierId,
  onSubmit,
  onCancel,
  isSubmitting = false,
}: Props) {
  const [form, setForm] = useState<FormState>({
    ...INITIAL_FORM,
    supplierId: preselectedSupplierId ?? "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [amendments, setAmendments] = useState<Amendment[]>([]);
  const [isAmendmentModalOpen, setIsAmendmentModalOpen] = useState(false);

  const supplierOptions = useMemo(() => {
    if (!preselectedSupplierId) return suppliers;
    return suppliers.filter((supplier) => supplier.id === preselectedSupplierId);
  }, [suppliers, preselectedSupplierId]);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));

    setErrors((prev) => {
      if (!prev[key]) return prev;

      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function validate() {
    const nextErrors: FormErrors = {};

    if (!form.supplierId) {
      nextErrors.supplierId = "Выберите поставщика";
    }

    if (!form.contractNumber.trim()) {
      nextErrors.contractNumber = "Введите номер договора";
    }

    if (!form.signedAt) {
      nextErrors.signedAt = "Укажите дату подписания";
    }

    if (!form.endDate) {
      nextErrors.endDate = "Укажите дату окончания";
    }

    if (form.signedAt && form.endDate) {
      const signedAtDate = new Date(form.signedAt);
      const endDate = new Date(form.endDate);

      if (endDate <= signedAtDate) {
        nextErrors.endDate = "Дата окончания должна быть позже даты подписания";
      }
    }

    if (!form.amountKzt.trim()) {
      nextErrors.amountKzt = "Введите сумму договора";
    } else if (
      Number.isNaN(toNumber(form.amountKzt)) ||
      toNumber(form.amountKzt) <= 0
    ) {
      nextErrors.amountKzt = "Сумма должна быть больше 0";
    }

    if (form.vatPercent.trim()) {
      const vat = toNumber(form.vatPercent);

      if (Number.isNaN(vat) || vat < 0) {
        nextErrors.vatPercent = "Введите корректный НДС";
      }
    }

    if (form.foreignAmount.trim()) {
      const foreignAmount = toNumber(form.foreignAmount);

      if (Number.isNaN(foreignAmount) || foreignAmount < 0) {
        nextErrors.foreignAmount = "Введите корректную сумму";
      }
    }

    if (form.foreignCurrency.trim() && !form.foreignAmount.trim()) {
      nextErrors.foreignAmount = "Укажите сумму в валюте";
    }

    if (file && file.size === 0) {
      nextErrors.file = "Файл пустой";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit() {
    if (!validate()) return;

    await onSubmit({
      supplierId: form.supplierId,
      contractNumber: form.contractNumber.trim(),
      signedAt: form.signedAt,
      endDate: form.endDate,
      vatPercent: form.vatPercent.trim() ? toNumber(form.vatPercent) : 0,
      amountKzt: toNumber(form.amountKzt),
      foreignAmount: form.foreignAmount.trim()
        ? toNumber(form.foreignAmount)
        : undefined,
      foreignCurrency: form.foreignCurrency.trim() || undefined,
      file,
      amendments,
    });
  }

  function handleOpenAmendmentModal() {
    if (amendments.length >= 1) return;
    setIsAmendmentModalOpen(true);
  }

  async function handleAddAmendment(
    values: AmendmentFormValues,
    file: File | null
  ) {
    const amountKzt = Number(values.amount.replace(",", "."));

    setAmendments([
      {
        id: crypto.randomUUID(),
        number: values.number.trim(),
        date: values.date,
        amountKzt,
        fileName: file?.name ?? null,
      },
    ]);

    setIsAmendmentModalOpen(false);
  }

  function handleRemoveAmendment(id: string) {
    setAmendments((prev) => prev.filter((item) => item.id !== id));
  }

  const total = useMemo(() => {
    const baseAmount = toNumber(form.amountKzt || "0") || 0;
    const amendmentsTotal = amendments.reduce(
      (sum, item) => sum + item.amountKzt,
      0,
    );

    return baseAmount + amendmentsTotal;
  }, [amendments, form.amountKzt]);

  return (
    <>
      <div className={styles.body}>
        <div className={styles.field}>
          <label className={styles.label}>Поставщик *</label>
          <select
            className={styles.input}
            value={form.supplierId}
            onChange={(event) => updateField("supplierId", event.target.value)}
            disabled={isSubmitting || Boolean(preselectedSupplierId)}
          >
            <option value="">Выберите поставщика</option>
            {supplierOptions.map((supplier) => (
              <option key={supplier.id} value={supplier.id}>
                {supplier.name}
              </option>
            ))}
          </select>
          {errors.supplierId ? (
            <span className={styles.errorText}>{errors.supplierId}</span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Номер договора *</label>
          <input
            className={styles.input}
            type="text"
            value={form.contractNumber}
            onChange={(event) =>
              updateField("contractNumber", event.target.value)
            }
            placeholder="Номер"
            disabled={isSubmitting}
          />
          {errors.contractNumber ? (
            <span className={styles.errorText}>{errors.contractNumber}</span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Дата подписания *</label>
          <input
            className={styles.input}
            type="date"
            value={form.signedAt}
            onChange={(event) => updateField("signedAt", event.target.value)}
            disabled={isSubmitting}
          />
          {errors.signedAt ? (
            <span className={styles.errorText}>{errors.signedAt}</span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Дата истечения *</label>
          <input
            className={styles.input}
            type="date"
            value={form.endDate}
            onChange={(event) => updateField("endDate", event.target.value)}
            disabled={isSubmitting}
          />
          {errors.endDate ? (
            <span className={styles.errorText}>{errors.endDate}</span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Процент НДС (Нет НДС - 0)</label>
          <input
            className={styles.input}
            type="text"
            inputMode="decimal"
            value={form.vatPercent}
            onChange={(event) =>
              updateField("vatPercent", sanitizeDecimalInput(event.target.value))
            }
            placeholder="Введите процент НДС"
            disabled={isSubmitting}
          />
          {errors.vatPercent ? (
            <span className={styles.errorText}>{errors.vatPercent}</span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Сумма договора *</label>
          <input
            className={styles.input}
            type="text"
            inputMode="decimal"
            value={form.amountKzt}
            onChange={(event) =>
              updateField("amountKzt", sanitizeDecimalInput(event.target.value))
            }
            placeholder="Введите сумму"
            disabled={isSubmitting}
          />
          {errors.amountKzt ? (
            <span className={styles.errorText}>{errors.amountKzt}</span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>
            Сумма договора в иностранной валюте
          </label>
          <input
            className={styles.input}
            type="text"
            inputMode="decimal"
            value={form.foreignAmount}
            onChange={(event) =>
              updateField(
                "foreignAmount",
                sanitizeDecimalInput(event.target.value),
              )
            }
            placeholder="Введите сумму"
            disabled={isSubmitting}
          />
          {errors.foreignAmount ? (
            <span className={styles.errorText}>{errors.foreignAmount}</span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>
            Введите иностранную валюту (ISO 4217)
          </label>
          <input
            className={styles.input}
            type="text"
            value={form.foreignCurrency}
            onChange={(event) =>
              updateField("foreignCurrency", event.target.value.toUpperCase())
            }
            placeholder="3-х буквенный код валюты"
            disabled={isSubmitting}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Загрузить файл договора</label>
          <FileInput
            placeholder="Выберите файл"
            accept=".pdf,.png,.jpg,.jpeg"
            value={file}
            onChange={(selectedFile) => {
              setFile(selectedFile);

              setErrors((prev) => {
                if (!prev.file) return prev;
                const next = { ...prev };
                delete next.file;
                return next;
              });
            }}
            disabled={isSubmitting}
            error={errors.file}
            radius="8px"    
          />
        </div>

        {/* <button
          type="button"
          className={styles.amendmentButton}
          onClick={handleOpenAmendmentModal}
          disabled={amendments.length >= 1 || isSubmitting}
        >
          Добавить доп. соглашение
        </button> */}

        {amendments.length > 0 ? (
          <div className={styles.amendmentsSection}>
            {amendments.map((amendment) => (
              <div key={amendment.id} className={styles.amendmentItem}>
                <div className={styles.amendmentTitle}>
                  Доп. соглашение №{amendment.number}
                </div>
                <div className={styles.amendmentAmount}>
                  {formatMoney(amendment.amountKzt)}
                </div>
                {amendment.fileName ? (
                  <div className={styles.amendmentAmount}>
                    {amendment.fileName}
                  </div>
                ) : null}

                <button
                  type="button"
                  className={styles.textButton}
                  onClick={() => handleRemoveAmendment(amendment.id)}
                  disabled={isSubmitting}
                >
                  Удалить
                </button>
              </div>
            ))}
          </div>
        ) : null}

        <div className={styles.summary}>
          <div className={styles.summaryText}>
            <span className={styles.summaryTitle}>Сумма договора</span>
            {/* <span className={styles.summarySubtitle}>С доп. соглашением</span> */}
          </div>

          <div className={styles.summaryAmount}>{formatMoney(total)}</div>
        </div>
      </div>

      <div className={styles.footer}>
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
          {isSubmitting ? "Добавление..." : "Добавить"}
        </button>
      </div>

      <AmendmentModal
        isOpen={isAmendmentModalOpen}
        title="Добавить доп. соглашение"
        submitText="Добавить"
        isSubmitting={isSubmitting}
        onClose={() => setIsAmendmentModalOpen(false)}
        onSubmit={handleAddAmendment}
      />
    </>
  );
}