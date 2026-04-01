import { Modal, type ModalProps } from "@mantine/core";

export function AppModal(props: ModalProps) {
  return <Modal centered radius="lg" {...props} />;
}
