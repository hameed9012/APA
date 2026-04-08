import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  const { roblox_username, discord_username } = await request.json();

  if (!roblox_username || !discord_username) {
    return NextResponse.json({ error: "Both fields are required" }, { status: 400 });
  }

  const supabase = getSupabase();

  // Check enrollment status
  const { data: enrollment } = await supabase
    .from("enrollments")
    .select("*")
    .eq("roblox_username", roblox_username.trim())
    .eq("discord_username", discord_username.trim())
    .single();

  if (!enrollment) {
    return NextResponse.json({
      error: "No enrollment found. Please apply first at /enroll",
      redirect: "/enroll",
    }, { status: 404 });
  }

  if (enrollment.status === "pending") {
    return NextResponse.json({
      error: "Your application is still being reviewed. Please wait for approval.",
      status: "pending",
    }, { status: 403 });
  }

  if (enrollment.status === "rejected") {
    return NextResponse.json({
      error: "Your application was not approved. Contact staff on Discord for details.",
      status: "rejected",
    }, { status: 403 });
  }

  // Approved — return enrollment info
  return NextResponse.json({
    success: true,
    enrollment: {
      roblox_username: enrollment.roblox_username,
      discord_username: enrollment.discord_username,
      submitted_at: enrollment.submitted_at,
      status: enrollment.status,
    },
  });
}
