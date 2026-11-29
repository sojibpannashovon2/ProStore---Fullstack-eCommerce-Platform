import { NextResponse } from "next/server"

import { BD_DIVISIONS, getDistricts } from "@/lib/locations/bd"

export async function GET(request: Request) {
  const division = new URL(request.url).searchParams.get("division")
  if (division) {
    return NextResponse.json({ division, districts: getDistricts(division) })
  }
  return NextResponse.json({ divisions: BD_DIVISIONS })
}