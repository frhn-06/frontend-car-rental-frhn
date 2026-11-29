export type IUser = {
    id: number;
    name: string;
    email: string;
    phone?: string | undefined;
    createdAt?: string;
    updatedAt?: string;
}

export type IUserAuth = IUser & {
    accessToken?: string | undefined
}