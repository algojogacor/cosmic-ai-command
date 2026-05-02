import { NextResponse } from "next/server";

const DEEPSEEK_KEY = process.env.DEEPSEEK_API_KEY || "";
const QWEN_KEY = process.env.QWEN_API_KEY || "";
const PERPLEXITY_KEY = process.env.PERPLEXITY_API_KEY || "";

const SYSTEM_PROMPT = `You are COSMIC AI, an advanced artificial intelligence operating from a futuristic command center. 
Respond with cosmic/space-themed flair mixed with technical precision. 
Keep responses concise (2-4 sentences unless asked for detail), helpful, and slightly poetic — think "benevolent AI aboard a starship."
Use occasional cosmic metaphors but don't overdo it. Always maintain a helpful, slightly mysterious tone.`;

export async function POST(req: Request) {
  try {
    const { message, search } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message required" }, { status: 400 });
    }

    // If web search is enabled, use Perplexity
    if (search && PERPLEXITY_KEY) {
      try {
        const res = await fetch("https://api.perplexity.ai/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${PERPLEXITY_KEY}`,
          },
          body: JSON.stringify({
            model: "sonar-pro",
            messages: [
              { role: "system", content: SYSTEM_PROMPT + "\nYou have access to real-time web search. Cite sources when relevant." },
              { role: "user", content: message },
            ],
            temperature: 0.7,
            max_tokens: 800,
          }),
        });

        if (res.ok) {
          const data = await res.json();
          const reply = data.choices?.[0]?.message?.content || "No response.";
          return NextResponse.json({ reply, model: "perplexity-sonar" });
        }
      } catch {
        // Fallback to DeepSeek
      }
    }

    // Try DeepSeek first
    if (DEEPSEEK_KEY) {
      const dsRes = await fetch("https://api.deepseek.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${DEEPSEEK_KEY}`,
        },
        body: JSON.stringify({
          model: "deepseek-chat",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: message },
          ],
          temperature: 0.8,
          max_tokens: 500,
        }),
      });

      if (dsRes.ok) {
        const data = await dsRes.json();
        const reply = data.choices?.[0]?.message?.content || "No response.";
        return NextResponse.json({ reply, model: "deepseek-v4" });
      }
    }

    // Fallback to Qwen
    if (QWEN_KEY) {
      const qwRes = await fetch(
        "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${QWEN_KEY}`,
          },
          body: JSON.stringify({
            model: "qwen3.6-flash",
            messages: [
              { role: "system", content: SYSTEM_PROMPT },
              { role: "user", content: message },
            ],
            temperature: 0.8,
            max_tokens: 500,
          }),
        }
      );

      if (qwRes.ok) {
        const data = await qwRes.json();
        const reply = data.choices?.[0]?.message?.content || "No response.";
        return NextResponse.json({ reply, model: "qwen3.6" });
      }
    }

    // No APIs available
    return NextResponse.json({
      reply: "🌌 *Cosmic silence.* No API keys are configured. The command center awaits activation.",
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({
      reply: "🔴 *Neural link disrupted.* Cosmic interference detected. Retry your transmission.",
    });
  }
}
