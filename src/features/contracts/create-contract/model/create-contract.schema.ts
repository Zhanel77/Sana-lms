import type {
  CreateContractFormValues,
  CreateContractPayload,
} from "./create-contract.types";

export interface CreateContractValidationErrors {
  supplierId?: string;
  contractNumber?: string;
  signedDate?: string;
  endDate?: string;
  vatPercent?: string;
  amount?: string;
  currency?: string;
  file?: string;
}

export function validateCreateContractForm(
  values: CreateContractFormValues,
): CreateContractValidationErrors {
  const errors: CreateContractValidationErrors = {};

  if (!values.supplierId.trim()) {
    errors.supplierId = "Выберите поставщика";
  }

  if (!values.contractNumber.trim()) {
    errors.contractNumber = "Введите номер договора";
  }

  if (!values.signedDate.trim()) {
    errors.signedDate = "Выберите дату подписания";
  }

  if (!values.endDate.trim()) {
    errors.endDate = "Выберите дату истечения";
  }

  if (values.signedDate && values.endDate) {
    const signedDate = new Date(values.signedDate).getTime();
    const endDate = new Date(values.endDate).getTime();

    if (endDate <= signedDate) {
      errors.endDate = "Дата истечения должна быть позже даты подписания";
    }
  }

  if (!values.vatPercent.trim()) {
    errors.vatPercent = "Введите процент НДС";
  } else {
    const vatPercent = Number(values.vatPercent);
    if (Number.isNaN(vatPercent) || vatPercent < 0) {
      errors.vatPercent = "Введите корректный процент НДС";
    }
  }

  if (!values.amount.trim()) {
    errors.amount = "Введите сумму договора";
  } else {
    const amount = Number(values.amount);
    if (Number.isNaN(amount) || amount <= 0) {
      errors.amount = "Сумма должна быть больше 0";
    }
  }

  if (values.amountCurrency.trim() && !values.currency.trim()) {
    errors.currency = "Укажите валюту";
  }

  if (values.file) {
    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/jpg",
    ];

    if (!allowedTypes.includes(values.file.type)) {
      errors.file = "Поддерживаются только PDF, JPG, PNG";
    }
  }

  return errors;
}

export function mapCreateContractFormToPayload(
  values: CreateContractFormValues,
): CreateContractPayload {
  const vatPercent = Number(values.vatPercent);
  const amount = Number(values.amount);
  const amountCurrency = values.amountCurrency.trim()
    ? Number(values.amountCurrency)
    : null;

  return {
    supplierId: values.supplierId,
    contractNumber: values.contractNumber.trim(),
    signedDate: values.signedDate,
    endDate: values.endDate,
    vatFlag: vatPercent > 0,
    vatPercent,
    amount,
    amountCurrency,
    currency: values.currency.trim() || null,
    file: values.file,
    amendmentNumber: values.amendment?.amendmentNumber?.trim() || null,
    amendmentDate: values.amendment?.amendmentDate?.trim() || null,
    amendmentAmount: values.amendment?.amendmentAmount?.trim()
      ? Number(values.amendment.amendmentAmount)
      : null,
  };
}

export function getContractTotal(values: CreateContractFormValues): number {
  const amount = Number(values.amount) || 0;
  const amendmentAmount = Number(values.amendment?.amendmentAmount || 0) || 0;

  return amount + amendmentAmount;
}