export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;

export const UnitDiscountSelect = (locale: string) => [
    {
        value: "all",
        label: locale === "id" ? "Semua" : "All"
    },
    {
        value: "true",
        label: locale === "id" ? "Diskon" : "Discounted"
    },
    {
        value: "false",
        label: locale === "id" ? "Tidak Diskon" : "Not Discounted"
    }
]


export const LimitItemsSelect = [
    {label: "2", value: 2},
    {label: "10", value: 10},
    {label: "20", value: 20},
    {label: "40", value: 40},
]

export const LimitItemsSelect2 = [
    {label: "2", value: 2},
    {label: "8", value: 8},
    {label: "16", value: 16},
    {label: "32", value: 32},
]