"use client";

import { useEffect, useState } from "react";
import styles from "@/features/contracts/create-contract/ui/create-contract-modal.module.scss";
import type { Contract } from "@/entities/contract/model/contract.types";

export interface AmendmentFormValues {
  number: string;
  date: string;
  amount: string;
  fileName: string;
  file: File | null;
}

interface AmendmentModalProps {
  isOpen: boolean;
  contract?: Contract | null;
  title?: string;
  submitText?: string;
  onClose: () => void;
  onSubmit: (values: AmendmentFormValues) => void | Promise<void>;
}

const initialState: AmendmentFormValues = {
  number: "",
  date: "",
  amount: "",
  fileName: "",
  file: null,
};

export function AmendmentModal({
  isOpen,
  contract,
  title,
  submitText,
  onClose,
  onSubmit,
}: AmendmentModalProps) {
  const [form, setForm] = useState<AmendmentFormValues>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      setForm(initialState);
      setErrors({});
    }
  }, [isOpen]);

  function sanitizeDecimalInput(value: string) {
    return value.replace(/[^0-9.,]/g, "");
  }

  function toNumber(value: string) {
    return Number(value.replace(",", "."));
  }

  function getFieldClass(hasError?: string) {
    return hasError ? `${styles.input} ${styles.inputError}` : styles.input;
  }

  function validate() {
    const nextErrors: Record<string, string> = {};

    if (!form.number.trim()) {
      nextErrors.number = "Введите номер соглашения";
    }

    if (!form.date.trim()) {
      nextErrors.date = "Выберите дату";
    }

    if (!form.amount.trim()) {
      nextErrors.amount = "Введите сумму";
    } else {
      const amount = toNumber(form.amount);

      if (Number.isNaN(amount) || amount <= 0) {
        nextErrors.amount = "Сумма должна быть больше 0";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit() {
    if (!validate()) {
      return;
    }

    onSubmit(form);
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
            <h2 className={styles.modalTitle}>{title}</h2>

            <button
              type="button"
              onClick={onClose}
              className={styles.closeButton}
              aria-label="Закрыть"
            >
              ×
            </button>
          </div>

          <div className={styles.body}>
            <div className={styles.field}>
              <label className={styles.label}>Номер соглашения *</label>
              <input
                className={getFieldClass(errors.number)}
                value={form.number}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    number: e.target.value,
                  }))
                }
              />
              {errors.number ? (
                <span className={styles.errorText}>{errors.number}</span>
              ) : null}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Дата подписания *</label>
              <input
                type="date"
                className={getFieldClass(errors.date)}
                value={form.date}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    date: e.target.value,
                  }))
                }
              />
              {errors.date ? (
                <span className={styles.errorText}>{errors.date}</span>
              ) : null}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Сумма соглашения *</label>
              <input
                type="text"
                className={getFieldClass(errors.amount)}
                value={form.amount}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    amount: sanitizeDecimalInput(e.target.value),
                  }))
                }
              />
              {errors.amount ? (
                <span className={styles.errorText}>{errors.amount}</span>
              ) : null}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Загрузить файл договора</label>

              <input
                type="file"
                className={styles.fileInput}
                onChange={(e) => {
                  const file = e.target.files?.[0] ?? null;

                  setForm((prev) => ({
                    ...prev,
                    file,
                    fileName: file ? file.name : "",
                  }));
                }}
              />

              {form.fileName ? (
                <div className={styles.filePlaceholder}>{form.fileName}</div>
              ) : null}
            </div>

            <div className={styles.footer}>
              <button
                type="button"
                className={styles.textButton}
                onClick={onClose}
              >
                Отмена
              </button>

              <button
                type="button"
                className={styles.secondaryButton}
                onClick={handleSubmit}
              >
                {submitText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}