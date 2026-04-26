const importErrorMessages: Array<[string, string]> = [
  ["supplier is required", "Заполните колонку Поставщик."],
  ["supplier not found", "Поставщик не найден в базе."],
  ["contract_number is required", "Заполните колонку Номер договора."],
  ["contract with this contract_number already exists", "Договор с таким номером уже существует."],
  ["duplicate contract_number in file", "Номер договора дублируется внутри файла."],
  ["signed_date is required", "Заполните колонку Дата подписания."],
  ["end_date is required", "Заполните колонку Дата истечения."],
  ["end_date must be after signed_date", "Дата истечения должна быть позже даты подписания."],
  ["vat_flag is required", "Заполните колонку Процент НДС."],
  ["invalid vat_flag", "Некорректный процент НДС."],
  ["amount is required", "Заполните колонку Сумма договора."],
  ["invalid amount", "Некорректная сумма договора."],
  ["amount_currency is required", "Заполните колонку Сумма договора в иностранной валюте."],
  ["invalid amount_currency", "Некорректная сумма договора в иностранной валюте."],
  ["currency is required", "Заполните колонку Тип иностранной валюты."],
  ["invalid currency", "Некорректный тип иностранной валюты. Используйте ISO 4217, например KZT, USD, EUR."],
  ["already exists", "Такая запись уже существует."],
  ["duplicate key value violates unique constraint", "Такая запись уже используется в базе данных."],
  ["constraint failed", "Нарушена уникальность данных."],
];

export function formatContractImportMessage(message: string): string {
  const msg = message.toLowerCase();

  const found = importErrorMessages.find(([key]) =>
    msg.includes(key.toLowerCase()),
  );

  if (found) {
    return found[1];
  }

  if (msg.includes("is required") || msg.includes("empty")) {
    return "Поле обязательно для заполнения.";
  }

  if (msg.includes("invalid format") || msg.includes("invalid")) {
    return "Неверный формат данных.";
  }

  if (msg.includes("already exists in database")) {
    return "Договор уже зарегистрирован в системе.";
  }

  return message;
}