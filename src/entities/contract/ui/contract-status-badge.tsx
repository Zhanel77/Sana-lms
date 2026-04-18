import type { ContractStatusFilter } from "@/features/contracts/contract-filters/model/contract-filters.types";


interface ContractStatusBadgeProps {
  status: Exclude<ContractStatusFilter, "ALL">;
}

const STATUS_LABELS: Record<Exclude<ContractStatusFilter, "ALL">, string> = {
  EXPIRED: "ИСТЕК",
  EXPIRING_SOON: "МЕСЯЦ",
  ACTIVE: "МЕСЯЦЫ",
};

const classNameByStatus: Record<
  Exclude<ContractStatusFilter, "ALL">,
  string
> = {
  ACTIVE: "bg-[#ECFDF3] text-[#027A48]",
  EXPIRING_SOON: "bg-[#FFFAEB] text-[#B54708]",
  EXPIRED: "bg-[#FEF3F2] text-[#B42318]",
};

export function ContractStatusBadge({
  status,
}: ContractStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[14px] font-semibold ${classNameByStatus[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}