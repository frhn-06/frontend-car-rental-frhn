
import { getServerSession } from "next-auth";
import "server-only";
import { authOptions } from "./authOptions";


export async function getAuthUser() {

    const session = await getServerSession(authOptions);

    console.log("session ", session)

    // Belum login NextAuth
    if (!session) {
        return {
            authenticated: false,
            user: null,
            tokenExpired: false,
        };
    }

    // Ambil access token BE dari JWT NextAuth
    const accessToken = session.accessToken;
    if (typeof accessToken !== "string" || !accessToken) {
        return {
            authenticated: false,
            user: null,
            tokenExpired: true,
        };
    }


    // Validasi token ke backend
    const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/auth/me`,
        {
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
        }
    );

    console.log(response)
    console.log(response.status)

    const result = await response.json();

    // Token BE expired atau tidak valid
    if (
        response.status === 401 || 
        result.meta.message === "jwt expired"  ||
        result.meta.message === "unauthorized"
    ) {
        return {
            authenticated: false,
            user: null,
            tokenExpired: true,
        };
    }

    if (!response.ok) {
        throw new Error("Gagal memverifikasi user ke backend");
        // throw new Error("Gagal memverifikasi user ke backend");
    }


    return {
        authenticated: true,
        user: result.data ?? result,
        tokenExpired: false,
    };
}
