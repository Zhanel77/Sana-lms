import { getContractById } from "@/infrastructure/api/contracts/contracts-api";
import { ContractDetailsCard } from "./contract-details-card";

interface ContractDetailsWidgetProps {
  contractId: string;
}

export async function ContractDetailsWidget({
  contractId,
}: ContractDetailsWidgetProps) {
  const contract = await getContractById(contractId);

  if (!contract) {
    return (
      <section className="min-h-screen bg-[#f3f5f9] px-6 py-8">
        <div className="mx-auto max-w-[900px] rounded-[24px] bg-white p-10 shadow-[0_1px_3px_rgba(16,24,40,0.06)]">
          <h1 className="text-[32px] font-semibold text-[#101828]">
            Договор не найден
          </h1>
          <p className="mt-3 text-[18px] text-[#667085]">
            Проверь идентификатор договора или вернись в реестр договоров.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#f3f5f9] px-6 py-8">
      <div className="mx-auto max-w-[900px] space-y-6">
        <header className="space-y-2">
          <h1 className="text-[40px] font-semibold text-[#101828]">
            Карточка договора
          </h1>
          <p className="text-[20px] text-[#667085]">
            Просмотр данных по выбранному договору.
          </p>
        </header>

        <ContractDetailsCard contract={contract} />
      </div>
    </section>
  );
}