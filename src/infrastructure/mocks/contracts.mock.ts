import type { SupplierContractsGroup } from "@/entities/contract/model/contract.types";

export const contractsMock: SupplierContractsGroup[] = [
  {
    supplierId: "supplier-1",
    supplierName: "АО «Растория»",
    contracts: [
      {
        id: "contract-1",
        supplierId: "supplier-1",
        supplierName: "АО «Растория»",
        number: "№003-12836-2026",
        vatPercent: 12,
        amountKzt: 12437000,
<<<<<<< HEAD
=======
        foreignAmount: null,
        currencyCode: "KZT",
>>>>>>> feat/contracts-suppliers-actions
        extraBudgetKzt: 1000000,
        spentBudgetKzt: 6123500,
        signedAt: "2026-02-21",
        endDate: "2026-03-15",
<<<<<<< HEAD
        currencyCode: "KZT",
        status: "active",
=======
        fileName: "dogovor-rastoria.pdf",
        amendments: [
          {
            id: "amendment-1",
            number: "№001-12345-2026",
            date: "2026-01-31",
            amountKzt: 1000000,
            fileName: "dop-soglashenie-1.pdf",
          },
        ],
        history: [
          {
            id: "history-1",
            date: "2026-02-21T10:00:00",
            user: "Администратор",
            action: "CREATED",
            changes: "Создан договор №003-12836-2026",
          },
          {
            id: "history-2",
            date: "2026-01-31T16:40:00",
            user: "Администратор",
            action: "AMENDMENT_ADDED",
            changes:
              "Добавлено доп. соглашение №001-12345-2026, сумма: 1 000 000,00",
          },
        ],
        ignoredExpiringSoon: false,
        status: "EXPIRING_SOON",
>>>>>>> feat/contracts-suppliers-actions
      },
      {
        id: "contract-2",
        supplierId: "supplier-1",
        supplierName: "АО «Растория»",
        number: "№124-ОПРС/2026",
        vatPercent: 8,
        amountKzt: 1450000,
<<<<<<< HEAD
=======
        foreignAmount: null,
        currencyCode: "KZT",
>>>>>>> feat/contracts-suppliers-actions
        extraBudgetKzt: null,
        spentBudgetKzt: 1000000,
        signedAt: "2026-04-01",
        endDate: "2026-05-05",
<<<<<<< HEAD
        currencyCode: "KZT",
        status: "active",
=======
        fileName: null,
        amendments: [],
        history: [
          {
            id: "history-3",
            date: "2026-04-01T09:15:00",
            user: "Администратор",
            action: "CREATED",
            changes: "Создан договор №124-ОПРС/2026",
          },
        ],
        ignoredExpiringSoon: false,
        status: "ACTIVE",
>>>>>>> feat/contracts-suppliers-actions
      },
      {
        id: "contract-3",
        supplierId: "supplier-1",
        supplierName: "АО «Растория»",
        number: "№1-273883 до 13.09.2026",
        vatPercent: 12,
        amountKzt: 2999999.99,
<<<<<<< HEAD
=======
        foreignAmount: null,
        currencyCode: "KZT",
>>>>>>> feat/contracts-suppliers-actions
        extraBudgetKzt: null,
        spentBudgetKzt: 1500500,
        signedAt: "2026-01-01",
        endDate: "2026-08-30",
<<<<<<< HEAD
        currencyCode: "KZT",
        status: "active",
=======
        fileName: null,
        amendments: [],
        history: [
          {
            id: "history-4",
            date: "2026-01-01T11:00:00",
            user: "Администратор",
            action: "CREATED",
            changes: "Создан договор №1-273883 до 13.09.2026",
          },
        ],
        ignoredExpiringSoon: false,
        status: "ACTIVE",
>>>>>>> feat/contracts-suppliers-actions
      },
    ],
  },
  {
    supplierId: "supplier-2",
    supplierName: "ИП «Курмагазы күй»",
    contracts: [
      {
        id: "contract-4",
        supplierId: "supplier-2",
        supplierName: "ИП «Курмагазы күй»",
        number: "№001-ОПРС/2026",
        vatPercent: 0,
        amountKzt: 1200000,
<<<<<<< HEAD
=======
        foreignAmount: null,
        currencyCode: "KZT",
>>>>>>> feat/contracts-suppliers-actions
        extraBudgetKzt: 1000000,
        spentBudgetKzt: 800000,
        signedAt: "2026-02-21",
        endDate: "2026-04-10",
<<<<<<< HEAD
        currencyCode: "KZT",
        status: "active",
=======
        fileName: "kurmagazy-contract.pdf",
        amendments: [],
        history: [
          {
            id: "history-5",
            date: "2026-02-21T12:00:00",
            user: "Администратор",
            action: "CREATED",
            changes: "Создан договор №001-ОПРС/2026",
          },
        ],
        ignoredExpiringSoon: false,
        status: "EXPIRING_SOON",
>>>>>>> feat/contracts-suppliers-actions
      },
    ],
  },
];