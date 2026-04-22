import { NextRequest, NextResponse } from "next/server";
import { loginProcedure } from "@/modules/auth/server/procedures";
import { removeSession } from "@/lib/auth";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ all: string[] }> }
) {
  const { all: path } = await params;

  try {
    // LOGIN
    if (path.includes("login")) {
      const body = await req.json();
      const result = await loginProcedure(body);
      return NextResponse.json(result);
    }

    // LOGOUT
    if (path.includes("logout")) {
      await removeSession();
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Not Found" }, { status: 404 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 401 }
    );
  }
}
