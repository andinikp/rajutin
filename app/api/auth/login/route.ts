import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSessionToken, sessionCookie } from "@/lib/auth";

export async function POST(request: Request) { try { const { email, password } = await request.json(); if (!email || !password) return NextResponse.json({ error: "Email dan kata sandi wajib diisi." }, { status: 400 }); const user = await prisma.user.findUnique({ where: { email: String(email).toLowerCase() } }); if (!user || !(await bcrypt.compare(String(password), user.password))) return NextResponse.json({ error: "Email atau kata sandi tidak sesuai." }, { status: 401 }); const response = NextResponse.json({ success: true }); const cookie = sessionCookie(createSessionToken(user)); response.cookies.set(cookie.name, cookie.value, cookie.options); return response; } catch { return NextResponse.json({ error: "Terjadi kesalahan saat masuk." }, { status: 500 }); } }
