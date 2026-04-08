import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username");

  if (!username) {
    return NextResponse.json({ error: "Username required" }, { status: 400 });
  }

  const supabase = getSupabase();

  // Verify instructor
  const { data: instructor } = await supabase
    .from("instructors")
    .select("*")
    .eq("roblox_username", username)
    .eq("active", true)
    .single();

  if (!instructor) {
    return NextResponse.json({ error: "Instructor not found" }, { status: 404 });
  }

  // Get pending session requests
  const { data: pendingSessions, count: pendingCount } = await supabase
    .from("session_requests")
    .select("*", { count: "exact" })
    .eq("status", "pending")
    .order("created_at", { ascending: false });

  // Get sessions assigned to this instructor
  const { data: mySessions } = await supabase
    .from("session_requests")
    .select("*")
    .eq("assigned_instructor", username)
    .order("created_at", { ascending: false });

  // Get recent enrollments count
  const { count: enrollmentCount } = await supabase
    .from("enrollments")
    .select("*", { count: "exact", head: true })
    .eq("status", "approved");

  // Get total licenses
  const { count: licenseCount } = await supabase
    .from("licenses")
    .select("*", { count: "exact", head: true });

  return NextResponse.json({
    instructor,
    pendingSessions: pendingSessions ?? [],
    pendingCount: pendingCount ?? 0,
    mySessions: mySessions ?? [],
    totalStudents: enrollmentCount ?? 0,
    totalLicenses: licenseCount ?? 0,
  });
}
