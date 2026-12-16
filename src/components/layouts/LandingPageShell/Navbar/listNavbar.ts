export const listNavbar = (locale: "id" | "en") => [
    {
        href: "/",
        label: locale === "id" ? "Beranda" : "Home"
    },
    {
        href: "/unit",
        label: locale === "id" ? "Unit mobil" : "Car units"
    },
    {
        href: "/about",
        label: locale === "id" ? "Tentang kami" : "About us"
    },
    {
        href: "/contact",
        label: locale === "id" ? "Hubungi kami" : "Contact us"
    },
]

export type IListNavbar = ReturnType<typeof listNavbar>[number]