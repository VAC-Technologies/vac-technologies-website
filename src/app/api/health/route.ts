import { NextResponse } from "next/server";
import { checkStorageHealth, DatabaseConfigError } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const status = await checkStorageHealth();
    return NextResponse.json(
      {
        ok: true,
        service: "vac-technologies-api",
        storage: status.storage,
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch (error) {
    const isConfigErr = error instanceof DatabaseConfigError;
    return NextResponse.json(
      {
        ok: false,
        service: "vac-technologies-api",
        error: isConfigErr
          ? error.message
          : "Database connectivity check failed.",
      },
      { status: 503 }
    );
  }
}
