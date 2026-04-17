import { EmployeeDetailWidget } from "@/widgets/employees/ui/employee-detail-widget";

type EmployeePageProps = {
  params: Promise<{ id: string }>;
};

export default async function EmployeePage({ params }: EmployeePageProps) {
  const { id } = await params;
  return <EmployeeDetailWidget id={id} />;
}
