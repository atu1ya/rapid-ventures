import { NextRequest, NextResponse } from "next/server";

type Verdict = {
  winner: string;
  faultSplit: string;
  precedent: string;
  sentence: string;
};

const verdictTemplates: Verdict[] = [
  {
    winner: "Plaintiff",
    faultSplit: "70 / 30",
    precedent: "In The Matter of The Vanishing Group Chat Reply, silence was ruled legally suspicious.",
    sentence: "Loser must provide coffee for one week and admit they 'probably could have communicated better.'",
  },
  {
    winner: "Defendant",
    faultSplit: "55 / 45",
    precedent: "In Parking Lot v. Petty Energy, over-explaining was found to be an aggravating factor.",
    sentence: "Both parties must touch grass and return with one calm paragraph each.",
  },
  {
    winner: "Plaintiff",
    faultSplit: "65 / 35",
    precedent: "As established in The Case of the Passive-Aggressive Email Signoff, tone still counts.",
    sentence: "Defendant owes a sincere apology plus one snack basket with no raisins.",
  },
  {
    winner: "Defendant",
    faultSplit: "60 / 40",
    precedent: "In Kitchen Sink v. Unrealistic Expectations, enthusiasm alone was not admissible evidence.",
    sentence: "Plaintiff is ordered to stop narrating every inconvenience as a legal thriller.",
  },
];

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as {
    yourArgument?: string;
    theirArgument?: string;
  };

  const yourLength = body.yourArgument?.trim().length ?? 0;
  const theirLength = body.theirArgument?.trim().length ?? 0;
  const randomSalt = Math.floor(Math.random() * verdictTemplates.length);
  const index = (yourLength + theirLength + randomSalt) % verdictTemplates.length;

  const selected = { ...verdictTemplates[index] };
  if (yourLength > theirLength + 120) {
    selected.winner = "Plaintiff";
  } else if (theirLength > yourLength + 120) {
    selected.winner = "Defendant";
  }

  return NextResponse.json(selected);
}