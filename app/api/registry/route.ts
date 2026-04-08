import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() || "";

  const supabase = getSupabase();

  let req = supabase
    .from("licenses")
    .select("*", { count: "exact" })
    .order("issue_date", { ascending: false });

  if (query) {
    req = req.or(
      `license_number.ilike.%${query}%,roblox_username.ilike.%${query}%`
    );
  }

  const { data, count, error } = await req;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ licenses: data ?? [], count: count ?? 0 });
}
