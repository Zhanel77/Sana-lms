import Client from "../encore/generated/client";
import { getSession } from "next-auth/react";

const target = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:4000";

const client = new Client(target, {
  auth: async () => {
    const session = await getSession();
    return session?.accessToken || undefined;
  }
});

export const contractApi = {
  getList: async (supplierId: string) => {
    const response = await client.contractssuppliers.ListContracts({
      SupplierID: supplierId,
      Status: "",
      Search: "",
      ExpiryDateFrom: "",
      ExpiryDateTo: "",
      Page: 0,
      Limit: 100,
      IncludeInactive: false,
    });
    return response.contracts;
  },

  create: async (supplierId: string, data: any) => {
    return await client.contractssuppliers.CreateContract(supplierId, data);
  },

  addAmendment: async (contractId: string, data: { amendment_number: string, amendment_date: string, amendment_amount: number }) => {
    return await client.contractssuppliers.AddAmendment(contractId, data);
  }
};
