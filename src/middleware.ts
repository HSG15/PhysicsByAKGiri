import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    const path = request.nextUrl.pathname;

    // Protect /admin/dashboard routes
    if (path.startsWith("/admin/dashboard")) {
        const token = request.cookies.get("admin_token");

        if (!token) {
            return NextResponse.redirect(new URL("/admin/login", request.url));
        }
    }

    // Redirect /admin to /admin/login
    if (path === "/admin") {
        return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    // If logged in, redirect /admin/login to dashboard
    if (path === "/admin/login") {
        const token = request.cookies.get("admin_token");
        if (token) {
            return NextResponse.redirect(new URL("/admin/dashboard", request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/:path*"],
};
