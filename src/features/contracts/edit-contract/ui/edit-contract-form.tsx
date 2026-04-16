"use client";

import { useState } from "react";
import type { Contract } from "@/entities/contract/model/contract.types";
import { updateContract } from "../api/edit-contract.api";
import styles from "@/features/contracts/create-contract/ui/create-contract-modal.module.scss";

interface Props {
  contract: Contract;
  onCancel: () => void;
  onSuccess: (contract: Contract) => void;
}

export function EditContractForm({
  contract,
  onCancel,
  onSuccess,
}: Props) {
  const [form, setForm] = useState({
    contractNumber: contract.number,
    amountKzt: contract.amountKzt,
    vatPercent: contract.vatPercent,
    endDate: "",
  });

  const [loading, setLoading] = useState(false);

  function handleChange(key: string, value: any) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit() {
    setLoading(true);

    try {
      const updated = await updateContract({
        id: contract.id,
        contractNumber: form.contractNumber,
        amountKzt: form.amountKzt,
        vatPercent: form.vatPercent,
        endDate: form.endDate,
      });

      onSuccess(updated);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.body}>
      <div className={styles.field}>
        <label className={styles.label}>Номер договора</label>
        <input
          className={styles.input}
          value={form.contractNumber}
          onChange={(e) =>
            handleChange("contractNumber", e.target.value)
          }
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Сумма</label>
        <input
          type="number"
          className={styles.input}
          value={form.amountKzt}
          onChange={(e) =>
            handleChange("amountKzt", Number(e.target.value))
          }
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>НДС</label>
        <input
          type="number"
          className={styles.input}
          value={form.vatPercent}
          onChange={(e) =>
            handleChange("vatPercent", Number(e.target.value))
          }
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Дата окончания</label>
        <input
          type="date"
          className={styles.input}
          value={form.endDate}
          onChange={(e) =>
            handleChange("endDate", e.target.value)
          }
        />
      </div>

      <div className={styles.footer}>
        <button onClick={onCancel} className={styles.textButton}>
          Отмена
        </button>

        <button
          onClick={handleSubmit}
          className={styles.secondaryButton}
          disabled={loading}
        >
          {loading ? "Сохранение..." : "Сохранить"}
        </button>
      </div>
    </div>
  );
}