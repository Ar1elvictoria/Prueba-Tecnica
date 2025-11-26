import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("accessToken")?.value;

  // Rutas protegidas
  const protectedPaths = ["/dashboard", "/users", "/posts", "/books"];

  // Verifica si la ruta actual es protegida
  const isProtected = protectedPaths.some((path) =>
    request.nextUrl.pathname.startsWith(path)
  );

  // Redirecta si no hay Token
  if (isProtected && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Si tiene token e intenta ir a login redirecciona a dashboard
  if (request.nextUrl.pathname === "/login" && token) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
