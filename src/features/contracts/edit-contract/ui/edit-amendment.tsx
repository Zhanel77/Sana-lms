// "use client";

// import { useMemo, useEffect, useState } from "react";
// import { FileInput } from "@mantine/core";
// import styles from "@/features/contracts/create-contract/ui/create-contract-modal.module.scss";

// export interface EditableAmendment {
//   id: string;
//   number: string;
//   date: string;
//   amountKzt: number;
//   fileName: string | null;
// }

// interface EditAmendmentModalProps {
//   isOpen: boolean;
//   amendment: EditableAmendment | null;
//   onClose: () => void;
//   onSave: (amendment: EditableAmendment) => void;
//   onDelete: (amendmentId: string) => void;
// }

// interface EditAmendmentFormState {
//   number: string;
//   date: string;
//   amountKzt: string;
//   fileName: string;
//   file: File | null;
// }

// export function EditAmendmentModal({
//   isOpen,
//   amendment,
//   onClose,
//   onSave,
//   onDelete,
// }: EditAmendmentModalProps) {
//   const initialForm = useMemo(
//     () => ({
//       number: amendment?.number ?? "",
//       date: amendment?.date ?? "",
//       amountKzt: amendment?.amountKzt ? String(amendment.amountKzt) : "",
//       fileName: amendment?.fileName ?? "",
//     }),
//     [amendment],
//   );
//   const [form, setForm] = useState<EditAmendmentFormState>({
//     ...initialForm,
//     file: null,
//   });

//   const [errors, setErrors] = useState<Record<string, string>>({});

//   useEffect(() => {
//     if (!isOpen) return;

//     function handleEsc(event: KeyboardEvent) {
//       if (event.key === "Escape") {
//         onClose();
//       }
//     }

//     document.addEventListener("keydown", handleEsc);
//     return () => document.removeEventListener("keydown", handleEsc);
//   }, [isOpen, onClose]);

//   function handleChange(
//     key: keyof EditAmendmentFormState,
//     value: string | File | null,
//   ) {
//     setForm((prev) => ({ ...prev, [key]: value }));
//   }

//   function validate() {
//     const nextErrors: Record<string, string> = {};

//     if (!form.number.trim()) {
//       nextErrors.number = "Введите номер доп. соглашения";
//     }

//     if (!form.date.trim()) {
//       nextErrors.date = "Выберите дату подписания";
//     }

//     if (!form.amountKzt.trim()) {
//       nextErrors.amountKzt = "Введите сумму соглашения";
//     } else {
//       const value = Number(form.amountKzt);
//       if (Number.isNaN(value) || value <= 0) {
//         nextErrors.amountKzt = "Сумма должна быть больше 0";
//       }
//     }

//     setErrors(nextErrors);
//     return Object.keys(nextErrors).length === 0;
//   }

//   function getFieldClass(hasError?: string) {
//     return hasError ? `${styles.input} ${styles.inputError}` : styles.input;
//   }

//   function handleSubmit() {
//     if (!amendment) return;
//     if (!validate()) return;

//     onSave({
//       id: amendment.id,
//       number: form.number.trim(),
//       date: form.date,
//       amountKzt: Number(form.amountKzt),
//       fileName: form.file ? form.file.name : form.fileName.trim() || null,
//     });

//     onClose();
//   }

//   function handleDelete() {
//     if (!amendment) return;
//     onDelete(amendment.id);
//     onClose();
//   }

//   if (!isOpen || !amendment) {
//     return null;
//   }

//   return (
//     <>
//       <div className={styles.innerOverlay} onClick={onClose} />

//       <div className={styles.innerLayer}>
//         <div
//           className={styles.innerModal}
//           onClick={(event) => event.stopPropagation()}
//         >
//           <div className={styles.headerRow}>
//             <h2 className={styles.modalTitle}>Редактировать доп. соглашение</h2>

//             <button
//               type="button"
//               onClick={onClose}
//               className={styles.closeButton}
//               aria-label="Закрыть"
//             >
//               ×
//             </button>
//           </div>

//           <div className={styles.body}>
//             <div className={styles.field}>
//               <label className={styles.label}>Номер доп. соглашения *</label>
//               <input
//                 className={getFieldClass(errors.number)}
//                 placeholder="Номер"
//                 value={form.number}
//                 onChange={(e) => handleChange("number", e.target.value)}
//               />
//               {errors.number ? (
//                 <span className={styles.errorText}>{errors.number}</span>
//               ) : null}
//             </div>

//             <div className={styles.field}>
//               <label className={styles.label}>Дата подписания *</label>
//               <input
//                 type="date"
//                 className={getFieldClass(errors.date)}
//                 value={form.date}
//                 onChange={(e) => handleChange("date", e.target.value)}
//               />
//               {errors.date ? (
//                 <span className={styles.errorText}>{errors.date}</span>
//               ) : null}
//             </div>

//             <div className={styles.field}>
//               <label className={styles.label}>Сумма соглашения *</label>
//               <input
//                 type="number"
//                 className={getFieldClass(errors.amountKzt)}
//                 placeholder="Введите сумму"
//                 value={form.amountKzt}
//                 onChange={(e) => handleChange("amountKzt", e.target.value)}
//               />
//               {errors.amountKzt ? (
//                 <span className={styles.errorText}>{errors.amountKzt}</span>
//               ) : null}
//             </div>

//             <div className={styles.field}>
//               <label className={styles.label}>Загрузить файл договора</label>
//               <FileInput
//                 placeholder="Выберите файл"
//                 accept=".pdf,.png,.jpg,.jpeg"
//                 value={form.file}
//                 onChange={(file) => {
//                   setForm((prev) => ({
//                     ...prev,
//                     file,
//                     fileName: file ? file.name : "",
//                   }));
//                 }}
//                 classNames={{
//                   input: styles.fileInput, 
//                 }}
//               />
//               {form.fileName && (
//                 <div className={styles.filePlaceholder}>
//                   {form.fileName}
//                 </div>
//               )}
//             </div>

//             <div className={styles.footer}>
//               <button
//                 type="button"
//                 className={styles.deleteTextButton}
//                 onClick={handleDelete}
//               >
//                 <img src="/icons/trash.png" alt="Удалить" />
//                 Удалить
//               </button>

//               <div className={styles.footerActions}>
//                 <button
//                   type="button"
//                   className={styles.textButton}
//                   onClick={onClose}
//                 >
//                   Отмена
//                 </button>

//                 <button
//                   type="button"
//                   className={styles.secondaryButton}
//                   onClick={handleSubmit}
//                 >
//                   Изменить
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }