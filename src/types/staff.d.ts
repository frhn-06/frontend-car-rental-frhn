export type IStaff = {
    id: number;
    name: string;
    email: string;
    role: string;
    phone?: string | undefined;
    createdAt?: string;
    updatedAt?: string;
}

export type IStaffPayload = Omit<IStaff, "id", "role", "createdAt", "updatedAt" > & {
    password: string;
    confirmPassword: string;
}

export type IStaffUpdateInfoPayload = Omit<IStaff, "id", "role", "createdAt", "updatedAt" >
