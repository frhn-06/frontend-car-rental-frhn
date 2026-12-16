export type IUnit = {
    id: number;
    name: string;
    model: string;
    brand: string;
    dailyRate: string;
    seatCapacity: number;
    discount: number;
    plat: string;
    year: number;
    color: string;
    slug: string;

    image: string;
    imagePublicId: string;
    images: string[];
    imagesPublicId: string[];

    fuelType: string;
    category: string;
    transmission: string;
    status: string;

    createdAt: string;
    updatedAt: string;
};



export type IUnitUpdate = {
    id?: number;
    name?: string;
    model?: string;
    brand?: string;
    dailyRate?: string | number;
    seatCapacity?: number | string;
    discount?: number;
    plat?: string;
    year?: number | string;
    color?: string;

    category?: string;
    transmission?: string;
}


export type IRemoveOneImage = {
    publicId: string;
}


export type IUnitStatus = {
    status: "ACTIVE" | "INACTIVE" | "MAINTENANCE"
}

export type IUnitDiscont = {
    discount: number
}