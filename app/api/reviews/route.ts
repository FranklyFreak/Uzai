import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    console.log("[v0] Starting reviews API request")

    const { searchParams } = new URL(request.url)
    const masterId = searchParams.get("masterId")
    const limit = searchParams.get("limit") || "10"

    console.log("[v0] Request params:", { masterId, limit })

    const reviews: any[] = []

    console.log("[v0] Returning empty reviews array")

    return NextResponse.json({ reviews })
  } catch (error) {
    console.error("[v0] Error in reviews API:", error)

    return NextResponse.json(
      {
        error: "Failed to fetch reviews",
        details: error instanceof Error ? error.message : String(error),
        reviews: [],
      },
      { status: 200 },
    )
  }
}

export async function POST(request: NextRequest) {
  return NextResponse.json({ error: "Reviews creation not implemented yet" }, { status: 501 })
}
