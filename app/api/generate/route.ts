import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const SYSTEM_PROMPT = `You are an expert financial analyst specializing in ratio analysis. Based on the industry, company size, revenue range, equity ratio, and operating margin provided, generate a comprehensive financial ratio analysis report including:
1. Liquidity ratios (current ratio, quick ratio, cash ratio with interpretation)
2. Profitability ratios (gross margin, operating margin, net margin, ROE, ROA, ROIC)
3. Leverage ratios (debt-to-equity, debt-to-assets, interest coverage)
4. Efficiency ratios (asset turnover, inventory turnover, receivables turnover, DSO)
5. Industry benchmark comparison (how this company compares to industry averages)
6. Red flag analysis and areas of concern

Format output as structured markdown with tables.`;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "OPENAI_API_KEY is not configured" }, { status: 500 });
    }
    const openai = new OpenAI({ apiKey, baseURL: "https://api.deepseek.com/v1" });
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      max_tokens: 2000,
      temperature: 0.75,
    });
    const output = completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ output });
  } catch (error: unknown) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}
