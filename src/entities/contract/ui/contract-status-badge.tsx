import type { ContractStatus } from "@/entities/contract/model/contract-status.types";

interface ContractStatusBadgeProps {
  status: ContractStatus;
}

const labelByStatus: Record<ContractStatus, string> = {
  active: "ACTIVE",
  expiring_soon: "EXPIRING SOON",
  expired: "EXPIRED",
};

const classNameByStatus: Record<ContractStatus, string> = {
  active: "bg-[#ECFDF3] text-[#027A48]",
  expiring_soon: "bg-[#FFFAEB] text-[#B54708]",
  expired: "bg-[#FEF3F2] text-[#B42318]",
};

export function ContractStatusBadge({
  status,
}: ContractStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[14px] font-semibold ${classNameByStatus[status]}`}
    >
      {labelByStatus[status]}
    </span>
  );
}