import { NextRequest, NextResponse } from "next/server";

function wait(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as { phone?: string };
  const phone = body.phone?.trim() || "Unknown number";

  await wait(1500);

  return NextResponse.json({
    ok: true,
    phone,
    thread: [
      {
        from: "tradie",
        text: "Hey, missed your call because I'm on a job! What can I help you fix? I can book you in right now.",
      },
    ],
  });
}