"use client";

<<<<<<< HEAD
import { useMemo, useState } from "react";
import type { Contract } from "@/entities/contract/model/contract.types";
import styles from "@/features/contracts/create-contract/ui/create-contract-modal.module.scss";
=======
import { useEffect, useMemo, useState } from "react";
import type { Contract } from "@/entities/contract/model/contract.types";
import styles from "@/features/contracts/create-contract/ui/create-contract-modal.module.scss";
import { ContractHistoryTable } from "@/features/contracts/history/ui/contract-history-modal";
import { getContractHistory } from "@/infrastructure/api/contracts/contracts-api";
>>>>>>> feat/contracts-suppliers-actions
import {
  EditAmendmentModal,
  type EditableAmendment,
} from "./edit-amendment";
import {
  AmendmentModal,
  type AmendmentFormValues,
} from "@/features/contracts/amendment-form/ui/amendment-form-modal";

<<<<<<< HEAD
=======

>>>>>>> feat/contracts-suppliers-actions
interface Props {
  contract: Contract;
  onCancel: () => void;
  onRequestDelete?: (contractId: string) => void;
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

<<<<<<< HEAD
interface NewAmendmentFormState {
  number: string;
  date: string;
  amount: string;
  fileName: string;
  file: File | null;
}

const initialNewAmendment: NewAmendmentFormState = {
  number: "",
  date: "",
  amount: "",
  fileName: "",
  file: null,
};
=======
const supplierOptions = [
  { id: "supplier-1", name: "АО «Растория»" },
  { id: "supplier-2", name: "ИП «Курмагазы күй»" },
];
>>>>>>> feat/contracts-suppliers-actions

export function EditContractForm({
  contract,
  onCancel,
  onRequestDelete,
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

<<<<<<< HEAD
  const [selectedAmendment, setSelectedAmendment] =
    useState<EditableAmendment | null>(null);
  const [isEditAmendmentOpen, setIsEditAmendmentOpen] = useState(false);

  const [isCreateAmendmentOpen, setIsCreateAmendmentOpen] = useState(false);
  const [newAmendment, setNewAmendment] =
    useState<NewAmendmentFormState>(initialNewAmendment);
  const [newAmendmentErrors, setNewAmendmentErrors] = useState<
    Record<string, string>
  >({});
=======
  const [history, setHistory] = useState(contract.history ?? []);
const [selectedAmendment, setSelectedAmendment] =
  useState<EditableAmendment | null>(null);

useEffect(() => {
  let isMounted = true;

  async function loadContractHistory() {
    const historyItems = await getContractHistory(contract.id);

    if (isMounted) {
      setHistory(historyItems);
    }
  }

  void loadContractHistory();

  return () => {
    isMounted = false;
  };
}, [contract.id]);

  const [isEditAmendmentOpen, setIsEditAmendmentOpen] = useState(false);
  const [isCreateAmendmentOpen, setIsCreateAmendmentOpen] = useState(false);
>>>>>>> feat/contracts-suppliers-actions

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
        item.id === updatedAmendment.id
          ? {
              ...item,
              number: updatedAmendment.number,
              date: updatedAmendment.date,
              amountKzt: updatedAmendment.amountKzt,
              fileName: updatedAmendment.fileName,
            }
          : item,
      ),
    );

<<<<<<< HEAD
=======
    setHistory((prev) => [
      {
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        user: "Администратор",
        action: "AMENDMENT_UPDATED",
        changes: `Изменено доп. соглашение ${updatedAmendment.number}`,
      },
      ...prev,
    ]);

>>>>>>> feat/contracts-suppliers-actions
    handleCloseAmendment();
  }

  function handleDeleteAmendment(amendmentId: string) {
<<<<<<< HEAD
    setAmendments((prev) => prev.filter((item) => item.id !== amendmentId));
    handleCloseAmendment();
  }

  function sanitizeDecimalInput(value: string) {
    return value.replace(/[^0-9.,]/g, "");
=======
    const amendment = amendments.find((item) => item.id === amendmentId);

    setAmendments((prev) => prev.filter((item) => item.id !== amendmentId));

    setHistory((prev) => [
      {
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        user: "Администратор",
        action: "AMENDMENT_DELETED",
        changes: `Удалено доп. соглашение ${amendment?.number ?? ""}`.trim(),
      },
      ...prev,
    ]);

    handleCloseAmendment();
>>>>>>> feat/contracts-suppliers-actions
  }

  function toNumber(value: string) {
    return Number(value.replace(",", "."));
  }

<<<<<<< HEAD
  function getFieldClass(hasError?: string) {
    return hasError ? `${styles.input} ${styles.inputError}` : styles.input;
  }

  function validateNewAmendment() {
    const nextErrors: Record<string, string> = {};

    if (!newAmendment.number.trim()) {
      nextErrors.number = "Введите номер соглашения";
    }

    if (!newAmendment.date.trim()) {
      nextErrors.date = "Выберите дату";
    }

    if (!newAmendment.amount.trim()) {
      nextErrors.amount = "Введите сумму";
    } else {
      const amount = toNumber(newAmendment.amount);

      if (Number.isNaN(amount) || amount <= 0) {
        nextErrors.amount = "Сумма должна быть больше 0";
      }
    }

    setNewAmendmentErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleAddNewAmendment() {
    if (!validateNewAmendment()) {
      return;
    }

    setAmendments((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        number: newAmendment.number.trim(),
        date: newAmendment.date,
        amountKzt: toNumber(newAmendment.amount),
        fileName: newAmendment.fileName || null,
      },
    ]);

    setNewAmendment(initialNewAmendment);
    setNewAmendmentErrors({});
    setIsCreateAmendmentOpen(false);
  }

  function handleSubmit() {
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
      currencyCode: form.foreignCurrency,
      fileName: form.file ? form.file.name : form.fileName || null,
      amendments: amendments.map((item) => ({
        id: item.id,
        number: item.number,
        date: item.date,
        amountKzt: item.amountKzt,
        fileName: item.fileName,
      })),
    };
