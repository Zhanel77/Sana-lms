import type { Contract } from "@/entities/contract/model/contract.types";
import { notifications } from "@mantine/notifications";
import styles from "./contracts-page.module.scss";
import { useState } from "react";
import Image from "next/image";
import { getContractStatus } from "@/entities/contract/lib/get-contract-status";

interface ContractsTableProps {
  contracts: Contract[];
  selectedContractIds: string[];
  onToggleContract: (contractId: string) => void;
  onToggleAllContracts: () => void;
  onOpenContract: (contract: Contract) => void;
  onRenewContract: (contract: Contract) => void;
  onIgnoreExpiringSoon: (contractId: string) => void;
  onDeleteContract: (contractId: string) => void;
  onDownloadContractFile: (contract: Contract) => void;
  onOpenHistory: (contract: Contract) => void;
}

export function ContractsTable({
  contracts,
  selectedContractIds,
  onToggleContract,
  onToggleAllContracts,
  onOpenContract,
  onRenewContract,
  onIgnoreExpiringSoon,
  onDeleteContract,
  onDownloadContractFile,
  onOpenHistory,
}: ContractsTableProps) {
  const allSelected =
    contracts.length > 0 &&
    contracts.every((contract) => selectedContractIds.includes(contract.id));
  const [openedMenuId, setOpenedMenuId] = useState<string | null>(null);  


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
            {/* <th className={styles.colExtra}>Доп. бюджет</th> */}
            <th className={styles.colSpent}>Усвоенный бюджет</th>
            <th className={styles.colStatus}>Статус</th>
            <th className={styles.headerCell}>Действие</th>
          </tr>
        </thead>

        <tbody>
          {contracts.map((contract) => {
            const isSelected = selectedContractIds.includes(contract.id);
            const status = getContractStatus(contract.endDate);
            const showExpiringSoon =
              status === "EXPIRING_SOON" && !contract.ignoredExpiringSoon;

            return (
                <tr
                  key={contract.id}
                  className={isSelected ? styles.selectedRow : ""}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      onOpenContract(contract);
                    }
                  }}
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
                  >
                    {contract.number}
                  </button>
                </td>

                <td className={styles.cell}>{contract.vatPercent}%</td>

                <td className={styles.cell}>
                  {formatMoney(getContractTotalAmount(contract))}
                </td>

                {/* <td className={styles.cell}>
                  {getContractExtraBudget(contract) === 0
                    ? "-"
                    : formatMoney(getContractExtraBudget(contract))}
                </td> */}

                <td className={styles.cell}>
                  <div className={styles.progressHeader}>
                    <span>{formatMoney(0)}</span>
                    <span>
                      {formatMoney(
                        getContractTotalAmount(contract) + getContractExtraBudget(contract)
                      )}
                    </span>
                  </div>

                  <div className={styles.progressTrack}>
                    <div
                      className={`${styles.progressBar} ${getProgressBarClassName(status)}`}
                      style={{ width: `${getSpentPercent(contract)}%` }}
                    />
                  </div>
                </td>

                <td className={styles.cell}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <StatusPill status={status}/>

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
                </td>

                <td className={styles.actionCell}>
                  <div className={styles.actionMenuWrapper}>
                    <button
                      type="button"
                      className={styles.dotsButton}
                      onClick={(event) => {
                        event.stopPropagation();
                        setOpenedMenuId((prev) =>
                          prev === contract.id ? null : contract.id,
                        );
                      }}
                    >
                      ⋮
                    </button>

                    {openedMenuId === contract.id ? (
                      <div className={styles.actionMenu}>
                        <button
                          type="button"
                          className={styles.actionMenuItem}
                          onClick={() => {
                            setOpenedMenuId(null);
                            if (!contract.fileName) {
                              notifications.show({
                                title: "Ошибка",
                                message: "Файл договора не был загружен",
                                color: "red",
                              });
                              return;
                            }
                            onDownloadContractFile(contract);
                          }}
                        >
                          <Image src="/icons/download.png" alt="" width={16} height={16} />
                          Скачать
                        </button>

                        <button
                          type="button"
                          className={styles.actionMenuItem}
                          onClick={() => {
                            setOpenedMenuId(null);
                            onOpenHistory(contract);
                          }}
                        >
                          <Image src="/icons/history.png" alt="" width={16} height={16} />
                          История
                        </button>

                        <button
                          type="button"
                          className={styles.actionMenuItem}
                          onClick={() => {
                            setOpenedMenuId(null);
                            onOpenContract(contract);
                          }}
                        >
                          <Image src="/icons/edit.png" alt="" width={16} height={16} />
                          Редактировать
                        </button>

                        <button
                          type="button"
                          className={styles.actionMenuItemDanger}
                          onClick={() => {
                            setOpenedMenuId(null);
                            onDeleteContract(contract.id);
                          }}
                        >
                          <Image src="/icons/trash.png" alt="" width={16} height={16} />
                          Удалить
                        </button>
                      </div>
                    ) : null}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function StatusPill({
  status,
}: {
  status: Contract["status"];
}) {
  let label = "Активен";
  let dotClass = styles.statusDotActive;

  if (status === "EXPIRED") {
    label = "Истек";
    dotClass = styles.statusDotExpired;
  } else if (status === "EXPIRING_SOON") {
    label = "Истекает скоро";
    dotClass = styles.statusDotExpiring;
  }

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

function getContractExtraBudget(contract: Contract): number {
  return contract.amendments.reduce((sum, amendment) => {
    return sum + amendment.amountKzt;
  }, 0);
}

function getContractTotalAmount(contract: Contract): number {
  return contract.amountKzt + getContractExtraBudget(contract);
}

function getSpentBudget(contract: Contract): number {
  return 0;
}

function getSpentPercent(contract: Contract): number {
  const totalBudget = getContractTotalAmount(contract);

  if (totalBudget <= 0) {
    return 0;
  }

  return Math.min((getSpentBudget(contract) / totalBudget) * 100, 100);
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