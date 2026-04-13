import * as jwt from "jsonwebtoken";
import * as dotenv from "dotenv";
dotenv.config();

export interface JwtPayload extends jwt.JwtPayload {
  sub: string;
  email: string;
}

const JWT_SECRET = process.env.JWT_SECRET || "evently-fallback-secret";

export function signToken(payload: Omit<JwtPayload, "iat" | "exp">): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });
}

export function verifyToken(token: string): JwtPayload | string {
  return jwt.verify(token, JWT_SECRET) as JwtPayload;
}
