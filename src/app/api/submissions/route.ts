import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/db";
import { submissions } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    const db = getDb();
    await db.insert(submissions).values({ email, password });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Failed to save submission:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
