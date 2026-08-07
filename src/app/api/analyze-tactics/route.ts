import { NextResponse } from "next/server";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `You are a La Masia positional play analyst. Review this 11v11 normalized pitch layout (0,0 = top-left, 1,1 = bottom-right). Focus only on: defensive depth, midfield compactness, width balance, obvious vacant half-spaces/channel gaps, pressing shape feasibility. Output concise structured JSON only (no markdown): { "strengths": string[], "weaknesses": string[], "recommendations": string[] }. Keep each item 1 short sentence; include 1–2 specific suggested meter shifts when possible (e.g., shift LCM ~5m deeper).`;

interface RawPlayerPayload {
  number: number;
  name: string;
  x: number;
  y: number;
}

interface RawZonePayload {
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey || apiKey.trim() === "") {
      return NextResponse.json(
        { error: "GROQ_API_KEY not configured on server", useFallback: true },
        { status: 400 }
      );
    }

    const body = await req.json();

    // Basic payload validation
    if (!body || !Array.isArray(body.players)) {
      return NextResponse.json(
        { error: "Invalid payload: 'players' array required", useFallback: true },
        { status: 400 }
      );
    }

    const compactPayload = {
      formationId: String(body.formationId || "Custom"),
      players: (body.players as RawPlayerPayload[]).map((p) => ({
        number: p.number,
        role: p.name,
        x: Number(p.x.toFixed(3)),
        y: Number(p.y.toFixed(3)),
      })),
      zones: Array.isArray(body.zones)
        ? (body.zones as RawZonePayload[]).map((z) => ({
            label: z.label,
            x: Number(z.x.toFixed(3)),
            y: Number(z.y.toFixed(3)),
            w: Number(z.width.toFixed(3)),
            h: Number(z.height.toFixed(3)),
          }))
        : [],
    };

    const userPrompt = `Analyze this tactical layout JSON:\n${JSON.stringify(
      compactPayload,
      null,
      2
    )}`;

    // 12-second timeout using AbortController
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.2,
        response_format: { type: "json_object" },
      }),
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errText = await response.text();
      console.error("Groq API returned error status:", response.status, errText);
      return NextResponse.json(
        { error: `Groq API HTTP error ${response.status}`, useFallback: true },
        { status: 502 }
      );
    }

    const data = await response.json();
    const rawContent = data.choices?.[0]?.message?.content;

    if (!rawContent) {
      return NextResponse.json(
        { error: "Empty AI response", useFallback: true },
        { status: 502 }
      );
    }

    // Strip markdown code fences if present (e.g. ```json ... ```)
    let cleanContent = rawContent.trim();
    if (cleanContent.startsWith("```")) {
      cleanContent = cleanContent.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    }

    // Parse AI JSON response safely
    let parsedReport: Record<string, unknown>;
    try {
      parsedReport = JSON.parse(cleanContent);
    } catch (parseErr: unknown) {
      console.error("Failed to parse JSON content from Groq:", cleanContent, parseErr);
      return NextResponse.json(
        { error: "Failed to parse structured JSON from AI output", useFallback: true },
        { status: 502 }
      );
    }

    return NextResponse.json({
      strengths: Array.isArray(parsedReport.strengths) ? parsedReport.strengths : [],
      weaknesses: Array.isArray(parsedReport.weaknesses) ? parsedReport.weaknesses : [],
      recommendations: Array.isArray(parsedReport.recommendations)
        ? parsedReport.recommendations
        : [],
      isRuleBased: false,
    });
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : "Internal server error";
    const errName = error instanceof Error ? error.name : "";
    console.error("Analyze tactics API error:", errMessage);
    return NextResponse.json(
      {
        error: errName === "AbortError" ? "API request timed out (12s)" : errMessage,
        useFallback: true,
      },
      { status: 500 }
    );
  }
}
