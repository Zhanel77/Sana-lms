import { Select, type SelectProps } from "@mantine/core";

export function AppSelect(props: SelectProps) {
  return <Select radius="md" size={props.size ?? "md"} {...props} />;
}
