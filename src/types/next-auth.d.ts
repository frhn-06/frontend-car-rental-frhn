import type { IUserAuth } from "./user";
import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session extends DefaultSession {
    user: IUserAuth;
    accessToken: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    user?: IUserAuth;
  }
}