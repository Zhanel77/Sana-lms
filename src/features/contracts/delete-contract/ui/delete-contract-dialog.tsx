"use client";

import styles from "@/features/contracts/create-contract/ui/create-contract-modal.module.scss";

interface DeleteContractDialogProps {
  isOpen: boolean;
  count: number;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
}

export function DeleteContractDialog({
  isOpen,
  onClose,
  onConfirm,
}: DeleteContractDialogProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />

      <div className={styles.modalLayer}>
        <div
          className={styles.modal}
          onClick={(event) => event.stopPropagation()}
          style={{ maxWidth: 400 }}
        >
          <div
            className={styles.body}
            style={{
              paddingTop: 28,
              paddingBottom: 28,
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                background: "#FEE4E2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#F04438",
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              !
            </div>

            <div
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: "#101828",
                lineHeight: 1.35,
                marginTop: 8,
              }}
            >
              Вы уверены, что хотите удалить договор?
            </div>

            <div
              style={{
                fontSize: 16,
                color: "#667085",
                lineHeight: 1.5,
              }}
            >
              Этот договор может быть связан с заявками. Вы уверены, что хотите продолжить? Это действие нельзя отменить.
            </div>

            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 16,
              }}
            >
              <button
                type="button"
                onClick={onClose}
                className={styles.textButton}
                style={{ fontSize: 18 }}
              >
                Отмена
              </button>

              <button
                type="button"
                className={styles.confirmButton}
                onClick={onConfirm}
                style={{
                  height: 44,
                  border: "none",
                  borderRadius: 10,
                  background: "#FF5A5F",
                  padding: "0 24px",
                  color: "#FFFFFF",
                  fontSize: 18,
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                Удалить
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}