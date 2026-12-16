import { NextResponse } from "next/server";
import { findUserByEmail, setSessionCookie, verifyPassword } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { email, password, demo } = await req.json();
    if (demo) {
      const demoSession = {
        id: "demo-user-001",
        fullName: "Alex Mercer",
        email: "demo@closeriq.app",
        company: "CloserIQ Revenue Labs",
        role: "Enterprise Account Executive",
        isDemo: true,
      };
      await setSessionCookie(demoSession);
      return NextResponse.json({ ok: true, user: demoSession });
    }
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }
    const user = findUserByEmail(email);
    if (!user || !verifyPassword(password, user.salt, user.passwordHash)) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }
    const session = {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      company: user.company,
      role: user.role,
      isDemo: user.isDemo,
    };
    await setSessionCookie(session);
    return NextResponse.json({ ok: true, user: session });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Login failed" },
      { status: 500 }
    );
  }
}
