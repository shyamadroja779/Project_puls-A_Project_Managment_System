import { SignJWT, jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET as string);

export interface AuthPayload {
    id: number;
    role: "ADMIN" | "FACULTY" | "STUDENT";
    [key: string]: any; // JWTPayload from jose can have other claims
}

const ACCESS_TOKEN_EXPIRATION = "15m";
const REFRESH_TOKEN_EXPIRATION = "7d";

export async function signToken(payload: AuthPayload) {
    return await new SignJWT(payload as any)
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime(ACCESS_TOKEN_EXPIRATION)
        .sign(JWT_SECRET);
}

export async function signRefreshToken(payload: AuthPayload) {
    return await new SignJWT(payload as any)
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime(REFRESH_TOKEN_EXPIRATION)
        .sign(JWT_SECRET);
}

export async function verifyToken(token: string): Promise<AuthPayload> {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as AuthPayload;
}
