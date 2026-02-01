import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(request: Request) {
    try {
        const { username, password } = await request.json();

        // HARDCODED CREDENTIALS FOR NOW (V1 REQUIREMENT)
        // Ideally, this should come from ENV variables or Database
        const ADMIN_USER = "srgc_physics";
        const ADMIN_PASS = "physics@2026";

        if (username === ADMIN_USER && password === ADMIN_PASS) {
            // Set HTTP-only cookie
            const cookieStore = await cookies();
            cookieStore.set("admin_token", "valid-session", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
                maxAge: 60 * 60 * 24, // 1 day
                path: "/",
            });

            return NextResponse.json({ success: true });
        }

        return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
    } catch (error) {
        return NextResponse.json({ message: "Server error" }, { status: 500 });
    }
}
