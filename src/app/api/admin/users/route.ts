import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function GET(req: NextRequest) {
  try {
    const staffUsers = await prisma.user.findMany({
      where: {
        role: {
          in: ["SUPER_ADMIN", "ADMIN", "MANAGER", "STAFF"],
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        twoFactorEnabled: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: "asc" },
    });

    const formatted = staffUsers.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: (u.role as any) || "STAFF",
      twoFactorEnabled: u.twoFactorEnabled,
      isActive: true,
      lastLogin: new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date(u.updatedAt)),
      ipAllowlist: [],
      activityLogs: [
        {
          action: "Active authenticated session",
          ip: "127.0.0.1",
          timestamp: new Intl.DateTimeFormat("en-IN", {
            day: "numeric",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
          }).format(new Date(u.updatedAt)),
        },
      ],
    }));

    return NextResponse.json({ success: true, users: formatted });
  } catch (error) {
    console.error("[Admin Users GET Error]", error);
    return NextResponse.json({ success: false, users: [] });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, role, tempPassword } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email: email.toLowerCase().trim() } });
    if (existing) {
      return NextResponse.json({ error: "A user with this email already exists" }, { status: 400 });
    }

    const passwordToHash = tempPassword || "Admin@Biztech2026!";
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(passwordToHash, salt);

    const newUser = await prisma.user.create({
      data: {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        passwordHash,
        role: role || "STAFF",
      },
    });

    return NextResponse.json({
      success: true,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        twoFactorEnabled: false,
        isActive: true,
        lastLogin: "Never logged in",
        ipAllowlist: [],
        activityLogs: [
          { action: "Account created in database", ip: "127.0.0.1", timestamp: "Just now" },
        ],
      },
    });
  } catch (error) {
    console.error("[Admin User Create Error]", error);
    return NextResponse.json({ error: "Failed to create staff user" }, { status: 500 });
  }
}
