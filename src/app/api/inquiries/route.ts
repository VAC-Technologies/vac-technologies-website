import { NextRequest, NextResponse } from "next/server";
import { COMPANY_INFO } from "@/data/site-content";
import { createInquiry, DatabaseConfigError, listInquiries } from "@/lib/db";
import { inquiryInputSchema } from "@/lib/inquiry-schema";

export const dynamic = "force-dynamic";

function isAuthorizedAdmin(request: NextRequest): boolean {
  const configuredKey = process.env.ADMIN_API_KEY?.trim();

  // Fail closed in production unless ADMIN_API_KEY is explicitly configured and matched
  if (!configuredKey) {
    return process.env.NODE_ENV !== "production" && !process.env.VERCEL;
  }

  const headerKey = request.headers.get("x-admin-key")?.trim();
  const authHeader = request.headers.get("authorization")?.trim();
  const bearerKey = authHeader?.toLowerCase().startsWith("bearer ")
    ? authHeader.slice(7).trim()
    : undefined;

  return headerKey === configuredKey || bearerKey === configuredKey;
}

async function sendOptionalEmailNotification(inquiry: {
  id: string;
  name: string;
  email: string;
  projectType: string;
  budgetTimeline: string;
  details: string;
}) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return;

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "VAC Technologies <onboarding@resend.dev>",
        to: [COMPANY_INFO.email],
        reply_to: inquiry.email,
        subject: `[VAC Inquiry] ${inquiry.projectType} — ${inquiry.name}`,
        text: [
          `Reference ID: ${inquiry.id}`,
          `Name: ${inquiry.name}`,
          `Email: ${inquiry.email}`,
          `Project Type: ${inquiry.projectType}`,
          `Budget / Timeline: ${inquiry.budgetTimeline}`,
          "",
          "Project Details:",
          inquiry.details,
        ].join("\n"),
      }),
    });
  } catch (err) {
    console.error("Optional Resend email notification failed:", err);
  }
}

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = inquiryInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted form fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  // Silently accept honeypot submissions from automated bots without storing
  if (parsed.data.companyWebsite && parsed.data.companyWebsite.trim().length > 0) {
    return NextResponse.json(
      {
        ok: true,
        message: "Inquiry received.",
      },
      { status: 201 }
    );
  }

  try {
    const sourcePage = request.headers.get("referer") || "/";
    const { inquiry, storage } = await createInquiry(parsed.data, sourcePage);
    await sendOptionalEmailNotification(inquiry);

    return NextResponse.json(
      {
        ok: true,
        storage,
        inquiry: {
          id: inquiry.id,
          name: inquiry.name,
          email: inquiry.email,
          projectType: inquiry.projectType,
          budgetTimeline: inquiry.budgetTimeline,
          createdAt: inquiry.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof DatabaseConfigError) {
      return NextResponse.json(
        {
          ok: false,
          error: error.message,
        },
        { status: 503 }
      );
    }

    console.error("Failed to save inquiry:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to save your inquiry right now. Please try again or email us directly.",
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  if (!isAuthorizedAdmin(request)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  const limitParam = Number(request.nextUrl.searchParams.get("limit") || "50");
  try {
    const { inquiries, storage } = await listInquiries(
      Number.isFinite(limitParam) ? limitParam : 50
    );
    return NextResponse.json(
      {
        ok: true,
        storage,
        count: inquiries.length,
        inquiries,
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof DatabaseConfigError) {
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: 503 }
      );
    }
    console.error("Failed to list inquiries:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load inquiries." },
      { status: 500 }
    );
  }
}
