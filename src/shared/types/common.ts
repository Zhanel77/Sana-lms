export type Nullable<T> = T | null;

export type Role = "employee" | "hr" | "admin";

export type RoleZone = "public" | Role;

export type AsyncStatus = "idle" | "loading" | "success" | "error";
