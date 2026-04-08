import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("query")?.trim();

  if (!query) {
    return NextResponse.json({ error: "Missing query parameter" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("licenses")
    .select("*")
    .or(`license_number.ilike.%${query}%,roblox_username.ilike.%${query}%`)
    .limit(1)
    .single();

  if (error || !data) {
    return NextResponse.json({ found: false });
  }

  return NextResponse.json({ found: true, license: data });
}
