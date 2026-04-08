import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";

interface EnrollmentBody {
  roblox_username: string;
  discord_username: string;
  read_rules: boolean;
  reason: string;
  sessions_per_week: string;
  preferred_times: string;
  heard_about?: string;
}

export async function POST(request: NextRequest) {
  let body: EnrollmentBody;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { roblox_username, discord_username, read_rules, reason, sessions_per_week, preferred_times } = body;

  if (!roblox_username || !discord_username || !reason || !sessions_per_week || !preferred_times) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (!read_rules) {
    return NextResponse.json({ error: "You must read the ADA rules before enrolling" }, { status: 400 });
  }

  const supabase = createServerClient();
  const { error: dbError } = await supabase.from("enrollments").insert({
    roblox_username: roblox_username.trim(),
    discord_username: discord_username.trim(),
    read_rules,
    reason: reason.trim(),
    sessions_per_week,
    preferred_times,
    heard_about: body.heard_about?.trim() || null,
  });

  if (dbError) {
    console.error("Supabase insert error:", dbError);
    return NextResponse.json({ error: "Failed to save enrollment" }, { status: 500 });
  }

  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          embeds: [
            {
              title: "New ADA Enrollment Application — Apex Driving Authority",
              color: 0xc9a84c,
              fields: [
                { name: "Roblox Username", value: roblox_username, inline: true },
                { name: "Discord Username", value: discord_username, inline: true },
                { name: "Sessions/Week", value: sessions_per_week, inline: true },
                { name: "Preferred Times", value: preferred_times, inline: true },
                { name: "Reason", value: reason },
                ...(body.heard_about
                  ? [{ name: "Heard About ADA", value: body.heard_about }]
                  : []),
              ],
              timestamp: new Date().toISOString(),
            },
          ],
        }),
      });
    } catch (webhookError) {
      console.error("Discord webhook error:", webhookError);
    }
  }

  return NextResponse.json({ success: true });
}
