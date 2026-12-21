import { IUnit } from "@/types/unit";
import { Fuel, Users } from "lucide-react";

export const spesifications = (unit: IUnit, locale: "id" | "en") => [
    {
        icon: <Users />, 
        label: locale === "id" ? "Kapasitas" : "Seat Capacity", 
        data: unit.seatCapacity
    },
    {
        icon: <Users />, 
        label: locale === "id" ? "Transmisi" : "Transimission", 
        data: unit.transmission
    },
    {
        icon: <Fuel />, 
        label: locale === "id" ? "Bahan Bakar" : "Fuel Type",
        data: unit.fuelType === "DIESEL" ? 
            locale === "id" ? "SOLAR" : "SOLAR" : 
            locale === "id" ? "BENSIN" : "PETROL"
    },
    {
        icon: <Users />, 
        label: locale === "id" ? "Tahun" : "Years",
        data: unit.year
    },
]