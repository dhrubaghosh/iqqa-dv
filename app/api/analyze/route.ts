import { NextResponse } from "next/server";
import type { Analysis as FEAnalysis, CriteriaRow as FECriteria } from "@/lib/types";

// Map each backend title → front-end category + weightage
const weightMap: Record<string, { category: "Fatal" | "Non Fatal"; weightage: number }> = {
  "Appropriate greeting": { category: "Non Fatal", weightage: 2 },
  "Verified contact info": { category: "Fatal", weightage: 1 },
  "Understood & clarified issue": { category: "Non Fatal", weightage: 4 },
  "Proper grammar & terms": { category: "Non Fatal", weightage: 4 },
  "Clear & audible": { category: "Fatal", weightage: 1 },
  "Enthusiasm": { category: "Non Fatal", weightage: 3 },
  "Empathy": { category: "Non Fatal", weightage: 4 },
  "Ownership": { category: "Fatal", weightage: 1 },
  "Suitable duration": { category: "Non Fatal", weightage: 2 },
  "Customer confirmed resolution": { category: "Non Fatal", weightage: 2 },
  "Appropriate hold/dead air": { category: "Fatal", weightage: 1 },
  "Check/triage & probing": { category: "Non Fatal", weightage: 3 },
  "Followed procedure": { category: "Fatal", weightage: 1 },
  "Shared reference number": { category: "Non Fatal", weightage: 2 },
  "Offered additional help": { category: "Non Fatal", weightage: 2 },
};

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const file = form.get("conversation") as File | null;
    if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });

    // forward to FastAPI
    const pyForm = new FormData();
    pyForm.append("conversation", file, file.name);

    const res = await fetch(`${process.env.PY_API_URL}/analyze`, { method: "POST", body: pyForm });
    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json({ error: errText || "Python error" }, { status: res.status });
    }

    // Backend returns: { executiveName, callDuration, criteria: [{id,title,score,met,notes}] }
    const be = await res.json() as {
      executiveName: string;
      callDuration: string;
      criteria: Array<{ id: string; title: string; score?: number; met?: boolean; notes?: string }>;
    };

    // Map to your FE shape: { id, criteria, category, weightage }
    const rows: FECriteria[] = be.criteria.map((c, idx) => {
      const meta = weightMap[c.title] ?? { category: "Non Fatal" as const, weightage: Math.max(1, c.score ?? 1) };
      return {
        id: c.id || String(idx + 1),
        criteria: c.title,
        category: meta.category,
        weightage: meta.weightage, // max possible; you can also keep c.score separately if your table shows it
      };
    });

    const payload: FEAnalysis = {
      executiveName: be.executiveName,
      callDuration: be.callDuration,
      criteria: rows,
    };

    return NextResponse.json(payload);
  } catch (e: any) {
    return NextResponse.json({ error: e?.message ?? "Invalid request" }, { status: 400 });
  }
}
