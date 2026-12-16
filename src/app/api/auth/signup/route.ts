import { NextResponse } from "next/server";
import { createUser, setSessionCookie } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { fullName, email, password, company, role } = await req.json();
    if (!fullName || !email || !password) {
      return NextResponse.json(
        { error: "Full name, email, and password are required." },
        { status: 400 }
      );
    }
    if (String(password).length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }
    const user = createUser({
      fullName,
      email,
      password,
      company: company || "Revenue Workspace",
      role: role || "Account Executive",
    });
    const session = {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      company: user.company,
      role: user.role,
    };
    await setSessionCookie(session);
    return NextResponse.json({ ok: true, user: session });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Signup failed" },
      { status: 400 }
    );
  }
}
