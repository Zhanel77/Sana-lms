"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { mapContractsToGroups } from "@/entities/contract/lib/map-contract-from-dto";
import { showSuccess, showError } from "@/shared/lib/notifications";
import { Modal } from "@mantine/core";
import { ContractsImport } from "@/widgets/contracts-import/ui/contracts-import";
import { useRouter } from "next/navigation";
import type {
  Contract,
  ContractHistoryItem,
  SupplierContractsGroup,
} from "@/entities/contract/model/contract.types";
import {
  AmendmentModal,
  type AmendmentFormValues,
} from "@/features/contracts/amendment-form/ui/amendment-form-modal";
import type { ContractStatusFilter } from "@/features/contracts/contract-filters/model/contract-filters.types";
import { CreateContractModal } from "@/features/contracts/create-contract/ui/create-contract-modal";
import { DeleteContractDialog } from "@/features/contracts/delete-contract/ui/delete-contract-dialog";
import { EditContractModal } from "@/features/contracts/edit-contract/ui/edit-contract-modal";
import {
  addAmendment,
  deleteContract,
  getContracts,
  getSuppliers,
  uploadContractFile,
  getContractFileUrl,
} from "@/infrastructure/api/contracts/contracts-api";
import {
  isAPIError,
} from "@/infrastructure/api/encore/generated/client";

import { ContractsListWidget } from "./contracts-list-widget";
import styles from "./contracts-page.module.scss";
import { ContractsToolbar } from "./contracts-toolbar";

