import { Button, type ButtonProps } from "@mantine/core";
import type { ComponentPropsWithoutRef } from "react";

type AppButtonProps = ButtonProps & ComponentPropsWithoutRef<"button">;

export function AppButton(props: AppButtonProps) {
  return <Button radius="md" size={props.size ?? "md"} {...props} />;
}
