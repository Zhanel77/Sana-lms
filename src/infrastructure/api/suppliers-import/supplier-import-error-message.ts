const importErrorMessages: Array<[string, string]> = [
  ["bin_or_iin is required", "Заполните колонку БИН/ИИН."],
  ["supplier with this bin_or_iin already exists", "Поставщик с таким БИН/ИИН уже существует в базе."],
  ["duplicate bin_or_iin in file", "БИН/ИИН дублируется внутри файла."],
  ["invalid bin_or_iin format", "Некорректный формат БИН/ИИН (должно быть 12 цифр)."],
  ["name is required", "Укажите наименование поставщика."],
  ["supplier already exists", "Поставщик с таким БИН/ИИН уже зарегистрирован в системе"],
  ["duplicate key value violates unique constraint", "Этот БИН/ИИН уже используется в базе данных"],
  ["already_exists", "Запись уже существует"],
  ["constraint failed", "Нарушена уникальность данных (дубликат)"],
];

export function formatSupplierImportMessage(message: string): string {
  const msg = message.toLowerCase();

  if (msg.includes("already exists in database")) {
    const binMatch = message.match(/\d+/);
    const bin = binMatch ? binMatch[0] : "";
    return `Поставщик с БИН/ИИН ${bin} уже зарегистрирован в системе`;
  }

  if (msg.includes("is required") || msg.includes("empty")) {
    return "Поле обязательно для заполнения";
  }
  
  if (msg.includes("invalid format")) {
    return "Неверный формат данных";
  }

  return message;
}