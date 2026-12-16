import { NextResponse } from "next/server";
import { clearSessionCookie, deleteUserPermanently, getSessionUser } from "@/lib/auth";

export async function DELETE() {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    if (!user.isDemo) {
      deleteUserPermanently(user.id);
    }
    await clearSessionCookie();
    return NextResponse.json({
      ok: true,
      message: "Account permanently deleted and session cleared.",
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
