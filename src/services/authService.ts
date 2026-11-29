import API from "@/libs/axios";
import endpoint from "./endpoint";
import { ILogin, IRegister } from "@/types/auth";

const AuthService = {
    register: (payload: IRegister) => API.post(`${endpoint.AUTH}/register`, payload),

    login: (payload: ILogin) => API.post(`${endpoint.AUTH}/login`, payload),

    me: () => API.post(`${endpoint.AUTH}/me`)
}

export default AuthService;