import { signToken, verifyToken } from "@/lib/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  const isApiRoute = pathname.startsWith("/api");

  if (
    pathname === "/login" ||
    pathname === "/api/login" ||
    pathname.startsWith("/api/auth/refresh")
  ) {
    return NextResponse.next();
  }

  const token = req.cookies.get("token")?.value;
  const refreshToken = req.cookies.get("refreshToken")?.value;

  let payload;
  const response = NextResponse.next();

  const unauthorized = () => {
    if (isApiRoute) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.redirect(new URL("/login", req.url));
  };

  if (token) {
    try {
      payload = await verifyToken(token);
    } catch (error) {
      // Token might be expired, try refreshing
      if (refreshToken) {
        try {
          payload = await verifyToken(refreshToken);
          // If refresh token is valid, issue a new access token
          const newToken = await signToken({
            id: payload.id,
            role: payload.role,
          });
          response.cookies.set("token", newToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
          });
        } catch (refreshError) {
          return unauthorized();
        }
      } else {
        return unauthorized();
      }
    }
  } else if (refreshToken) {
    try {
      payload = await verifyToken(refreshToken);
      const newToken = await signToken({
        id: payload.id,
        role: payload.role,
      });
      response.cookies.set("token", newToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
      });
    } catch (error) {
      return unauthorized();
    }
  } else {
    return unauthorized();
  }

  const role = payload.role;

  if (
    role != "ADMIN" &&
    (pathname.startsWith("/admin") || pathname.startsWith("/api/admin"))
  ) {
    // Special case: Allow FACULTY to access student management APIs that are shared with ADMIN
    if (role === "FACULTY" && pathname.startsWith("/api/admin/student")) {
    } else {
      return unauthorized();
    }
  }
  if (
    role != "FACULTY" &&
    role != "ADMIN" &&
    (pathname.startsWith("/faculty") || pathname.startsWith("/api/faculty"))
  ) {
    return unauthorized();
  }
  if (
    role != "STUDENT" &&
    role != "ADMIN" &&
    role != "FACULTY" &&
    (pathname.startsWith("/student") || pathname.startsWith("/api/student"))
  ) {
    return unauthorized();
  }

  return response;
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/faculty/:path*",
    "/student/:path*",
    "/api/admin/:path*",
    "/api/faculty/:path*",
    "/api/student/:path*",
  ],
};
