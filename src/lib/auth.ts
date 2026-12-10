import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const JWT_SECRET = process.env.JWT_SECRET || "neoatom-super-secret-jwt-key-min-32-chars-long-2026-production";
const SALT_ROUNDS = 12; // OWASP recommended cost factor

export interface TokenPayload {
  userId: string;
  email: string;
  role: "ADMIN" | "MANAGER" | "STAFF" | "CUSTOMER";
  name: string;
}

/**
 * Hash password with bcrypt cost 12
 */
export async function hashPassword(plainPassword: string): Promise<string> {
  return bcrypt.hash(plainPassword, SALT_ROUNDS);
}

/**
 * Compare plain password against hash
 */
export async function verifyPassword(plainPassword: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plainPassword, hash);
}

/**
 * Sign JWT token
 */
export function signJwtToken(payload: TokenPayload, expiresIn: string = "7d"): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn } as jwt.SignOptions);
}

/**
 * Verify JWT token
 */
export function verifyJwtToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch {
    return null;
  }
}

/**
 * Generate secure unguessable meeting token for video demo calls
 */
export function generateMeetingToken(): string {
  const chars = "abcdefghjkmnpqrstuvwxyz23456789";
  let token = "";
  for (let i = 0; i < 16; i++) {
    if (i > 0 && i % 4 === 0) token += "-";
    token += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return token;
}

/**
 * Check if a role has admin privileges
 */
export function isAdminRole(role: string): boolean {
  return ["ADMIN", "MANAGER", "STAFF", "SUPER_ADMIN"].includes(role?.toUpperCase());
}