export function ContractsPageWidget() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ContractStatusFilter>("ALL");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);
  const [isRenewModalOpen, setIsRenewModalOpen] = useState(false);
  const [selectedContractIds, setSelectedContractIds] = useState<string[]>([]);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [renewContract, setRenewContract] = useState<Contract | null>(null);
  const [contractGroups, setContractGroups] = useState<SupplierContractsGroup[]>(
    [],
  );
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isContractsImportOpen, setIsContractsImportOpen] = useState(false);
  const router = useRouter();
  const addMenuRef = useRef<HTMLDivElement | null>(null);
  const [preselectedSupplierId, setPreselectedSupplierId] = useState<string | null>(null);

  const refetchContracts = useCallback(async () => {
    try {
      setIsLoading(true);
      setLoadError(null);

      const [contractsResponse, suppliers] = await Promise.all([
        getContracts({
          page: 1,
          limit: 100,
          status: status === "ALL" ? undefined : status,
        }),
        getSuppliers({
          isActive: "true",
        }),
      ]);

      const groups = mapContractsToGroups(
        contractsResponse.contracts,
        suppliers,
      );

      setContractGroups(groups);
    } catch (error) {
      console.error(error);
      setLoadError("Не удалось загрузить договоры");
    } finally {
      setIsLoading(false);
    }
  }, [status]); 

  useEffect(() => {
    refetchContracts();
  }, [refetchContracts]);

  useEffect(() => {
    if (!isAddMenuOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (!addMenuRef.current) return;

      if (!addMenuRef.current.contains(event.target as Node)) {
        setIsAddMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isAddMenuOpen]);

  const filteredGroups = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return contractGroups;

    return contractGroups
      .map((group) => {
        const supplierMatches = group.supplierName
          .toLowerCase()
          .includes(value);

        if (supplierMatches) return group;

        const filteredContracts = group.contracts.filter((contract) =>
          contract.number.toLowerCase().includes(value)
        );

        return {
          ...group,
          contracts: filteredContracts,
        };
      })
      .filter((group) => group.contracts.length > 0);
  }, [contractGroups, search]);

  function handleOpenContract(contract: Contract) {
    setSelectedContract(contract);
    setIsEditModalOpen(true);
  }
  function handleOpenDeleteContract(contractId: string) {
    setIsDeleteDialogOpen(true);
  }

  function handleCloseEditModal() {
    setSelectedContract(null);
    setIsEditModalOpen(false);
  }

  function handleAddSingleContract() {
    setPreselectedSupplierId(null);
    setIsCreateModalOpen(true);
    setIsAddMenuOpen(false);
  }

  async function handleCreatedContract(_createdContract: Contract) {
    try {
      setIsCreateModalOpen(false);

      showSuccess("Договор успешно создан");

      await refetchContracts();
    } catch (error) {
      console.error(error);
      showError("Ошибка при обновлении списка договоров");
    }
  }

  async function handleUpdatedContract(updatedContract: Contract) {
    setSelectedContract(updatedContract);
    setIsEditModalOpen(false);
    await refetchContracts();
  }

  async function handleDeleteSelectedContracts() {
    if (selectedContractIds.length === 0) return;

    try {
      setIsSubmitting(true);

      await Promise.all(
        selectedContractIds.map((contractId) => deleteContract(contractId)),
      );

      setSelectedContractIds([]);
      setIsDeleteDialogOpen(false);

      showSuccess("Договор успешно удалён");

      await refetchContracts();
    } catch (error) {
      console.error(error);
      showError("Не удалось удалить договор");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteSingleContract(contractId: string) {
    try {
      setIsSubmitting(true);

      await deleteContract(contractId);

      setSelectedContractIds((prev) => prev.filter((id) => id !== contractId));
      handleCloseEditModal();
      await refetchContracts();
    } catch (error) {
      console.error(error);
      showError("Не удалось удалить договор");
    } finally {
      setIsSubmitting(false);
    }
  }

  // async function handleConfirmDeleteContract() {
  //   if (!contractToDeleteId) return;

  //   try {
  //     setIsSubmitting(true);

  //     await deleteContract(contractToDeleteId);

  //     setSelectedContractIds((prev) =>
  //       prev.filter((id) => id !== contractToDeleteId),
  //     );

  //     setIsDeleteDialogOpen(false);
  //     setContractToDeleteId(null);

  //     await refetchContracts();
  //   } catch (error) {
  //     console.error(error);
  //     showError("Не удалось удалить договор");
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // }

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

  function handleAddContractsTable() {
    setIsAddMenuOpen(false); 
    router.push("/contracts/import");
  }

  function handleOpenRenewModal(contract: Contract) {
    setRenewContract(contract);
    setIsRenewModalOpen(true);
  }

  function handleAddContractForSupplier(supplierId: string) {
    setPreselectedSupplierId(supplierId);
    setIsCreateModalOpen(true);
  }

  async function handleDownloadContractFile(contract: Contract) {
    try {
      if (!contract.fileName) {
        showError("Файл договора не был загружен");
        return;
      }

      const response = await getContractFileUrl(contract.id);

      const link = document.createElement("a");
      link.href = response.url;
      link.download = contract.fileName || "contract";
      link.target = "_blank";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showSuccess("Файл договора скачивается");
    } catch (error) {
      console.error(error);
      showError("Не удалось скачать файл договора");
    }
  }

  function handleOpenHistory(contract: Contract) {
    console.log("Открыть историю", contract);
    showError("Историю изменений позже подключит другой разработчик");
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

  async function handleRenewContract(
    values: AmendmentFormValues,
    file: File | null,
  ) {
    if (!renewContract) return;

    try {
      setIsSubmitting(true);

      const amountKzt = Number(values.amount.replace(",", "."));

      await addAmendment(renewContract.id, {
        amendment_number: values.number.trim(),
        amendment_date: values.date,
        amendment_amount: amountKzt,
      });

      if (file) {
        await uploadContractFile(renewContract.id, file);
      }

      setIsRenewModalOpen(false);
      setRenewContract(null);

      await refetchContracts();
    } catch (error) {
      console.error(error);
      showError("Не удалось добавить дополнительное соглашение");
      if (isAPIError(error) && error.status === 409) {
        showError("Для этого договора дополнительное соглашение уже существует");
        return;
      }
      showError("Не удалось добавить дополнительное соглашение");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) {
    return <div className={styles.page}>Загрузка...</div>;
  }

  if (loadError) {
    return <div className={styles.page}>{loadError}</div>;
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
                disabled={selectedContractIds.length === 0}
                onClick={() => setIsDeleteDialogOpen(true)}
              >
                Удалить
              </button>

              <div ref={addMenuRef} style={{ position: "relative" }}>
                <button
                  type="button"
                  onClick={() => setIsAddMenuOpen((prev) => !prev)}
                  className={styles.addButton}
                  disabled={isSubmitting}
                >
                  Добавить
                </button>

                {isAddMenuOpen ? (
                  <div className={styles.addMenu}>
                    <button
                      type="button"
                      className={styles.addMenuItem}
                      onClick={handleAddSingleContract}
                    >
                      <img src="/icons/_Icon_.png" alt="" className={styles.icon} />
                      Один договор
                    </button>

                    <button
                      type="button"
                      className={styles.addMenuItem}
                      onClick={handleAddContractsTable}
                    >
                      <img src="/icons/file-spreadsheet.png" alt="" className={styles.icon} />
                      Таблица договоров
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
            onRenewContract={handleOpenRenewModal}
            onIgnoreExpiringSoon={handleIgnoreExpiringSoon}
            onAddContractForSupplier={handleAddContractForSupplier}
            onDeleteContract={handleOpenDeleteContract}
            onDownloadContractFile={handleDownloadContractFile}
            onOpenHistory={handleOpenHistory}
          />
        </div>
      </section>

      <CreateContractModal
        isOpen={isCreateModalOpen}
        preselectedSupplierId={preselectedSupplierId}
        onClose={() => {
          setIsCreateModalOpen(false);
          setPreselectedSupplierId(null);
        }}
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
        count={1}
        onClose={() => {
          setIsDeleteDialogOpen(false);
        }}
        onConfirm={handleDeleteSelectedContracts}
      />

      <AmendmentModal
        isOpen={isRenewModalOpen}
        contract={renewContract}
        onClose={() => {
          setIsRenewModalOpen(false);
          setRenewContract(null);
        }}
        onSubmit={handleRenewContract}
        isSubmitting={isSubmitting}
      />
        <ContractsImport
          onClose={() => setIsContractsImportOpen(false)}
          onImported={async () => {
            setIsContractsImportOpen(false);
            await refetchContracts();
          }}
        />
    </>
  );
}