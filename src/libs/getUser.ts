
import { getServerSession } from "next-auth";
import "server-only";
import { authOptions } from "./authOptions";


export async function getAuthUser() {

    const session = await getServerSession(authOptions);

    console.log("session ", session)

    // Belum login NextAuth
    if (!session?.user?.accessToken) {
        return {
            authenticated: false,
            user: null,
            tokenExpired: false,
        };
    }

    // Ambil access token BE dari JWT NextAuth
    const accessToken = session.user.accessToken;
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

    // Token BE expired atau tidak valid
    if (response.status === 401) {
        return {
            authenticated: false,
            user: null,
            tokenExpired: true,
        };
    }

    if (!response.ok) {
        throw new Error("Gagal memverifikasi user ke backend");
    }

    const result = await response.json();

    return {
        authenticated: true,
        user: result.data ?? result,
        tokenExpired: false,
    };
}
