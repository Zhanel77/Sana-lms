"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import type {
  Contract,
<<<<<<< HEAD
=======
  ContractHistoryItem,
>>>>>>> feat/contracts-suppliers-actions
  SupplierContractsGroup,
} from "@/entities/contract/model/contract.types";
import { getContractStatus } from "@/entities/contract/lib/get-contract-status";
import { CreateContractModal } from "@/features/contracts/create-contract/ui/create-contract-modal";
import { EditContractModal } from "@/features/contracts/edit-contract/ui/edit-contract-modal";
import { DeleteContractDialog } from "@/features/contracts/delete-contract/ui/delete-contract-dialog";
<<<<<<< HEAD
=======
import {
  AmendmentModal,
  type AmendmentFormValues,
} from "@/features/contracts/amendment-form/ui/amendment-form-modal";
>>>>>>> feat/contracts-suppliers-actions
import { contractsMock } from "@/infrastructure/mocks/contracts.mock";
import type { ContractStatusFilter } from "@/features/contracts/contract-filters/model/contract-filters.types";
import { ContractsListWidget } from "./contracts-list-widget";
import { ContractsToolbar } from "./contracts-toolbar";
import styles from "./contracts-page.module.scss";

export function ContractsPageWidget() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ContractStatusFilter>("ALL");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);
<<<<<<< HEAD
  const [selectedContractIds, setSelectedContractIds] = useState<string[]>([]);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
=======
  const [isRenewModalOpen, setIsRenewModalOpen] = useState(false);
  const [selectedContractIds, setSelectedContractIds] = useState<string[]>([]);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [renewContract, setRenewContract] = useState<Contract | null>(null);
>>>>>>> feat/contracts-suppliers-actions
  const [contractGroups, setContractGroups] =
    useState<SupplierContractsGroup[]>(contractsMock);

  const addMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isAddMenuOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (!addMenuRef.current) return;

      if (!addMenuRef.current.contains(event.target as Node)) {
        setIsAddMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isAddMenuOpen]);

  const filteredGroups = useMemo<SupplierContractsGroup[]>(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return contractGroups
      .map((group) => {
        const filteredContracts = group.contracts.filter((contract) => {
          const matchesSearch =
            normalizedSearch.length === 0 ||
            contract.number.toLowerCase().includes(normalizedSearch) ||
            contract.supplierName.toLowerCase().includes(normalizedSearch);

          const matchesStatus =
            status === "ALL" || getContractStatus(contract.endDate) === status;

          return matchesSearch && matchesStatus;
        });

        return {
          ...group,
          contracts: filteredContracts,
        };
      })
      .filter((group) => group.contracts.length > 0);
  }, [contractGroups, search, status]);

  function handleCreatedContract(createdContract: Contract) {
    setContractGroups((prev) => {
      const existingGroup = prev.find(
        (group) => group.supplierId === createdContract.supplierId,
      );

      if (!existingGroup) {
        return [
          ...prev,
          {
            supplierId: createdContract.supplierId,
            supplierName: createdContract.supplierName,
            contracts: [createdContract],
          },
        ];
      }

      return prev.map((group) =>
        group.supplierId === createdContract.supplierId
          ? {
              ...group,
              contracts: [...group.contracts, createdContract],
            }
          : group,
      );
    });
  }

  function handleOpenContract(contract: Contract) {
    setSelectedContract(contract);
    setIsEditModalOpen(true);
  }

  function handleCloseEditModal() {
    setSelectedContract(null);
    setIsEditModalOpen(false);
  }

  function handleUpdatedContract(updatedContract: Contract) {
    setContractGroups((prev) =>
      prev
        .map((group) => ({
          ...group,
          supplierName:
            group.supplierId === updatedContract.supplierId
              ? updatedContract.supplierName
              : group.supplierName,
          contracts: group.contracts.map((contract) =>
            contract.id === updatedContract.id ? updatedContract : contract,
          ),
        }))
        .filter((group) => group.contracts.length > 0),
    );

<<<<<<< HEAD
    handleCloseEditModal();
=======
    setSelectedContract(updatedContract);
    setIsEditModalOpen(false);
>>>>>>> feat/contracts-suppliers-actions
  }

  function handleDeleteSingleContract(contractId: string) {
    setContractGroups((prev) =>
      prev
        .map((group) => ({
          ...group,
          contracts: group.contracts.filter(
            (contract) => contract.id !== contractId,
          ),
        }))
        .filter((group) => group.contracts.length > 0),
    );

    setSelectedContractIds((prev) => prev.filter((id) => id !== contractId));
    handleCloseEditModal();
  }

  function handleToggleContract(contractId: string) {
    setSelectedContractIds((prev) =>
      prev.includes(contractId)
        ? prev.filter((id) => id !== contractId)
        : [...prev, contractId],
    );
  }

  function handleToggleAllContracts(contracts: Contract[]) {
    const contractIds = contracts.map((contract) => contract.id);

    const allSelected = contractIds.every((id) =>
      selectedContractIds.includes(id),
    );

    setSelectedContractIds((prev) =>
      allSelected
        ? prev.filter((id) => !contractIds.includes(id))
        : [...new Set([...prev, ...contractIds])],
    );
  }

  function handleDeleteSelectedContracts() {
    setContractGroups((prev) =>
      prev
        .map((group) => ({
          ...group,
          contracts: group.contracts.filter(
            (contract) => !selectedContractIds.includes(contract.id),
          ),
        }))
        .filter((group) => group.contracts.length > 0),
    );

    setSelectedContractIds([]);
    setIsDeleteDialogOpen(false);
  }

  function handleAddSingleContract() {
    setIsCreateModalOpen(true);
    setIsAddMenuOpen(false);
  }

  function handleAddContractsTable() {
    setIsAddMenuOpen(false);
  }

