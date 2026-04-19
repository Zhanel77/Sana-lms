const importColumnNames: Record<string, string> = {
  birth_date: "Дата рождения",
  department: "Департамент",
  direction: "Направление",
  dzo_id: "ДЗО",
  email: "Почта",
  full_name: "ФИО",
  internal_phone: "Внутренний номер",
  position: "Должность",
  short_name: "Фамилия и инициалы",
};

const importErrorMessages: Array<[string, string]> = [
  ["not authenticated", "Не удалось проверить авторизацию. Войдите в систему заново."],
  ["unauthenticated", "Не удалось проверить авторизацию. Войдите в систему заново."],
  ["insufficient permissions", "У вас нет прав для импорта сотрудников."],
  ["permission denied", "У вас нет прав для импорта сотрудников."],
  ["request body is required", "Не удалось отправить данные файла. Попробуйте загрузить файл еще раз."],
  ["file_name is required", "Не удалось определить название файла. Выберите файл заново."],
  ["only .xlsx files are supported", "Поддерживаются только файлы .xlsx."],
  ["file_data is empty", "Файл пустой или не был передан. Выберите файл заново."],
  ["invalid xlsx file", "Не удалось открыть Excel-файл. Проверьте формат файла."],
  ["xlsx file has no sheets", "В Excel-файле нет листов."],
  ["failed to read xlsx rows", "Не удалось прочитать строки из Excel-файла."],
  ["xlsx file is empty", "Excel-файл пустой."],
  ["file has no data rows", "В файле нет строк с данными для импорта."],
  ["dzo_id is required", "Заполните колонку ДЗО."],
  ["full_name is required", "Заполните колонку ФИО."],
  ["email is required", "Заполните колонку Почта."],
  ["employee with this email already exists", "Сотрудник с такой почтой уже существует."],
  ["invalid email format", "Некорректный формат почты."],
  ["invalid birth_date format", "Некорректный формат даты рождения. Используйте формат YYYY-MM-DD."],
  ["invalid user_id format", "Некорректный ID пользователя."],
  ["invalid dzo_id format", "Некорректный ID ДЗО."],
  ["dzo not found", "ДЗО не найдено."],
  ["invalid company_id in token", "Не удалось определить компанию пользователя."],
  ["invalid auth param", "Не удалось проверить данные авторизации."],
  ["selected_rows", "Выберите строки для импорта."],
  ["file_data", "Не удалось прочитать файл."],
];

export function formatEmployeeImportMessage(message: string): string {
  const rowMatch = message.match(/^row\s+(\d+):\s*(.*)$/i);
  const rowPrefix = rowMatch ? `Строка ${rowMatch[1]}: ` : "";
  const rawMessage = rowMatch ? rowMatch[2] : message;
  const normalizedMessage = rawMessage
    .replace(/^(invalid_argument|already_exists|not_found|unauthenticated):\s*/i, "")
    .toLowerCase();

  if (normalizedMessage.includes("missing required columns")) {
    const columns = rawMessage
      .split(":")
      .slice(1)
      .join(":")
      .split(",")
      .map((column) => importColumnNames[column.trim()] ?? column.trim())
      .filter(Boolean)
      .join(", ");

    return columns
      ? `${rowPrefix}Проверьте таблицу: не хватает обязательных колонок ${columns}.`
      : `${rowPrefix}Проверьте таблицу на соответствие формату данных.`;
  }

  const translatedMessage = importErrorMessages.find(([pattern]) =>
    normalizedMessage.includes(pattern),
  )?.[1];

  if (translatedMessage) {
    return `${rowPrefix}${translatedMessage}`;
  }

  if (message.startsWith("Import request failed")) {
    return "Не удалось выполнить импорт. Попробуйте еще раз.";
  }

  return `${rowPrefix}${rawMessage}`;
}
