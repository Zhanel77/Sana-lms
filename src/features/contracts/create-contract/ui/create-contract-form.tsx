"use client";

import { useMemo, useState } from "react";
import styles from "./create-contract-modal.module.scss";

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
    vatPercent: 0,
    amountKzt: 0,
    foreignAmount: 0,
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

  function handleChange(key: string, value: string | number) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function getFieldClass(hasError?: string) {
    return hasError ? `${styles.input} ${styles.inputError}` : styles.input;
  }

  function getSelectClass(hasError?: string) {
    return hasError ? `${styles.select} ${styles.inputError}` : styles.select;
  }

  function validate() {
    const newErrors: Record<string, string> = {};

    if (!form.supplierId) newErrors.supplierId = "Выберите поставщика";
    if (!form.contractNumber) newErrors.contractNumber = "Введите номер договора";
    if (!form.signedAt) newErrors.signedAt = "Выберите дату подписания";
    if (!form.endDate) newErrors.endDate = "Выберите дату истечения";
    if (!form.amountKzt || form.amountKzt <= 0) {
      newErrors.amountKzt = "Введите сумму договора";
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
    } else {
      const amount = Number(amendmentDraft.amount);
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
      amountKzt: Number(amendmentDraft.amount),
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
      ...form,
      file,
      amendments,
    });
  }

  const total = useMemo(() => {
    const baseAmount = Number(form.amountKzt) || 0;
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
            type="number"
            className={styles.input}
            placeholder="Введите процент НДС"
            value={form.vatPercent}
            onChange={(e) => handleChange("vatPercent", Number(e.target.value))}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Сумма договора *</label>
          <input
            type="number"
            className={getFieldClass(errors.amountKzt)}
            placeholder="Введите сумму"
            value={form.amountKzt || ""}
            onChange={(e) => handleChange("amountKzt", Number(e.target.value))}
          />
          {errors.amountKzt && (
            <span className={styles.errorText}>{errors.amountKzt}</span>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Сумма договора в иностранной валюте</label>
          <input
            type="number"
            className={styles.input}
            placeholder="Введите сумму"
            value={form.foreignAmount || ""}
            onChange={(e) =>
              handleChange("foreignAmount", Number(e.target.value))
            }
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>
            Введите иностранную валюту (ISO 4217)
          </label>
          <input
            className={`${styles.input} ${styles.uppercase}`}
            placeholder="3-х буквенный код валюты"
            value={form.foreignCurrency}
            onChange={(e) =>
              handleChange("foreignCurrency", e.target.value.toUpperCase())
            }
          />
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
          <div className={styles.amendmentsList}>
            {amendments.map((item) => (
              <div key={item.id} className={styles.amendmentCard}>
                <div className={styles.amendmentInfo}>
                  <div className={styles.amendmentTitle}>
                    Доп. соглашение {item.number} {formatDisplayDate(item.date)}
                  </div>
                  <div className={styles.amendmentAmount}>
                    {formatMoney(item.amountKzt)}
                  </div>
                </div>

                <button
                  type="button"
                  className={styles.deleteTextButton}
                  onClick={() => handleDeleteAmendment(item.id)}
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

        <div className={styles.footer}>
          <button type="button" className={styles.textButton} onClick={onCancel}>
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

      {isAmendmentModalOpen ? (
        <>
          <div
            className={styles.innerOverlay}
            onClick={() => setIsAmendmentModalOpen(false)}
          />

          <div className={styles.innerLayer}>
            <div
              className={styles.innerModal}
              onClick={(event) => event.stopPropagation()}
            >
              <div className={styles.headerRow}>
                <h2 className={styles.modalTitle}>Добавить доп. соглашение</h2>

                <button
                  type="button"
                  onClick={() => setIsAmendmentModalOpen(false)}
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
                    className={getFieldClass(amendmentErrors.number)}
                    placeholder="Номер"
                    value={amendmentDraft.number}
                    onChange={(e) =>
                      setAmendmentDraft((prev) => ({
                        ...prev,
                        number: e.target.value,
                      }))
                    }
                  />
                  {amendmentErrors.number ? (
                    <span className={styles.errorText}>
                      {amendmentErrors.number}
                    </span>
                  ) : null}
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Дата подписания *</label>
                  <input
                    type="date"
                    className={getFieldClass(amendmentErrors.date)}
                    value={amendmentDraft.date}
                    onChange={(e) =>
                      setAmendmentDraft((prev) => ({
                        ...prev,
                        date: e.target.value,
                      }))
                    }
                  />
                  {amendmentErrors.date ? (
                    <span className={styles.errorText}>
                      {amendmentErrors.date}
                    </span>
                  ) : null}
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Сумма соглашения *</label>
                  <input
                    type="number"
                    className={getFieldClass(amendmentErrors.amount)}
                    placeholder="Введите сумму"
                    value={amendmentDraft.amount}
                    onChange={(e) =>
                      setAmendmentDraft((prev) => ({
                        ...prev,
                        amount: e.target.value,
                      }))
                    }
                  />
                  {amendmentErrors.amount ? (
                    <span className={styles.errorText}>
                      {amendmentErrors.amount}
                    </span>
                  ) : null}
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Загрузить файл договора</label>

                  <input
                    type="file"
                    className={styles.fileInput}
                    onChange={(e) => {
                      const file = e.target.files?.[0];

                      setAmendmentDraft((prev) => ({
                        ...prev,
                        fileName: file ? file.name : "",
                        file: file || null, 
                      }));
                    }}
                  />

                  {amendmentDraft.fileName && (
                    <div className={styles.fileName}>
                      {amendmentDraft.fileName}
                    </div>
                  )}
                </div>

                <div className={styles.footer}>
                  <button
                    type="button"
                    className={styles.textButton}
                    onClick={() => setIsAmendmentModalOpen(false)}
                  >
                    Отмена
                  </button>

                  <button
                    type="button"
                    className={styles.secondaryButton}
                    onClick={handleAddAmendment}
                  >
                    Добавить
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}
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