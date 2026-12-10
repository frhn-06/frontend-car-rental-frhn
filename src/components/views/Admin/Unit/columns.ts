import type { IColumn } from "@/components/customUi/TableC/TableC";
import type { IUnit } from "@/types/unit";

export const columns = (locale: "id" | "en"): IColumn<IUnit>[] => [
    {
        id: "name",
        text: locale === "id" ? "Nama" : "Name",
    },
    {
        id: "model",
        text: "Model",
    },
    {
        id: "brand",
        text: locale === "id" ? "Merek" : "Brand",
    },
    {
        id: "dailyRate",
        text: locale === "id" ? "Harga" : "Daily Rate",
    },
    {
        id: "image",
        text: locale === "id" ? "Foto" : "Image",
    },
    {
        id: "actions",
        text: locale === "id" ? "Aksi" : "Actions",
    },
];

export type IColumnsUnitAdmin = IColumn<IUnit>;