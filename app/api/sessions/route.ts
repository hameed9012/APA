import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username");

  if (!username) {
    return NextResponse.json({ error: "Username required" }, { status: 400 });
  }

  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("session_requests")
    .select("*")
    .eq("student_username", username)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ sessions: data ?? [] });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { student_username, module, preferred_date, preferred_time, notes } = body;

  if (!student_username || !module) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const supabase = getSupabase();

  // Verify student is approved
  const { data: enrollment } = await supabase
    .from("enrollments")
    .select("status")
    .eq("roblox_username", student_username)
    .eq("status", "approved")
    .single();

  if (!enrollment) {
    return NextResponse.json({ error: "No approved enrollment found" }, { status: 403 });
  }

  const { error } = await supabase.from("session_requests").insert({
    student_username: student_username.trim(),
    module,
    preferred_date: preferred_date || null,
    preferred_time: preferred_time || null,
    notes: notes?.trim() || null,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
