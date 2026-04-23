"use client";

import { CONTRACT_STATUS_FILTER_OPTIONS } from "@/features/contracts/contract-filters/model/contracts-filters.constants";
import type { ContractStatusFilter } from "@/features/contracts/contract-filters/model/contract-filters.types";
import styles from "./contracts-page.module.scss";
import Image from "next/image";

interface ContractsToolbarProps {
  search: string;
  status: ContractStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: ContractStatusFilter) => void;
}

export function ContractsToolbar({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: ContractsToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.toolbarRow}>
        <div className={styles.searchBox}>
          <input
            type="text"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Поиск"
            className={styles.searchInput}
          />
          <span className={styles.searchIcon}>
            <Image src="/icons/search.png" alt="search" width={16} height={16} />
          </span>
        </div>

        <select
          value={status}
          onChange={(event) =>
            onStatusChange(event.target.value as ContractStatusFilter)
          }
          className={styles.select}
        >
          {CONTRACT_STATUS_FILTER_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}