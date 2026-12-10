import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const url = new URL("/admin/login", req.url);
  const response = NextResponse.redirect(url, { status: 302 });
  response.cookies.set("admin_token", "", {
    httpOnly: true,
    expires: new Date(0),
    path: "/",
  });
  return response;
}

export async function GET(req: NextRequest) {
  const url = new URL("/admin/login", req.url);
  const response = NextResponse.redirect(url, { status: 302 });
  response.cookies.set("admin_token", "", {
    httpOnly: true,
    expires: new Date(0),
    path: "/",
  });
  return response;
}
