import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  
  const isProtected = pathname.startsWith("/api/books");

  if (!isProtected) {
    return NextResponse.next();
  }

  const authHeader = request.headers.get("authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json(
      { error: "Token não fornecido. Acesso negado." },
      { status: 401 }
    );
  }

  const token = authHeader.replace("Bearer ", "").trim();

  try {
    const secret = process.env.NEXT_PUBLIC_JWT_SECRET;

    if (!secret) {
      throw new Error("NEXT_PUBLIC_JWT_SECRET não configurado.");
    }

    const decoded = jwt.verify(token, secret);

    const headers = new Headers(request.headers);
    headers.set("user", JSON.stringify(decoded));

    return NextResponse.next({
      request: { headers },
    });

  } catch (error) {
    return NextResponse.json(
      { error: "Token inválido ou expirado." },
      { status: 401 }
    );
  }
}

export const config = {
  matcher: ["/api/books/:path*"],
  runtime: "nodejs", 
};
