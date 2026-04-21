import type { Contract } from "@/entities/contract/model/contract.types";
import { getContractStatus } from "@/entities/contract/lib/get-contract-status";
import styles from "./contracts-page.module.scss";

interface ContractsTableProps {
  contracts: Contract[];
  selectedContractIds: string[];
  onToggleContract: (contractId: string) => void;
  onToggleAllContracts: () => void;
  onOpenContract: (contract: Contract) => void;
<<<<<<< HEAD
=======
  onRenewContract: (contract: Contract) => void;
  onIgnoreExpiringSoon: (contractId: string) => void;
>>>>>>> feat/contracts-suppliers-actions
}

export function ContractsTable({
  contracts,
  selectedContractIds,
  onToggleContract,
  onToggleAllContracts,
  onOpenContract,
<<<<<<< HEAD
}: ContractsTableProps) {
  const allSelected =
  contracts.length > 0 &&
  contracts.every((contract) => selectedContractIds.includes(contract.id));
=======
  onRenewContract,
  onIgnoreExpiringSoon,
}: ContractsTableProps) {
  const allSelected =
    contracts.length > 0 &&
    contracts.every((contract) => selectedContractIds.includes(contract.id));

>>>>>>> feat/contracts-suppliers-actions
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
<<<<<<< HEAD
            <th className={styles.colStatus}>Истекает через</th>
=======
            <th className={styles.colStatus}>Статус</th>
>>>>>>> feat/contracts-suppliers-actions
          </tr>
        </thead>

        <tbody>
          {contracts.map((contract) => {
            const isSelected = selectedContractIds.includes(contract.id);
            const status = getContractStatus(contract.endDate);
<<<<<<< HEAD
=======
            const showExpiringSoon =
              status === "EXPIRING_SOON" && !contract.ignoredExpiringSoon;
>>>>>>> feat/contracts-suppliers-actions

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

<<<<<<< HEAD
                <td className={styles.cell}>{formatMoney(getContractTotalAmount(contract))}</td>
=======
                <td className={styles.cell}>
                  {formatMoney(getContractTotalAmount(contract))}
                </td>
>>>>>>> feat/contracts-suppliers-actions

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
<<<<<<< HEAD
                  <StatusPill status={status} />
=======
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <StatusPill status={status} showExpiringSoon={showExpiringSoon} />

                    {showExpiringSoon ? (
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        <button
                          type="button"
                          onClick={() => onRenewContract(contract)}
                          style={actionPrimaryStyle}
                        >
                          Продлить
                        </button>

                        <button
                          type="button"
                          onClick={() => onIgnoreExpiringSoon(contract.id)}
                          style={actionGhostStyle}
                        >
                          Игнорировать
                        </button>
                      </div>
                    ) : null}
                  </div>
>>>>>>> feat/contracts-suppliers-actions
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

<<<<<<< HEAD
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
=======
function StatusPill({
  status,
  showExpiringSoon,
}: {
  status: Contract["status"];
  showExpiringSoon: boolean;
}) {
  let label = "Активен";
  let dotClass = styles.statusDotActive;

  if (status === "EXPIRED") {
    label = "Истек";
    dotClass = styles.statusDotExpired;
  } else if (showExpiringSoon) {
    label = "Истекает скоро";
    dotClass = styles.statusDotExpiring;
  }
>>>>>>> feat/contracts-suppliers-actions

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
<<<<<<< HEAD
}
=======
}

const actionPrimaryStyle: React.CSSProperties = {
  border: "none",
  background: "#3F51D1",
  color: "#FFFFFF",
  borderRadius: 8,
  padding: "6px 12px",
  fontSize: 13,
  fontWeight: 500,
  cursor: "pointer",
};

const actionGhostStyle: React.CSSProperties = {
  border: "1px solid #D0D5DD",
  background: "#FFFFFF",
  color: "#344054",
  borderRadius: 8,
  padding: "6px 12px",
  fontSize: 13,
  fontWeight: 500,
  cursor: "pointer",
};
>>>>>>> feat/contracts-suppliers-actions
