// import createMiddleware from "next-intl/middleware";
// import { routing } from "@/i18n/routing";

// export default createMiddleware(routing);

// export const config = {
//   matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
// };


import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { getToken } from "next-auth/jwt";

import { routing } from "@/i18n/routing";

const intlMiddleware = createMiddleware(routing);

type UserRole = "ADMIN" | "STAFF" | "CUSTOMER";

const getRoleHome = (role: UserRole, locale: string) => {
  switch (role) {
    case "ADMIN":
      return `/${locale}/admin/dashboard`;

    case "STAFF":
      return `/${locale}/staff/dashboard`;

    case "CUSTOMER":
      return `/${locale}/customer/dashboard`;
  
  }
};

export default async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // 1. Ambil locale dari URL
  const localeMatch = pathname.match(/^\/(id|en)(?=\/|$)/);
  const locale = localeMatch?.[1] ?? routing.defaultLocale;

  // 2. Hilangkan prefix locale untuk pemeriksaan route
  const pathnameWithoutLocale =
    pathname.replace(/^\/(id|en)(?=\/|$)/, "") || "/";

  // 3. Identifikasi route
  const isAuthRoute =
    pathnameWithoutLocale === "/login" ||
    pathnameWithoutLocale === "/register";

  const isAdminRoute =
    pathnameWithoutLocale === "/admin" ||
    pathnameWithoutLocale.startsWith("/admin/");

  const isStaffRoute =
    pathnameWithoutLocale === "/staff" ||
    pathnameWithoutLocale.startsWith("/staff/");

  const isCustomerRoute =
    pathnameWithoutLocale === "/customer" ||
    pathnameWithoutLocale.startsWith("/customer/");

  const isPaymentRoute =
    pathnameWithoutLocale === "/payment" ||
    pathnameWithoutLocale.startsWith("/payment/");

  const isProtectedRoute =
    isAdminRoute || isStaffRoute || isCustomerRoute || isPaymentRoute; 

  // 4. Ambil JWT NextAuth
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const user = token?.user as
    | { role?: UserRole }
    | undefined;

  const role = user?.role;

  // 5. Jika belum login
  if (isProtectedRoute && !token) {
    const loginUrl = new URL(`/${locale}/login`, request.url);

    loginUrl.searchParams.set(
      "callbackUrl",
      `${pathname}${search}`
    );

    return NextResponse.redirect(loginUrl);
  }

  // 6. Jika sudah login, jangan kembali ke login/register
  if (isAuthRoute && token && role) {
    return NextResponse.redirect(
      new URL(getRoleHome(role, locale), request.url)
    );
  }

  // 7. Pemeriksaan role
  if (isProtectedRoute && token) {
    const allowed =
      (isAdminRoute && role === "ADMIN") ||
      (isStaffRoute && role === "STAFF") ||
      (isCustomerRoute && role === "CUSTOMER") ||
      isPaymentRoute;

    if (!allowed) {
      const destination = role
        ? getRoleHome(role, locale)
        : `/${locale}`;

      return NextResponse.redirect(
        new URL(destination, request.url)
      );
    }
  }

  // 8. Jalankan next-intl
  return intlMiddleware(request);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
