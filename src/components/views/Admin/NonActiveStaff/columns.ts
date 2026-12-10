import type { IColumn } from "@/components/customUi/TableC/TableC";
import type { IStaff } from "@/types/staff";

export const columns = (locale: "id" | "en"): IColumn<IStaff>[] => [
  {
    id: "name",
    text: locale === "id" ? "Nama" : "Name",
  },
  {
    id: "email",
    text: "Email",
  },
  {
    id: "phone",
    text: locale === "id" ? "Nomor telepon" : "Phone",
  },
  {
    id: "actions",
    text: locale === "id" ? "Aksi" : "Actions",
  },
];

export type IColumnNonActiveStaff = IColumn<IStaff>;