export type IUser = {
    id: number;
    name: string;
    email: string;
    role: string;
    phone?: string | undefined;
    createdAt?: string;
    updatedAt?: string;
}

export type IUserAuth = IUser & {
    accessToken?: string | undefined
}