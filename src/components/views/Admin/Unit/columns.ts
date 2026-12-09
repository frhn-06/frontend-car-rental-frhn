export const columns = (locale: "id" | "en") => [
    {
        id: "name",
        text: locale === "id" ? "Nama" : "Name",
    },
    {
        id: "model",
        text: locale === "id" ? "Model" : "Model",
    },
    {
        id: "brand",
        text: locale === "id" ? "Marek" : "Brand",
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
]

export type IColumnsUnitAdmin = ReturnType<typeof columns>[number]