=======
  function handleSubmit() {
    const selectedSupplier = supplierOptions.find(
      (item) => item.id === form.supplierId,
    );

    const fileUploadedNow = form.file ? form.file.name : null;


    const updatedContract: Contract = {
  ...contract,
  supplierId: form.supplierId,
  supplierName: selectedSupplier?.name ?? form.supplierName,
  number: form.contractNumber,
  signedAt: form.signedAt,
  endDate: form.endDate,
  vatPercent: form.vatPercent,
  amountKzt: form.amountKzt,
  foreignAmount: form.foreignAmount || null,
  currencyCode: form.foreignCurrency || "KZT",
  fileName: form.file?.name ?? form.fileName ?? null,
  amendments: amendments.map((item) => ({
    id: item.id,
    number: item.number,
    date: item.date,
    amountKzt: item.amountKzt,
    fileName: item.fileName,
  })),
  history: [
    {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      user: "Администратор",
      action: fileUploadedNow ? "FILE_UPLOADED" : "UPDATED",
      changes: fileUploadedNow
        ? `Загружен файл договора: ${fileUploadedNow}`
        : `Обновлен договор ${form.contractNumber}`,
    },
    ...history,
  ],
};
>>>>>>> feat/contracts-suppliers-actions

    onSuccess(updatedContract);
  }

  const total = useMemo(() => {
    const amendmentsTotal = amendments.reduce(
      (sum, item) => sum + item.amountKzt,
      0,
    );

    return form.amountKzt + amendmentsTotal;
  }, [amendments, form.amountKzt]);

  return (
    <>
      <div className={styles.body}>
        <div className={styles.field}>
          <label className={styles.label}>Поставщик *</label>
          <select
            className={styles.select}
<<<<<<< HEAD
            value={form.supplierName}
            onChange={(e) => handleChange("supplierName", e.target.value)}
          >
            <option value='АО "Растория"'>АО "Растория"</option>
            <option value='ТОО "SANA EDU"'>ТОО "SANA EDU"</option>
=======
            value={form.supplierId}
            onChange={(e) => {
              const nextSupplier = supplierOptions.find(
                (item) => item.id === e.target.value,
              );

              setForm((prev) => ({
                ...prev,
                supplierId: e.target.value,
                supplierName: nextSupplier?.name ?? prev.supplierName,
              }));
            }}
          >
            {supplierOptions.map((supplier) => (
              <option key={supplier.id} value={supplier.id}>
                {supplier.name}
              </option>
            ))}
>>>>>>> feat/contracts-suppliers-actions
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
<<<<<<< HEAD
                fileName: file ? file.name : "",
=======
                fileName: file ? file.name : prev.fileName,
>>>>>>> feat/contracts-suppliers-actions
              }));
            }}
          />

          <div className={styles.filePlaceholder}>{form.fileName}</div>
        </div>

        <button
          type="button"
          className={styles.primaryButton}
          onClick={() => setIsCreateAmendmentOpen(true)}
        >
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

<<<<<<< HEAD
=======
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

          <ContractHistoryTable items={history} />
        </div>

>>>>>>> feat/contracts-suppliers-actions
        <div className={styles.footer}>
          <button
            type="button"
            className={styles.deleteTextButton}
            onClick={() => onRequestDelete?.(contract.id)}
          >
            <img src="/icons/trash.png" alt="Удалить" />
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

      <AmendmentModal
        isOpen={isCreateAmendmentOpen}
        title="Добавить доп. соглашение"
        submitText="Добавить"
        onClose={() => setIsCreateAmendmentOpen(false)}
        onSubmit={(values: AmendmentFormValues) => {
<<<<<<< HEAD
=======
          const nextAmount = toNumber(values.amount);

>>>>>>> feat/contracts-suppliers-actions
          setAmendments((prev) => [
            ...prev,
            {
              id: crypto.randomUUID(),
              number: values.number.trim(),
              date: values.date,
<<<<<<< HEAD
              amountKzt: Number(values.amount.replace(",", ".")),
              fileName: values.fileName || null,
            },
          ]);

=======
              amountKzt: nextAmount,
              fileName: values.file?.name ?? values.fileName ?? null,
            },
          ]);

          setHistory((prev) => [
            {
              id: crypto.randomUUID(),
              date: new Date().toISOString(),
              user: "Администратор",
              action: "AMENDMENT_ADDED",
              changes: `Добавлено доп. соглашение ${values.number.trim()}, сумма: ${formatMoney(
                nextAmount,
              )}`,
            },
            ...prev,
          ]);

>>>>>>> feat/contracts-suppliers-actions
          setIsCreateAmendmentOpen(false);
        }}
      />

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
<<<<<<< HEAD
}
=======
}




>>>>>>> feat/contracts-suppliers-actions
