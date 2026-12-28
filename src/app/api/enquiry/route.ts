import { NextResponse } from "next/server";
import { submitToAppsScript } from "@/lib/appsScript";

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as Record<string, unknown>;
    if (typeof data.website === "string" && data.website.trim() !== "") {
      return NextResponse.json({ result: "success" });
    }

    const payload: Record<string, string> = {};
    for (const [key, value] of Object.entries(data)) {
      if (key === "website" || typeof value !== "string") continue;
      payload[key] = value.slice(0, 2000);
    }

    await submitToAppsScript(payload);
    return NextResponse.json({ result: "success" });
  } catch {
    return NextResponse.json(
      { result: "error", message: "Submission failed" },
      { status: 500 },
    );
  }
}
