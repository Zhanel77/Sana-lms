"use client";

import { useMemo, useState } from "react";
import type { Contract } from "@/entities/contract/model/contract.types";
import styles from "@/features/contracts/create-contract/ui/create-contract-modal.module.scss";
import {
  EditAmendmentModal,
  type EditableAmendment,
} from "./edit-amendment";

interface Props {
  contract: Contract;
  onCancel: () => void;
  onDelete?: (contractId: string) => void;
  onSuccess: (contract: Contract) => void;
}

interface AmendmentDraft {
  id: string;
  number: string;
  date: string;
  amountKzt: number;
  fileName: string | null;
}

interface EditContractFormState {
  supplierId: string;
  supplierName: string;
  contractNumber: string;
  signedAt: string;
  endDate: string;
  vatPercent: number;
  amountKzt: number;
  foreignAmount: number;
  foreignCurrency: string;
  fileName: string;
  file: File | null;
}

export function EditContractForm({
  contract,
  onCancel,
  onDelete,
  onSuccess,
}: Props) {
  const [form, setForm] = useState<EditContractFormState>({
    supplierId: contract.supplierId,
    supplierName: contract.supplierName,
    contractNumber: contract.number,
    signedAt: contract.signedAt,
    endDate: contract.endDate,
    vatPercent: contract.vatPercent,
    amountKzt: contract.amountKzt,
    foreignAmount: contract.foreignAmount ?? 0,
    foreignCurrency: contract.currencyCode ?? "KZT",
    fileName: contract.fileName ?? "",
    file: null,
  });

  const [amendments, setAmendments] = useState<AmendmentDraft[]>(
    (contract.amendments ?? []).map((item) => ({
      id: item.id,
      number: item.number,
      date: item.date,
      amountKzt: item.amountKzt,
      fileName: item.fileName ?? null,
    })),
  );

  const [selectedAmendment, setSelectedAmendment] =
    useState<EditableAmendment | null>(null);
  const [isEditAmendmentOpen, setIsEditAmendmentOpen] = useState(false);

  function handleChange(
    key: keyof EditContractFormState,
    value: string | number | File | null,
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleOpenAmendment(amendment: EditableAmendment) {
    setSelectedAmendment(amendment);
    setIsEditAmendmentOpen(true);
  }

  function handleCloseAmendment() {
    setSelectedAmendment(null);
    setIsEditAmendmentOpen(false);
  }

  function handleSaveAmendment(updatedAmendment: EditableAmendment) {
    setAmendments((prev) =>
      prev.map((item) =>
        item.id === updatedAmendment.id ? updatedAmendment : item,
      ),
    );
  }

  function handleDeleteAmendment(amendmentId: string) {
    setAmendments((prev) => prev.filter((item) => item.id !== amendmentId));
  }

  async function handleSubmit() {
    const updatedContract: Contract = {
      ...contract,
      supplierId: form.supplierId,
      supplierName: form.supplierName,
      number: form.contractNumber,
      signedAt: form.signedAt,
      endDate: form.endDate,
      vatPercent: form.vatPercent,
      amountKzt: form.amountKzt,
      foreignAmount: form.foreignAmount || null,
      currencyCode: form.foreignCurrency || "KZT",
      fileName: form.file ? form.file.name : form.fileName || null,
      amendments: amendments.map((item) => ({
        id: item.id,
        number: item.number,
        date: item.date,
        amountKzt: item.amountKzt,
        fileName: item.fileName,
      })),
    };

    onSuccess(updatedContract);
  }

  const total = useMemo(() => {
    const amendmentsTotal = amendments.reduce(
      (sum, item) => sum + item.amountKzt,
      0,
    );

    return (Number(form.amountKzt) || 0) + amendmentsTotal;
  }, [amendments, form.amountKzt]);

  return (
    <>
      <div className={styles.body}>
        <div className={styles.field}>
          <label className={styles.label}>Поставщик *</label>
          <select
            className={styles.select}
            value={form.supplierId}
            onChange={(e) => {
              const supplierId = e.target.value;
              const supplierName =
                supplierId === "supplier-1"
                  ? 'АО "Растория"'
                  : supplierId === "supplier-2"
                    ? 'ИП "Курмагазы күй"'
                    : "";

              handleChange("supplierId", supplierId);
              handleChange("supplierName", supplierName);
            }}
          >
            <option value="">Выберите поставщика</option>
            <option value="supplier-1">АО "Растория"</option>
            <option value="supplier-2">ИП "Курмагазы күй"</option>
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Номер договора *</label>
          <input
            className={styles.input}
            placeholder="Номер"
            value={form.contractNumber}
            onChange={(e) => handleChange("contractNumber", e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Дата подписания *</label>
          <input
            type="date"
            className={styles.input}
            value={form.signedAt}
            onChange={(e) => handleChange("signedAt", e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Дата истечения *</label>
          <input
            type="date"
            className={styles.input}
            value={form.endDate}
            onChange={(e) => handleChange("endDate", e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Процент НДС (Нет НДС - 0) *</label>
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
            className={styles.input}
            placeholder="Введите сумму"
            value={form.amountKzt}
            onChange={(e) => handleChange("amountKzt", Number(e.target.value))}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>
            Сумма договора в иностранной валюте
          </label>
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
            className={styles.input}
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
            onChange={(e) => {
              const file = e.target.files?.[0] ?? null;

              setForm((prev) => ({
                ...prev,
                file,
                fileName: file ? file.name : "",
              }));
            }}
          />

          <div className={styles.filePlaceholder}>
            {form.fileName || "Выберите файл для загрузки"}
          </div>
        </div>

        <button type="button" className={styles.primaryButton}>
          Добавить Доп. Соглашение
        </button>

        {amendments.length > 0 ? (
          <div className={styles.amendmentsList}>
            {amendments.map((item) => (
              <button
                key={item.id}
                type="button"
                className={styles.amendmentCard}
                onClick={() => handleOpenAmendment(item)}
              >
                <div className={styles.amendmentInfo}>
                  <div className={styles.amendmentTitle}>
                    Доп. соглашение {item.number} {formatDisplayDate(item.date)}
                  </div>
                  <div className={styles.amendmentAmount}>
                    {formatMoney(item.amountKzt)}
                  </div>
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

        <div className={styles.footer}>
          <button
            type="button"
            className={styles.deleteTextButton}
            onClick={() => onDelete?.(contract.id)}
          >
            Удалить
          </button>

          <button type="button" className={styles.textButton} onClick={onCancel}>
            Отмена
          </button>

          <button
            type="button"
            className={styles.secondaryButton}
            onClick={handleSubmit}
          >
            Изменить
          </button>
        </div>
      </div>

      <EditAmendmentModal
        isOpen={isEditAmendmentOpen}
        amendment={selectedAmendment}
        onClose={handleCloseAmendment}
        onSave={handleSaveAmendment}
        onDelete={handleDeleteAmendment}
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