<<<<<<< HEAD
=======
  function handleOpenRenewModal(contract: Contract) {
    setRenewContract(contract);
    setIsRenewModalOpen(true);
  }

  function handleIgnoreExpiringSoon(contractId: string) {
    setContractGroups((prev) =>
      prev.map((group) => ({
        ...group,
        contracts: group.contracts.map((contract) => {
          if (contract.id !== contractId) {
            return contract;
          }

          const historyItem: ContractHistoryItem = {
            id: crypto.randomUUID(),
            date: new Date().toISOString(),
            user: "Администратор",
            action: "IGNORE_EXPIRING_SOON",
            changes: 'Статус "Истекает скоро" проигнорирован пользователем',
          };

          return {
            ...contract,
            ignoredExpiringSoon: true,
            history: [historyItem, ...(contract.history ?? [])],
          };
        }),
      })),
    );
  }

  function handleRenewContract(values: AmendmentFormValues) {
    if (!renewContract) return;

    const amountKzt = Number(values.amount.replace(",", "."));

    setContractGroups((prev) =>
      prev.map((group) => ({
        ...group,
        contracts: group.contracts.map((contract) => {
          if (contract.id !== renewContract.id) {
            return contract;
          }

          const newAmendment = {
            id: crypto.randomUUID(),
            number: values.number.trim(),
            date: values.date,
            amountKzt,
            fileName: values.file?.name ?? values.fileName ?? null,
          };

          const historyItem: ContractHistoryItem = {
            id: crypto.randomUUID(),
            date: new Date().toISOString(),
            user: "Администратор",
            action: "AMENDMENT_ADDED",
            changes: `Продление договора: №${values.number.trim()}, дата: ${formatDate(
              values.date,
            )}, сумма: ${formatMoney(amountKzt)}`,
          };

          return {
            ...contract,
            amendments: [...(contract.amendments ?? []), newAmendment],
            fileName: values.file?.name ?? contract.fileName,
            ignoredExpiringSoon: false,
            history: [historyItem, ...(contract.history ?? [])],
          };
        }),
      })),
    );

    setIsRenewModalOpen(false);
    setRenewContract(null);
  }

