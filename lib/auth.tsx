import jwt, { JwtPayload } from "jsonwebtoken";
import { NextRequest } from "next/server";

const JWT_SECRET = process.env.JWT_SECRET as string;

interface UserJwt extends JwtPayload {
  id: string;
  }

  export function getUserIdFromRequest(req: NextRequest): string | null {
    // read raw cookie header (works on Android)
     const cookieHeader = req.headers.get("cookie");
     if (!cookieHeader) return null;

          const match = cookieHeader.match(/token=([^;]+)/);
            if (!match) return null;

              const token = match[1];

            try {
              const decoded = jwt.verify(token, JWT_SECRET) as UserJwt;
              return decoded.id;
                          } catch {
                              return null;
                                }
                                }
