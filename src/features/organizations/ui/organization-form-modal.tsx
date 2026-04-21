"use client";

import { Stack } from "@mantine/core";
import { useForm } from "@mantine/form";

import type {
  CreateOrganizationInput,
  Organization,
  OrganizationType,
} from "@/entities/organization/model/organization";
import { AppButton } from "@/shared/ui/app-button";
import { AppInput } from "@/shared/ui/app-input";
import { AppModal } from "@/shared/ui/app-modal";
import { AppSelect } from "@/shared/ui/app-select";

type OrganizationFormValues = {
  code: string;
  name: string;
  type: OrganizationType;
};

type OrganizationFormModalProps = {
  initialValue?: Organization | null;
  loading?: boolean;
  mode: "create" | "edit";
  onClose: () => void;
  onSubmit: (values: CreateOrganizationInput) => Promise<void>;
  opened: boolean;
};

const organizationTypeOptions = [
  { label: "Company", value: "company" },
  { label: "Subsidiary", value: "subsidiary" },
  { label: "Department", value: "department" },
  { label: "Division", value: "division" },
];

function getInitialValues(value?: Organization | null): OrganizationFormValues {
  return {
    code: value?.code ?? "",
    name: value?.name ?? "",
    type: value?.type ?? "company",
  };
}

export function OrganizationFormModal({
  initialValue,
  loading = false,
  mode,
  onClose,
  onSubmit,
  opened,
}: OrganizationFormModalProps) {
  const form = useForm<OrganizationFormValues>({
    initialValues: getInitialValues(initialValue),
    validate: {
      code: (value) => (value.trim() ? null : "Code is required"),
      name: (value) => (value.trim() ? null : "Name is required"),
    },
  });

  return (
    <AppModal
      onClose={onClose}
      opened={opened}
      title={mode === "create" ? "Create organization" : "Edit organization"}
    >
      <form
        onSubmit={form.onSubmit(async (values) => {
          await onSubmit({
            code: values.code.trim(),
            name: values.name.trim(),
            type: values.type,
          });
        })}
      >
        <Stack>
<<<<<<< HEAD
          <AppInput
            label="Name"
            placeholder="Corporate academy"
            {...form.getInputProps("name")}
          />
=======
          <AppInput label="Name" placeholder="Corporate academy" {...form.getInputProps("name")} />
>>>>>>> feat/contracts-suppliers-actions
          <AppInput label="Code" placeholder="ACADEMY" {...form.getInputProps("code")} />
          <AppSelect
            data={organizationTypeOptions}
            label="Type"
            {...form.getInputProps("type")}
          />
          <AppButton loading={loading} type="submit">
            {mode === "create" ? "Create" : "Save changes"}
          </AppButton>
        </Stack>
      </form>
    </AppModal>
  );
}
