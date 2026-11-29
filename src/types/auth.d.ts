export type IRegister = {
    name: string;
    email: string;
    phone?: string;
    password: string;
    confirmPassword: string;
}


export type ILogin = {
    identifier: string;
    password: string;
}