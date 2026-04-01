import { TextInput, type TextInputProps } from "@mantine/core";

export function AppInput(props: TextInputProps) {
  return <TextInput radius="md" size={props.size ?? "md"} {...props} />;
}
