import type { Contract } from "@/entities/contract/model/contract.types";
import { getContractStatus } from "@/entities/contract/lib/get-contract-status";
import styles from "./contracts-page.module.scss";

interface ContractsTableProps {
  contracts: Contract[];
  selectedContractIds: string[];
  onToggleContract: (contractId: string) => void;
  onToggleAllContracts: () => void;
  onOpenContract: (contract: Contract) => void;
}

export function ContractsTable({
  contracts,
  selectedContractIds,
  onToggleContract,
  onToggleAllContracts,
  onOpenContract,
}: ContractsTableProps) {
  const allSelected =
  contracts.length > 0 &&
  contracts.every((contract) => selectedContractIds.includes(contract.id));
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr className={styles.tableHeadRow}>
            <th className={styles.checkboxCell}>
              <input
                type="checkbox"
                checked={allSelected}
                onChange={onToggleAllContracts}
                className={styles.checkbox}
              />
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

                <td className={styles.cell}>{formatMoney(getContractTotalAmount(contract))}</td>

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
    status === "EXPIRED"
      ? "ИСТЕК"
      : status === "EXPIRING_SOON"
        ? "МЕСЯЦ"
        : "МЕСЯЦЫ";

  const dotClass =
    status === "EXPIRED"
      ? styles.statusDotExpired
      : status === "EXPIRING_SOON"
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

function getContractTotalAmount(contract: Contract): number {
  const amendmentsTotal = (contract.amendments ?? []).reduce(
    (sum, amendment) => sum + amendment.amountKzt,
    0,
  );

  return contract.amountKzt + amendmentsTotal;
}

function getProgressBarClassName(status: Contract["status"]): string {
  if (status === "EXPIRED") {
    return styles.progressBarExpired;
  }

  if (status === "EXPIRING_SOON") {
    return styles.progressBarExpiring;
  }

  return styles.progressBarActive;
}