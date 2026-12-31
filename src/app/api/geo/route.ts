import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const cfCountry = request.headers.get("cf-ipcountry");
  const vercelCountry = request.headers.get("x-vercel-ip-country");
  const genericCountry = request.headers.get("x-country-code");
  const acceptLang = (request.headers.get("accept-language") || "").toLowerCase();

  const rawCountry = (cfCountry || vercelCountry || genericCountry || "").trim().toUpperCase();
  const isBangladeshHeader = rawCountry === "BD" || (!rawCountry && acceptLang.includes("bn"));

  return NextResponse.json({
    country: rawCountry || null,
    isBangladesh: isBangladeshHeader,
    suggestedLang: isBangladeshHeader ? "bn" : "en",
  });
}
