import { IUserAuth } from "@/types/user";
import NextAuth from "next-auth";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";


export const authOptions: NextAuthOptions = {
    session: {
        strategy: "jwt",
    },
    secret: process.env.NEXTAUTH_SECRET,
    providers: [
        CredentialsProvider({
            id: "credentials",
            name: "credentials",

            credentials: {
                identifier: {
                    label: "identifier",
                    type: "text",
                },
                password: {
                    label: "password",
                    type: "password",
                },
            },

            async authorize(credentials) {
                const identifier = credentials?.identifier;
                const password = credentials?.password;

                // const responseLogin = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL_LOCAL}/auth/login`, {
                const responseLogin = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/auth/login`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        identifier,
                        password
                    })
                });

                const resultLogin = await responseLogin.json()

                const token = resultLogin.data;
                
                if(!responseLogin.ok || responseLogin.status !== 200 || !token) {
                    throw Error("Email / name or password is wrong");
                }

                // const responseGetMe = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL_LOCAL}/auth/me`, {
                const responseGetMe = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/auth/me`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const resultGetMe = await responseGetMe.json();

                const user = resultGetMe.data;

                if(!responseGetMe.ok || responseGetMe.status !== 200 || !user) {
                    throw Error("Internet server error");
                }

                (user as IUserAuth).accessToken = token;
                
                return user;
            },
        }),

        CredentialsProvider({
            id: "credentials-after-register",
            name: "credentials-after-register",
            credentials: {
                id: {
                    label: "id",
                    type: "text"
                }
            },
            async authorize(credentials) {
                const id = credentials?.id;

                // const responseLogin = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL_LOCAL}/auth/login-after-register`, {
                const responseLogin = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/auth/login-after-register`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        id
                    })
                })

                console.log(responseLogin)

                const result = await responseLogin.json();

                console.log(result)

                const token = result.data;

                if(!responseLogin.ok || responseLogin.status !== 200 || !token) {
                    throw Error("Failed login")
                }

                // const responseGetMe = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL_LOCAL}/auth/me`, {
                const responseGetMe = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/auth/me`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const resultGetMe = await responseGetMe.json();

                const user = resultGetMe.data;

                if(!responseGetMe.ok || responseGetMe.status !== 200 || !user) {
                    throw Error("Internet server error");
                }

                (user as IUserAuth).accessToken = token;
                
                return user;
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                const authUser = user as unknown as IUserAuth;

                token.user = {
                    id: Number(authUser.id),
                    name: authUser.name,
                    email: authUser.email,
                    accessToken: authUser.accessToken,
                    role: authUser.role
                };
            }

            return token;
        },

        async session({ session, token }) {
            if (token.user) {
                session.user = token.user;
                session.accessToken = token.user.accessToken ?? "";
            }

            return session;
        },
    },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };