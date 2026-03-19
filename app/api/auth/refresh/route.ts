import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken, signToken, signRefreshToken, AuthPayload } from "@/lib/jwt";

export async function POST() {
    try {
        const cookieStore = await cookies();
        const refreshToken = cookieStore.get("refreshToken")?.value;

        if (!refreshToken) {
            return NextResponse.json(
                { message: "Refresh token missing" },
                { status: 401 }
            );
        }

        let payload: AuthPayload;
        try {
            payload = await verifyToken(refreshToken);
        } catch (error) {
            return NextResponse.json(
                { message: "Invalid refresh token" },
                { status: 401 }
            );
        }

        // Generate new access token
        const newAccessToken = await signToken({
            id: payload.id,
            role: payload.role,
        });

        // Optional: Generate new refresh token (token rotation)
        const newRefreshToken = await signRefreshToken({
            id: payload.id,
            role: payload.role,
        });

        cookieStore.set("token", newAccessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
        });

        cookieStore.set("refreshToken", newRefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 7 * 24 * 60 * 60, // 7 days
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("REFRESH TOKEN ERROR:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
