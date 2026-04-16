import styles from "./contracts-page.module.scss";

interface ContractsToolbarProps {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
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
          <span className={styles.searchIcon}>🔍</span>
        </div>

        <select
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
          className={styles.select}
        >
          <option value="all">Истекает через</option>
          <option value="expired">ИСТЕК</option>
          <option value="expiring_soon">МЕСЯЦ</option>
          <option value="active">МЕСЯЦЫ</option>
        </select>
      </div>
    </div>
  );
}