import { Car, ClipboardList, LayoutDashboard, Users2 } from "lucide-react";

const sidebarItems = {
    admin: (locale: "id" | "en"): ISidebarItem[] => [
        {
            href: "/admin/dashboard",
            text: locale === "id" ? "Dashboard" : "Dashboard",
            icon: <LayoutDashboard />,
            type: "item",
        },
        {
            href: "/admin/unit",
            text: locale === "id" ? "Unit" : "Units",
            icon: <Car />,
            type: "item",
        },
        {
            href: "/admin/unavailable-unit",
            text: locale === "id" ? "Unit Tidak Tersedia" : "Unavailable Units",
            icon: <Car />,
            type: "item",
        },
        {
            text: locale === "id" ? "Karyawan" : "Staff",
            icon: <Users2 />,
            type: "subs",
            items:  [
                {
                    href: "/admin/active-staff",
                    text: locale === "id" ? "Karyawan Aktif" : "Active Staff",
                },
                {
                    href: "/admin/nonactive-staff",
                    text: locale === "id" ? "Karyawan Non aktif" : "NonActive Staff",
                },
            ]
        },
    ],


    staff: (locale: "id" | "en"): ISidebarItem[] => [
        {
            href: "/staff/dashboard",
            text: locale === "id" ? "Dashboard" : "Dashboard",
            icon: <LayoutDashboard />,
            type: "item",
        },
        {
            href: "/staff/booking",
            text: locale === "id" ? "Pesanan" : "Booking",
            icon: <Car />,
            type: "item",
        },
        {
            href: "/staff/qr-scan",
            text: locale === "id" ? "Scan QR" : "QR Scan",
            icon: <Users2 />,
            type: "item",
        },
        {
            href: "/staff/unit-monitoring",
            text: locale === "id" ? "Monitoring Kendaraan" : "Unit Monitoring",
            icon: <Users2 />,
            type: "item",
        },
    ],


    customer: (locale: "id" | "en"): ISidebarItem[] => [
        {
            href: "/customer/booking",
            text: locale === "id" ? "Pesanan" : "Booking",
            icon: <ClipboardList />,
            type: "item",
        },
      
    ],
 
}



// export type ISidebarItem = ReturnType<typeof sidebarItems.admin>[number] | ReturnType<typeof sidebarItems.staff>[number]

export type ISidebarSubItem = {
  href: string;
  text: string;
};

export type ISidebarItem =
  | {
      type: "item";
      href: string;
      text: string;
      icon: React.ReactNode;
    }
  | {
      type: "subs";
      text: string;
      icon: React.ReactNode;
      items: ISidebarSubItem[];
    };

export default sidebarItems