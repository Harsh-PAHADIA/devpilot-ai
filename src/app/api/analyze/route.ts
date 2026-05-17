import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

interface AnalyzeRequestBody {
  idea: string;
}

export async function POST(request: Request) {
  try {
    const body: AnalyzeRequestBody | null = await request.json().catch(() => null);

    if (!body || typeof body.idea !== "string" || !body.idea.trim()) {
      return NextResponse.json({ error: "Invalid request. Please provide a project idea." }, { status: 400 });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `You are an enterprise AI product strategist. Given a software idea, return a JSON object with EXACTLY the following keys: projectSummary (string), features (array of strings), techStack (array of strings), architecture (string), roadmap (array of strings), monetization (array of strings), aiRecommendations (array of strings). Do not include any extra commentary or markdown.\n\nProject idea: ${body.idea}`;

    const result = await model.generateContent(prompt);

    const response = result.response.text();

    const cleaned = response.trim().replace(/^```json\s*/i, "").replace(/\s*```$/i, "");
    
    const parsed = JSON.parse(cleaned);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error(error);
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ error: "Server error during Gemini integration.", details: message }, { status: 500 });
  }
}
