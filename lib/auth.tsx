import jwt, { JwtPayload } from "jsonwebtoken";
import { NextRequest } from "next/server";

const JWT_SECRET = process.env.JWT_SECRET as string;

interface UserJwt extends JwtPayload {
  id: string;
  }

export function getUserIdFromRequest(req: NextRequest): string | null {
    const token = req.cookies.get("cookie")?.value;
      if (!token) return null;

        try {
            const decoded = jwt.verify(token, JWT_SECRET) as UserJwt;
                return decoded.id;
                  } catch {
                      return null;
                        }
                        }