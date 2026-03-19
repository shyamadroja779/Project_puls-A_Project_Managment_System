import { NextResponse } from "next/server";
import { cookies } from "next/headers";


export async function POST() {
    try {
        const cookieStore = await cookies();
        cookieStore.delete("token");
        cookieStore.delete("refreshToken");
        console.log("tokens deleted");
        const response = NextResponse.json(
            { success: true, message: "Logged out successfully" },
            { status: 200 }
        );
        return response;
    } catch (error) {
        console.error("Logout error:", error);
        return NextResponse.json(
            { success: false, message: "Internal Server Error" },
            { status: 500 }
        );
    }
}
