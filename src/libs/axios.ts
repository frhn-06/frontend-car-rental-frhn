import axios from "axios";
import type { AxiosInstance, InternalAxiosRequestConfig } from "axios";
import { getSession, signOut } from 'next-auth/react'

const API: AxiosInstance = axios.create({
    // baseURL: process.env.NEXT_PUBLIC_BASE_URL_LOCAL,
    baseURL: process.env.NEXT_PUBLIC_BASE_URL,
    timeout: 30000,
});

API.interceptors.request.use(async (request: InternalAxiosRequestConfig) => {
    const session = await getSession()
    
    if(session && session.accessToken) {
        request.headers.Authorization = `Bearer ${session.accessToken}`
    }
    return request;
}, (error) => {
    return Promise.reject(error)
});

let isSignOutInProgress = false;

API.interceptors.response.use((response) => {
    return response
}, (async(error) => {
    console.log("error", error)

    const errorResponse = error.response;
    
    if(errorResponse?.data) {
        const customError = {
            message: errorResponse.data.meta.message,
            data: errorResponse.data.data,
            status: errorResponse.data.meta.status
        }

        if(!isSignOutInProgress && (customError.message === "jwt expired" || customError.message === "Unauthorized")) {
            isSignOutInProgress = true;
            await signOut({
                callbackUrl: "/login"
            });
        }

        return Promise.reject(customError)
    }

    return Promise.reject(error)
}))


export default API