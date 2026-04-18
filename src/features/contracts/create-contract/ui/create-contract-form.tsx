"use client";

import { useMemo, useState } from "react";
import styles from "./create-contract-modal.module.scss";
import {
  AmendmentModal,
  type AmendmentFormValues,
} from "@/features/contracts/amendment-form/ui/amendment-form-modal";

export interface Amendment {
  id: string;
  number: string;
  date: string;
  amountKzt: number;
  fileName: string | null;
}

export interface CreateContractSubmitPayload {
  supplierId: string;
  contractNumber: string;
  signedAt: string;
  endDate: string;
  vatPercent: number;
  amountKzt: number;
  foreignAmount?: number;
  foreignCurrency?: string;
  file?: File;
  amendments: Amendment[];
}

interface Props {
  onSubmit: (payload: CreateContractSubmitPayload) => void;
  onCancel: () => void;
}

interface AmendmentDraft {
  number: string;
  date: string;
  amount: string;
  fileName: string;
  file?: File | null;
}

const initialAmendmentDraft: AmendmentDraft = {
  number: "",
  date: "",
  amount: "",
  fileName: "",
};

export function CreateContractForm({ onSubmit, onCancel }: Props) {
  const [form, setForm] = useState({
    supplierId: "",
    contractNumber: "",
    signedAt: "",
    endDate: "",
    vatPercent: "",
    amountKzt: "",
    foreignAmount: "",
    foreignCurrency: "",
  });

  const [file, setFile] = useState<File | undefined>();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [amendments, setAmendments] = useState<Amendment[]>([]);
  const [isAmendmentModalOpen, setIsAmendmentModalOpen] = useState(false);
  const [amendmentDraft, setAmendmentDraft] =
    useState<AmendmentDraft>(initialAmendmentDraft);
  const [amendmentErrors, setAmendmentErrors] = useState<Record<string, string>>(
    {},
  );

  function handleChange(key: string, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function getFieldClass(hasError?: string) {
    return hasError ? `${styles.input} ${styles.inputError}` : styles.input;
  }

  function getSelectClass(hasError?: string) {
    return hasError ? `${styles.select} ${styles.inputError}` : styles.select;
  }

  function sanitizeDecimalInput(value: string) {
    return value.replace(/[^0-9.,]/g, "");
  }

  function isPositiveNumber(value: string) {
    return /^\d+([.,]\d+)?$/.test(value.trim());
  }

  function toNumber(value: string) {
    return Number(value.replace(",", "."));
  }

  function validate() {
    const newErrors: Record<string, string> = {};

    if (!form.supplierId.trim()) {
      newErrors.supplierId = "Выберите поставщика";
    }

    if (!form.contractNumber.trim()) {
      newErrors.contractNumber = "Введите номер договора";
    }

    if (!form.signedAt.trim()) {
      newErrors.signedAt = "Выберите дату подписания";
    }

    if (!form.endDate.trim()) {
      newErrors.endDate = "Выберите дату истечения";
    }

    if (!form.vatPercent.trim()) {
      newErrors.vatPercent = "Введите процент НДС";
    } else if (!isPositiveNumber(form.vatPercent)) {
      newErrors.vatPercent = "Введите корректный процент НДС";
    } else {
      const vatPercent = toNumber(form.vatPercent);

      if (Number.isNaN(vatPercent) || vatPercent < 0) {
        newErrors.vatPercent = "Введите корректный процент НДС";
      }
    }

    if (!form.amountKzt.trim()) {
      newErrors.amountKzt = "Введите сумму договора";
    } else if (!isPositiveNumber(form.amountKzt)) {
      newErrors.amountKzt = "Введите только положительное число";
    } else {
      const amount = toNumber(form.amountKzt);

      if (Number.isNaN(amount) || amount <= 0) {
        newErrors.amountKzt = "Сумма должна быть больше 0";
      }
    }

    if (form.foreignAmount.trim()) {
      if (!isPositiveNumber(form.foreignAmount)) {
        newErrors.foreignAmount = "Введите корректную сумму";
      } else {
        const foreignAmount = toNumber(form.foreignAmount);

        if (Number.isNaN(foreignAmount) || foreignAmount <= 0) {
          newErrors.foreignAmount = "Сумма должна быть больше 0";
        }
      }
    }

    if (form.foreignAmount.trim() && !form.foreignCurrency.trim()) {
      newErrors.foreignCurrency = "Укажите валюту";
    }

    if (form.signedAt && form.endDate) {
      const signedAt = new Date(form.signedAt).getTime();
      const endDate = new Date(form.endDate).getTime();

      if (endDate <= signedAt) {
        newErrors.endDate = "Дата истечения должна быть позже даты подписания";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function validateAmendment() {
    const newErrors: Record<string, string> = {};

    if (!amendmentDraft.number.trim()) {
      newErrors.number = "Введите номер доп. соглашения";
    }

    if (!amendmentDraft.date.trim()) {
      newErrors.date = "Выберите дату";
    }

    if (!amendmentDraft.amount.trim()) {
      newErrors.amount = "Введите сумму";
    } else if (!isPositiveNumber(amendmentDraft.amount)) {
      newErrors.amount = "Введите только положительное число";
    } else {
      const amount = toNumber(amendmentDraft.amount);

      if (Number.isNaN(amount) || amount <= 0) {
        newErrors.amount = "Сумма должна быть больше 0";
      }
    }

    setAmendmentErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleAddAmendment() {
    if (!validateAmendment()) {
      return;
    }

    const newAmendment: Amendment = {
      id: crypto.randomUUID(),
      number: amendmentDraft.number.trim(),
      date: amendmentDraft.date,
      amountKzt: toNumber(amendmentDraft.amount),
      fileName: amendmentDraft.fileName?.trim() || null,
    };

    setAmendments((prev) => [...prev, newAmendment]);
    setAmendmentDraft(initialAmendmentDraft);
    setAmendmentErrors({});
    setIsAmendmentModalOpen(false);
  }

  function handleDeleteAmendment(id: string) {
    setAmendments((prev) => prev.filter((item) => item.id !== id));
  }

  function handleSubmit() {
    if (!validate()) return;

    onSubmit({
      supplierId: form.supplierId,
      contractNumber: form.contractNumber.trim(),
      signedAt: form.signedAt,
      endDate: form.endDate,
      vatPercent: toNumber(form.vatPercent || "0"),
      amountKzt: toNumber(form.amountKzt),
      foreignAmount: form.foreignAmount.trim()
        ? toNumber(form.foreignAmount)
        : undefined,
      foreignCurrency: form.foreignCurrency.trim() || undefined,
      file,
      amendments,
    });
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
            className={getSelectClass(errors.supplierId)}
            value={form.supplierId}
            onChange={(e) => handleChange("supplierId", e.target.value)}
          >
            <option value="">Выберите поставщика</option>
            <option value="supplier-1">АО «Растория»</option>
            <option value="supplier-2">ИП «Курмагазы күй»</option>
          </select>
          {errors.supplierId && (
            <span className={styles.errorText}>{errors.supplierId}</span>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Номер договора *</label>
          <input
            className={getFieldClass(errors.contractNumber)}
            placeholder="Номер"
            value={form.contractNumber}
            onChange={(e) => handleChange("contractNumber", e.target.value)}
          />
          {errors.contractNumber && (
            <span className={styles.errorText}>{errors.contractNumber}</span>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Дата подписания *</label>
          <input
            type="date"
            className={getFieldClass(errors.signedAt)}
            value={form.signedAt}
            onChange={(e) => handleChange("signedAt", e.target.value)}
          />
          {errors.signedAt && (
            <span className={styles.errorText}>{errors.signedAt}</span>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Дата истечения *</label>
          <input
            type="date"
            className={getFieldClass(errors.endDate)}
            value={form.endDate}
            onChange={(e) => handleChange("endDate", e.target.value)}
          />
          {errors.endDate && (
            <span className={styles.errorText}>{errors.endDate}</span>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Процент НДС (Нет НДС - 0)</label>
          <input
            type="text"
            className={getFieldClass(errors.vatPercent)}
            placeholder="Введите процент НДС"
            value={form.vatPercent}
            onChange={(e) =>
              handleChange("vatPercent", sanitizeDecimalInput(e.target.value))
            }
          />
          {errors.vatPercent && (
            <span className={styles.errorText}>{errors.vatPercent}</span>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Сумма договора *</label>
          <input
            type="text"
            className={getFieldClass(errors.amountKzt)}
            placeholder="Введите сумму"
            value={form.amountKzt}
            onChange={(e) =>
              handleChange("amountKzt", sanitizeDecimalInput(e.target.value))
            }
          />
          {errors.amountKzt && (
            <span className={styles.errorText}>{errors.amountKzt}</span>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Сумма договора в иностранной валюте</label>
          <input
            type="text"
            className={getFieldClass(errors.foreignAmount)}
            placeholder="Введите сумму"
            value={form.foreignAmount}
            onChange={(e) =>
              handleChange("foreignAmount", sanitizeDecimalInput(e.target.value))
            }
          />
          {errors.foreignAmount && (
            <span className={styles.errorText}>{errors.foreignAmount}</span>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>
            Введите иностранную валюту (ISO 4217)
          </label>
          <input
            className={getFieldClass(errors.foreignCurrency)}
            placeholder="3-х буквенный код валюты"
            value={form.foreignCurrency}
            onChange={(e) =>
              handleChange("foreignCurrency", e.target.value.toUpperCase())
            }
          />
          {errors.foreignCurrency && (
            <span className={styles.errorText}>{errors.foreignCurrency}</span>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Загрузить файл договора</label>
          <input
            type="file"
            className={styles.fileInput}
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => setFile(e.target.files?.[0])}
          />
        </div>

        <button
          type="button"
          className={styles.primaryButton}
          onClick={() => setIsAmendmentModalOpen(true)}
        >
          Добавить Доп. Соглашение
        </button>

        {amendments.length > 0 ? (
          <div className={styles.amendmentsSection}>
            {amendments.map((item) => (
              <div key={item.id} className={styles.amendmentItem}>
                <div className={styles.amendmentTitle}>
                  Доп. соглашение {item.number} {formatDisplayDate(item.date)}
                </div>
                <div className={styles.amendmentAmount}>
                  {formatMoney(item.amountKzt)}
                </div>
              </div>
            ))}

            <div className={styles.summary}>
              <div className={styles.summaryText}>
                <span className={styles.summaryTitle}>Сумма договора</span>
                <span className={styles.summarySubtitle}>С доп. соглашением</span>
              </div>

              <div className={styles.summaryAmount}>{formatMoney(total)}</div>
            </div>
          </div>
        ) : (
          <div className={styles.summary}>
            <div className={styles.summaryText}>
              <span className={styles.summaryTitle}>Сумма договора</span>
              <span className={styles.summarySubtitle}>С доп. соглашением</span>
            </div>

            <div className={styles.summaryAmount}>{formatMoney(total)}</div>
          </div>
        )}

        <div className={styles.footer}>
          <button
            type="button"
            className={styles.textButton}
            onClick={onCancel}
          >
            Отмена
          </button>

          <button
            type="button"
            className={styles.secondaryButton}
            onClick={handleSubmit}
          >
            Добавить
          </button>
        </div>
      </div>

        <AmendmentModal
          isOpen={isAmendmentModalOpen}
          title="Добавить доп. соглашение"
          submitText="Добавить"
          onClose={() => setIsAmendmentModalOpen(false)}
          onSubmit={(values: AmendmentFormValues) => {
            setAmendments((prev) => [
              ...prev,
              {
                id: crypto.randomUUID(),
                number: values.number.trim(),
                date: values.date,
                amountKzt: Number(values.amount.replace(",", ".")),
                fileName: values.fileName || null,
              },
            ]);

            setIsAmendmentModalOpen(false);
          }}
        />
    </>
  );
}

function formatMoney(value: number): string {
  return new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatDisplayDate(value: string): string {
  if (!value) return "";

  return new Intl.DateTimeFormat("ru-RU").format(new Date(value));
}