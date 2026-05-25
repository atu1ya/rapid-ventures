import { NextRequest, NextResponse } from "next/server";

const portalOpenings = [
  "A copper thread of luck wraps around your choices this season, revealing chances where others only see fog.",
  "Your name hums with a lunar cadence, hinting that old chapters are ending exactly on schedule.",
  "A deep magnetic current follows your intentions, and doors open when you speak with calm certainty.",
  "There is an uncommon symmetry around your path now, as if your next decision has already been rehearsed by the stars.",
];

const destinyVectors = [
  "The city around you acts as a tuning fork; new allies will arrive through ordinary conversations that feel strangely timed.",
  "Your age marks a threshold year where discipline becomes magic, and small routines begin compounding into visible abundance.",
  "An ancestral pattern is softening; relationships that once drained you now become selective and life-giving.",
  "A practical breakthrough sits near your work life, but it requires saying no to one shiny distraction.",
];

const fullDestinyExpansions = [
  "The hidden arc of your chart suggests that momentum grows after sunset hours, so protect the first hour of each evening for deep planning.",
  "Financial signals point toward steady gains through consistency rather than sudden leaps, especially when you collaborate with one grounded partner.",
  "Your emotional weather stabilizes when movement is ritualized; even short walks reset the field and sharpen intuition.",
  "A mentor figure appears through a digital channel, bringing language for a skill you already carry but have not fully named.",
];

function hashName(input: string) {
  return input
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as {
    fullName?: string;
    location?: string;
    age?: string;
    imageName?: string | null;
  };

  const fullName = body.fullName?.trim() || "Seeker";
  const location = body.location?.trim() || "your region";
  const age = body.age?.trim() || "unknown";

  const seed = hashName(fullName);
  const first = portalOpenings[seed % portalOpenings.length];
  const second = destinyVectors[(seed + 3) % destinyVectors.length];
  const third = fullDestinyExpansions[(seed + 7) % fullDestinyExpansions.length];
  const fourth = fullDestinyExpansions[(seed + 11) % fullDestinyExpansions.length];

  const teaser = [
    `${fullName}, your aura over ${location} is unusually bright tonight. ${first}`,
    `At age ${age}, the map narrows into clarity. ${second}`,
  ].join("\n\n");

  const fullReport = [
    teaser,
    `Extended channel: ${third}`,
    `Final omen: ${fourth} ${body.imageName ? `Your uploaded image (${body.imageName}) amplified this signal.` : "Your field remained clear even without an image."}`,
  ].join("\n\n");

  return NextResponse.json({
    teaser,
    fullReport,
    hasMore: true,
  });
}