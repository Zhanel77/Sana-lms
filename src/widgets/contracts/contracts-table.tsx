import type { Contract } from "@/entities/contract/model/contract.types";
import { getContractStatus } from "@/entities/contract/lib/get-contract-status";
import styles from "./contracts-page.module.scss";

interface ContractsTableProps {
  contracts: Contract[];
  selectedContractIds: string[];
  onToggleContract: (contractId: string) => void;
  onOpenContract: (contract: Contract) => void;
}

export function ContractsTable({
  contracts,
  selectedContractIds,
  onToggleContract,
  onOpenContract,
}: ContractsTableProps) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr className={styles.tableHeadRow}>
            <th className={styles.checkboxCell}>
              <input type="checkbox" className={styles.checkbox} />
            </th>
            <th className={styles.colNumber}>Номер</th>
            <th className={styles.colVat}>НДС</th>
            <th className={styles.colAmount}>Сумма договора</th>
            <th className={styles.colExtra}>Доп. бюджет</th>
            <th className={styles.colSpent}>Усвоенный бюджет</th>
            <th className={styles.colStatus}>Истекает через</th>
          </tr>
        </thead>

        <tbody>
          {contracts.map((contract) => {
            const isSelected = selectedContractIds.includes(contract.id);
            const status = getContractStatus(contract.endDate);

            return (
              <tr
                key={contract.id}
                className={`${styles.row} ${isSelected ? styles.selectedRow : ""}`}
              >
                <td className={styles.cell}>
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onToggleContract(contract.id)}
                    onClick={(event) => event.stopPropagation()}
                    className={styles.checkbox}
                  />
                </td>

                <td className={styles.cell}>
                  <button
                    type="button"
                    className={styles.numberLinkButton}
                    onClick={() => onOpenContract(contract)}
                  >
                    {contract.number}
                  </button>
                </td>

                <td className={styles.cell}>{contract.vatPercent}%</td>

                <td className={styles.cell}>{formatMoney(contract.amountKzt)}</td>

                <td className={styles.cell}>
                  {contract.extraBudgetKzt === null
                    ? "-"
                    : formatMoney(contract.extraBudgetKzt)}
                </td>

                <td className={styles.cell}>
                  <div className={styles.progressValue}>
                    {formatMoney(contract.spentBudgetKzt)}
                  </div>

                  <div className={styles.progressTrack}>
                    <div
                      className={`${styles.progressBar} ${getProgressBarClassName(status)}`}
                      style={{ width: `${getSpentPercent(contract)}%` }}
                    />
                  </div>
                </td>

                <td className={styles.cell}>
                  <StatusPill status={status} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function StatusPill({ status }: { status: Contract["status"] }) {
  const label =
    status === "expired"
      ? "ИСТЕК"
      : status === "expiring_soon"
        ? "МЕСЯЦ"
        : "МЕСЯЦЫ";

  const dotClass =
    status === "expired"
      ? styles.statusDotExpired
      : status === "expiring_soon"
        ? styles.statusDotExpiring
        : styles.statusDotActive;

  return (
    <span className={styles.statusBadge}>
      <span className={`${styles.statusDot} ${dotClass}`} />
      {label}
    </span>
  );
}

function formatMoney(value: number): string {
  return new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function getSpentPercent(contract: Contract): number {
  const totalBudget = contract.amountKzt + (contract.extraBudgetKzt ?? 0);

  if (totalBudget <= 0) {
    return 0;
  }

  return Math.min((contract.spentBudgetKzt / totalBudget) * 100, 100);
}

function getProgressBarClassName(status: Contract["status"]): string {
  if (status === "expired") {
    return styles.progressBarExpired;
  }

  if (status === "expiring_soon") {
    return styles.progressBarExpiring;
  }

  return styles.progressBarActive;
}