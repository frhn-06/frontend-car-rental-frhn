import { Car, LayoutDashboard, Users2 } from "lucide-react";

const sidebarItems = {
    admin: (locale: "id" | "en") => [
        {
            href: "/admin/dashboard",
            text: locale === "id" ? "Dashboard" : "Dashboard",
            icon: <LayoutDashboard />
        },
        {
            href: "/admin/unit",
            text: locale === "id" ? "Unit" : "Units",
            icon: <Car />
        },
        {
            href: "/admin/unavailable-unit",
            text: locale === "id" ? "Unit Tidak Tersedia" : "Unavailable Units",
            icon: <Car />
        },
        {
            href: "/admin/staff",
            text: locale === "id" ? "Karyawan" : "Staff",
            icon: <Users2 />
        },
    ],


    staff: (locale: "id" | "en") => [
        {
            href: "/staff/dashboard",
            text: locale === "id" ? "Dashboard" : "Dashboard",
            icon: <LayoutDashboard />
        },
        {
            href: "/staff/unit",
            text: locale === "id" ? "Unit" : "Units",
            icon: <Car />
        },
        {
            href: "/staff/staff",
            text: locale === "id" ? "Karyawan" : "Staff",
            icon: <Users2 />
        },
    ],

    
    
}



export type ISidebarItem = ReturnType<typeof sidebarItems.admin>[number] | ReturnType<typeof sidebarItems.staff>[number]

export default sidebarItems