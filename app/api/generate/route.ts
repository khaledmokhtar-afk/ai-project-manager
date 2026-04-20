import { NextResponse } from "next/server";
import { generatePlan } from "@/lib/claude";
import type { ProjectInput } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: Request) {
  let body: ProjectInput;
  try {
    body = (await req.json()) as ProjectInput;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body.type || typeof body.type !== "string") {
    return NextResponse.json({ error: "Missing project type" }, { status: 400 });
  }
  if (!body.description || body.description.trim().length < 20) {
    return NextResponse.json(
      { error: "Description must be at least 20 characters" },
      { status: 400 },
    );
  }
  if (!["low", "medium", "high"].includes(body.complexity)) {
    return NextResponse.json({ error: "Invalid complexity" }, { status: 400 });
  }

  try {
    const plan = await generatePlan(body);
    return NextResponse.json({ plan });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