>>>>>>> feat/contracts-suppliers-actions
  return (
    <>
      <section className={styles.page}>
        <div className={styles.container}>
          <header className={styles.header}>
            <div className={styles.titleBlock}>
              <h1 className={styles.title}>Договоры</h1>
              <p className={styles.description}>
                Управление договорами с поставщиками и контроль бюджета по
                обучению.
              </p>
            </div>

            <div className={styles.actions}>
              <button
                type="button"
                className={styles.deleteButton}
                onClick={() => setIsDeleteDialogOpen(true)}
                disabled={selectedContractIds.length === 0}
              >
                Удалить
              </button>

              <div ref={addMenuRef} style={{ position: "relative" }}>
                <button
                  type="button"
                  onClick={() => setIsAddMenuOpen((prev) => !prev)}
                  className={styles.addButton}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  Добавить
                  <span style={{ fontSize: 12 }}>▾</span>
                </button>

                {isAddMenuOpen ? (
                  <div
                    style={{
                      position: "absolute",
                      top: "calc(100% + 8px)",
                      right: 0,
                      width: 210,
                      background: "#fff",
                      border: "1px solid #E4E7EC",
                      borderRadius: 8,
                      boxShadow: "0 12px 32px rgba(16, 24, 40, 0.12)",
                      padding: 8,
                      zIndex: 20,
                    }}
                  >
                    <button
                      type="button"
                      onClick={handleAddSingleContract}
                      style={menuItemStyle}
                    >
                      <img
                        src="/icons/_Icon_.png"
                        alt=""
                        width={16}
                        height={16}
                        style={{ flexShrink: 0 }}
                      />
                      <span>Один договор</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleAddContractsTable}
                      style={menuItemStyle}
                    >
                      <img
                        src="/icons/file-spreadsheet.png"
                        alt=""
                        width={16}
                        height={16}
                        style={{ flexShrink: 0 }}
                      />
                      <span>Таблица договоров</span>
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </header>

          <ContractsToolbar
            search={search}
            status={status}
            onSearchChange={setSearch}
            onStatusChange={setStatus}
          />

          <ContractsListWidget
            groups={filteredGroups}
            selectedContractIds={selectedContractIds}
            onToggleContract={handleToggleContract}
            onToggleAllContracts={handleToggleAllContracts}
            onOpenContract={handleOpenContract}
            onAddSingleContract={handleAddSingleContract}
<<<<<<< HEAD
=======
            onRenewContract={handleOpenRenewModal}
            onIgnoreExpiringSoon={handleIgnoreExpiringSoon}
>>>>>>> feat/contracts-suppliers-actions
          />
        </div>
      </section>

      <CreateContractModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreated={handleCreatedContract}
      />

      <EditContractModal
        isOpen={isEditModalOpen}
        contract={selectedContract}
        onClose={handleCloseEditModal}
        onUpdated={handleUpdatedContract}
        onDelete={handleDeleteSingleContract}
      />

      <DeleteContractDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleDeleteSelectedContracts}
      />
<<<<<<< HEAD
=======

      <AmendmentModal
        isOpen={isRenewModalOpen}
        title="Добавить доп. соглашение"
        submitText="Добавить"
        onClose={() => {
          setIsRenewModalOpen(false);
          setRenewContract(null);
        }}
        onSubmit={handleRenewContract}
      />
>>>>>>> feat/contracts-suppliers-actions
    </>
  );
}

<<<<<<< HEAD
=======
function formatMoney(value: number): string {
  return new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("ru-RU").format(new Date(value));
}

>>>>>>> feat/contracts-suppliers-actions
const menuItemStyle: React.CSSProperties = {
  width: "100%",
  display: "flex",
  alignItems: "center",
  gap: 10,
  border: "none",
  background: "transparent",
  padding: "10px 12px",
  borderRadius: 10,
  cursor: "pointer",
  fontSize: 14,
  color: "#344054",
  textAlign: "left",
};