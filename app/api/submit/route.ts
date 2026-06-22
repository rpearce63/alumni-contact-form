import { NextResponse } from "next/server";
import { appendSubmission } from "@/lib/google-sheets";
import { contactFormSchema } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }

  const parsed = contactFormSchema.safeParse(body);

  if (!parsed.success) {
    const firstError = parsed.error.errors[0]?.message ?? "Invalid form data";
    return NextResponse.json({ error: firstError }, { status: 400 });
  }

  try {
    await appendSubmission(parsed.data);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to save submission:", error);
    return NextResponse.json(
      { error: "Unable to save your submission. Please try again later." },
      { status: 500 }
    );
  }
}

// Only POST is allowed — no read/search endpoints exist.
export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
