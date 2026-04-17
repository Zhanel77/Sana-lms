import { Modal, type ModalProps } from "@mantine/core";

export function AppModal(props: ModalProps) {
  return (
    <Modal 
      centered 
      radius="lg" 
      overlayProps={{
        backgroundOpacity: 0.55,
        blur: 4,
      }}
      {...props} 
    />
  );
}
