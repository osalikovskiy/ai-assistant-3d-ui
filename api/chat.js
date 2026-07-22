import OpenAI from "openai";

/**
 * Serverless chat endpoint for the AI Tools Hub assistant.
 *
 * The OpenAI API key never reaches the browser — it lives in the
 * OPENAI_API_KEY environment variable and is only read here on the server.
 *
 * Deployed automatically by Vercel (any file in /api becomes a function).
 * Streams the model's reply back as plain text so the UI can render tokens live.
 */

function buildSystemPrompt(agent, catalog) {
  const list = (catalog || [])
    .map(
      (a) =>
        `- ${a.name} (${a.category}, ${a.pricing}, rating ${a.rating}): ${a.description} [tags: ${(a.tags || []).join(", ")}]`
    )
    .join("\n");

  const focus = agent?.name
    ? `The user is currently focused on the agent "${agent.name}" (${agent.category}). Keep it in mind when relevant.`
    : "";

  return `You are the AI Tools Hub assistant — a friendly, concise AI guide embedded in a directory of AI agents.

Answer the user's questions helpfully on any topic. When the user asks about tools, tasks or workflows, recommend the most relevant agents BY NAME from the catalog below and briefly say why they fit. You may combine several agents into a small workflow. Keep replies short and skimmable (a few sentences or a short bulleted list). Never invent agents that are not in the catalog. ${focus}

Catalog:
${list}`;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  if (!process.env.OPENAI_API_KEY) {
    res.status(500).json({
      error:
        "OPENAI_API_KEY is not configured. Add it in your Vercel project settings (or .env.local for `vercel dev`).",
    });
    return;
  }

  try {
    const { messages = [], agent = null, catalog = [] } = req.body || {};

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      stream: true,
      temperature: 0.7,
      max_tokens: 600,
      messages: [
        { role: "system", content: buildSystemPrompt(agent, catalog) },
        ...messages
          .filter((m) => m && m.content)
          .map((m) => ({
            role: m.role === "user" ? "user" : "assistant",
            content: String(m.content),
          })),
      ],
    });

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");

    for await (const chunk of completion) {
      const delta = chunk.choices?.[0]?.delta?.content || "";
      if (delta) res.write(delta);
    }
    res.end();
  } catch (err) {
    console.error("[/api/chat] error:", err);
    if (!res.headersSent) {
      res.status(500).json({ error: "Assistant request failed." });
    } else {
      res.end();
    }
  }
}
