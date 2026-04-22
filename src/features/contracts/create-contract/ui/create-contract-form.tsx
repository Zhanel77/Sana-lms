"use client";

import { useMemo, useState } from "react";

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
  onSubmit: (payload: CreateContractSubmitPayload) => void | Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
}

type AmendmentDraft = {
  number: string;
  date: string;
  amountKzt: string;
};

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

const INITIAL_AMENDMENT_DRAFT: AmendmentDraft = {
  number: "",
  date: "",
  amountKzt: "",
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
  onSubmit,
  onCancel,
  isSubmitting = false,
}: Props) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [amendments, setAmendments] = useState<Amendment[]>([]);
  const [isAmendmentModalOpen, setIsAmendmentModalOpen] = useState(false);
  const [amendmentDraft, setAmendmentDraft] = useState<AmendmentDraft>(
    INITIAL_AMENDMENT_DRAFT,
  );

  const supplierOptions = useMemo(() => suppliers, [suppliers]);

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
        nextErrors.endDate =
          "Дата окончания должна быть позже даты подписания";
      }
    }

    if (!form.amountKzt.trim()) {
      nextErrors.amountKzt = "Введите сумму договора";
    } else if (toNumber(form.amountKzt) <= 0 || Number.isNaN(toNumber(form.amountKzt))) {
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

    setAmendmentDraft(INITIAL_AMENDMENT_DRAFT);
    setIsAmendmentModalOpen(true);
  }

  function handleCloseAmendmentModal() {
    setIsAmendmentModalOpen(false);
    setAmendmentDraft(INITIAL_AMENDMENT_DRAFT);
  }

  function handleSaveAmendment() {
    const number = amendmentDraft.number.trim();
    const date = amendmentDraft.date;
    const amount = toNumber(amendmentDraft.amountKzt);

    if (!number || !date || Number.isNaN(amount) || amount <= 0) {
      return;
    }

    setAmendments([
      {
        id: crypto.randomUUID(),
        number,
        date,
        amountKzt: amount,
        fileName: null,
      },
    ]);

    handleCloseAmendmentModal();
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
            disabled={isSubmitting}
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
          <label className={styles.label}>Сумма договора в иностранной валюте</label>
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
          <input
            className={styles.fileInput}
            type="file"
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={(event) => {
              const selectedFile = event.target.files?.[0] ?? null;
              setFile(selectedFile);

              setErrors((prev) => {
                if (!prev.file) return prev;
                const next = { ...prev };
                delete next.file;
                return next;
              });
            }}
            disabled={isSubmitting}
          />
          {errors.file ? (
            <span className={styles.errorText}>{errors.file}</span>
          ) : null}
        </div>

        <button
          type="button"
          className={styles.primaryButton}
          onClick={handleOpenAmendmentModal}
          disabled={amendments.length >= 1 || isSubmitting}
        >
          Добавить доп. соглашение
        </button>

        {amendments.length > 0 ? (
          <div className={styles.amendmentsSection}>
            {amendments.map((amendment) => (
              <div key={amendment.id} className={styles.amendmentItem}>
                <div className={styles.amendmentTitle}>
                  Доп. соглашение №{amendment.number}
                </div>
                <div className={styles.amendmentMeta}>
                  <span>{amendment.date}</span>
                  <span>{formatMoney(amendment.amountKzt)}</span>
                </div>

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
            <span className={styles.summarySubtitle}>С доп. соглашением</span>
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

      {isAmendmentModalOpen ? (
        <>
          <div className={styles.overlay} onClick={handleCloseAmendmentModal} />

          <div className={styles.modalLayer}>
            <div
              className={styles.modal}
              onClick={(event) => event.stopPropagation()}
            >
              <div className={styles.headerRow}>
                <h2 className={styles.modalTitle}>
                  Добавить доп. соглашение
                </h2>

                <button
                  type="button"
                  onClick={handleCloseAmendmentModal}
                  className={styles.closeButton}
                  aria-label="Закрыть"
                  disabled={isSubmitting}
                >
                  ×
                </button>
              </div>

              <div className={styles.body}>
                <div className={styles.field}>
                  <label className={styles.label}>Номер доп. соглашения</label>
                  <input
                    className={styles.input}
                    type="text"
                    value={amendmentDraft.number}
                    onChange={(event) =>
                      setAmendmentDraft((prev) => ({
                        ...prev,
                        number: event.target.value,
                      }))
                    }
                    placeholder="Введите номер"
                    disabled={isSubmitting}
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Дата</label>
                  <input
                    className={styles.input}
                    type="date"
                    value={amendmentDraft.date}
                    onChange={(event) =>
                      setAmendmentDraft((prev) => ({
                        ...prev,
                        date: event.target.value,
                      }))
                    }
                    disabled={isSubmitting}
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Сумма</label>
                  <input
                    className={styles.input}
                    type="text"
                    inputMode="decimal"
                    value={amendmentDraft.amountKzt}
                    onChange={(event) =>
                      setAmendmentDraft((prev) => ({
                        ...prev,
                        amountKzt: sanitizeDecimalInput(event.target.value),
                      }))
                    }
                    placeholder="Введите сумму"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div className={styles.footer}>
                <button
                  type="button"
                  className={styles.textButton}
                  onClick={handleCloseAmendmentModal}
                  disabled={isSubmitting}
                >
                  Отмена
                </button>
                <button
                  type="button"
                  className={styles.secondaryButton}
                  onClick={handleSaveAmendment}
                  disabled={isSubmitting}
                >
                  Добавить
                </button>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}