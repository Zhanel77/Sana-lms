import type { Contract } from "@/entities/contract/model/contract.types";
import { ContractStatusBadge } from "@/entities/contract/ui/contract-status-badge";
import { EditContractModal } from "@/features/contracts/edit-contract/ui/edit-contract-modal";

interface ContractDetailsCardProps {
  contract: Contract;
}

const [isEditOpen, setIsEditOpen] = useState(false);
const [currentContract, setCurrentContract] = useState(contract);

export function ContractDetailsCard({
  contract,
}: ContractDetailsCardProps) {
  return (
    <div className="rounded-[28px] bg-white p-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)]">
      <div className="flex flex-col gap-4 border-b border-[#e4e7ec] pb-5 md:flex-row md:items-start md:justify-between">
        <div className="space-y-2">
          <h2 className="text-[28px] font-semibold text-[#101828]">
            {contract.number}
          </h2>
          <p className="text-[18px] text-[#667085]">
            {contract.supplierName}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <ContractStatusBadge status={getContractStatus(contract.endDate)} />

          <button
            type="button"
            className="h-[44px] rounded-[10px] bg-[#3f51d7] px-5 text-[18px] font-medium text-white transition hover:opacity-90"
          >
            Редактировать
          </button>
        </div>
      </div>

      <div className="grid gap-x-8 gap-y-6 py-6 md:grid-cols-2">
        <DetailItem label="Поставщик" value={contract.supplierName} />
        <DetailItem label="Номер договора" value={contract.number} />
        <DetailItem label="НДС" value={`${contract.vatPercent}%`} />
        <DetailItem label="Валюта" value={contract.currencyCode} />
        <DetailItem
          label="Сумма договора"
          value={formatMoney(contract.amountKzt)}
        />
        <DetailItem
          label="Доп. бюджет"
          value={
            contract.extraBudgetKzt === null
              ? "-"
              : formatMoney(contract.extraBudgetKzt)
          }
        />
        <DetailItem
          label="Усвоенный бюджет"
          value={formatMoney(contract.spentBudgetKzt)}
        />
        <DetailItem
          label="Дата подписания"
          value={formatDate(contract.signedAt)}
        />
        <DetailItem
          label="Дата окончания"
          value={getFakeEndDate(contract.signedAt)}
        />
        <DetailItem
          label="Файл договора"
          value="contract-file.pdf"
        />
      </div>

      <div className="rounded-[18px] bg-[#f9fafb] p-4">
        <div className="mb-3 text-[18px] font-semibold text-[#101828]">
          Освоение бюджета
        </div>

        <div className="space-y-2">
          <div className="text-[18px] text-[#344054]">
            {formatMoney(contract.spentBudgetKzt)}
          </div>

          <div className="h-[8px] w-full rounded-full bg-[#dfe4ea]">
            <div
              className={getProgressClassName(contract.status)}
              style={{ width: `${getSpentPercent(contract)}%` }}
            />
          </div>
        </div>
      </div>
      <button
        onClick={() => setIsEditOpen(true)}
        className="h-[44px] rounded-[10px] bg-[#3f51d7] px-5 text-[18px] font-medium text-white"
        >
        Редактировать
      </button>
      <EditContractModal
        isOpen={isEditOpen}
        contract={currentContract}
        onClose={() => setIsEditOpen(false)}
        onUpdated={(updated) => {
            setCurrentContract(updated);
            setIsEditOpen(false);
        }}
      />
    </div>
  );
}

interface DetailItemProps {
  label: string;
  value: string;
}

function DetailItem({ label, value }: DetailItemProps) {
  return (
    <div className="space-y-1">
      <div className="text-[15px] font-medium text-[#667085]">{label}</div>
      <div className="text-[20px] text-[#101828]">{value}</div>
    </div>
  );
}

function formatMoney(value: number): string {
  return new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("ru-RU").format(new Date(value));
}

function getFakeEndDate(value: string): string {
  const date = new Date(value);
  date.setFullYear(date.getFullYear() + 1);

  return new Intl.DateTimeFormat("ru-RU").format(date);
}

function getSpentPercent(contract: Contract): number {
  const totalBudget = contract.amountKzt + (contract.extraBudgetKzt ?? 0);

  if (totalBudget <= 0) {
    return 0;
  }

  return Math.min((contract.spentBudgetKzt / totalBudget) * 100, 100);
}

function getProgressClassName(status: Contract["status"]): string {
  if (status === "expired") {
    return "h-[8px] rounded-full bg-[#f5a623]";
  }

  if (status === "expiring_soon") {
    return "h-[8px] rounded-full bg-[#ff4d4f]";
  }

  return "h-[8px] rounded-full bg-[#34c759]";
}