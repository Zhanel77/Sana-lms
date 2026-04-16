import { ContractDetailsWidget } from "@/widgets/contracts/contract-details-widget";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;

  return <ContractDetailsWidget contractId={id} />;
}