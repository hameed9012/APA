import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

function isAuthed(request: NextRequest): boolean {
  const token = request.cookies.get("ada-admin-token")?.value;
  const adminPassword = process.env.ADMIN_PASSWORD || "ada-admin-2026";
  return token === adminPassword;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const countOnly = searchParams.get("count_only");

  // Count endpoint is public (for navbar badge)
  if (countOnly === "true") {
    const supabase = getSupabase();
    const { count } = await supabase
      .from("enrollments")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending");
    return NextResponse.json({ count: count ?? 0 });
  }

  // Full data requires auth
  if (!isAuthed(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const status = searchParams.get("status") || "pending";
  const supabase = getSupabase();

  const { data, error, count } = await supabase
    .from("enrollments")
    .select("*", { count: "exact" })
    .eq("status", status)
    .order("submitted_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ enrollments: data ?? [], count: count ?? 0 });
}

export async function PATCH(request: NextRequest) {
  if (!isAuthed(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, status, notes } = await request.json();

  if (!id || !status || !["approved", "rejected"].includes(status)) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const supabase = getSupabase();
  const { error } = await supabase
    .from("enrollments")
    .update({ status, notes: notes || null })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
