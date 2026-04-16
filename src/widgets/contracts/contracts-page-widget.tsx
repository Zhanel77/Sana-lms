"use client";

import { useMemo, useState } from "react";

import type {
  Contract,
  SupplierContractsGroup,
} from "@/entities/contract/model/contract.types";
import { getContractStatus } from "@/entities/contract/lib/get-contract-status";
import { CreateContractModal } from "@/features/contracts/create-contract/ui/create-contract-modal";
import { DeleteContractDialog } from "@/features/contracts/delete-contract/ui/delete-contract-dialog";
import { contractsMock } from "@/infrastructure/mocks/contracts.mock";
import { ContractsListWidget } from "./contracts-list-widget";
import { ContractsToolbar } from "./contracts-toolbar";
import styles from "./contracts-page.module.scss";

export function ContractsPageWidget() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedContractIds, setSelectedContractIds] = useState<string[]>([]);
  const [contractGroups, setContractGroups] =
    useState<SupplierContractsGroup[]>(contractsMock);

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
            status === "all" || getContractStatus(contract.endDate) === status;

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

  function handleToggleContract(contractId: string) {
    setSelectedContractIds((prev) =>
      prev.includes(contractId)
        ? prev.filter((id) => id !== contractId)
        : [...prev, contractId],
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

              <button
                type="button"
                onClick={() => setIsCreateModalOpen(true)}
                className={styles.addButton}
              >
                Добавить
              </button>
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
          />
        </div>
      </section>

      <CreateContractModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreated={handleCreatedContract}
      />

      <DeleteContractDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleDeleteSelectedContracts}
      />
    </>
  );
}