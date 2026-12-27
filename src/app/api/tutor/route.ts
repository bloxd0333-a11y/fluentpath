import Anthropic from "@anthropic-ai/sdk";

// AI tutor endpoint. Streams plain text back to the browser.
// Requires ANTHROPIC_API_KEY on the server; without it the endpoint answers 503
// and the tutor page shows how to enable it instead of pretending to work.

export const runtime = "nodejs";

const MODES = {
  chat: "학습자의 질문에 답합니다.",
  analyze:
    "학습자가 입력한 영어 문장을 분석합니다. 다음 순서의 Markdown으로 답하세요: ## 문장 구조 (주어·동사·목적어·보어·수식어를 표로), ## 절과 시제 (각 절의 종류와 시제, 그 시제를 쓴 이유), ## 핵심 문법 (2~4개, 한국어 설명), ## 자연스러움 (문법 오류나 어색한 부분이 있으면 고친 문장과 이유, 없으면 '자연스러운 문장입니다').",
  writing:
    "학습자가 쓴 영어 글을 첨삭합니다. 다음 순서의 Markdown으로 답하세요: ## 점수 (100점 만점, 문법·어휘·구성·자연스러움 각 25점과 한 줄 근거), ## 수정한 글 (전체), ## 고친 부분 (원문 → 수정 → 한국어 이유, 표로), ## 더 좋은 어휘 제안 (2~4개), ## 다음에 연습할 점 (1~2개). 점수는 CEFR 수준을 고려해 공정하게 매깁니다.",
} as const;

type Mode = keyof typeof MODES;

function systemPrompt(mode: Mode, level: string, weaknesses: string[]): string {
  return [
    "당신은 FluentPath의 영어 튜터입니다. 학습자는 한국어 화자이며, 설명은 자연스러운 한국어로, 예문은 영어(필요하면 한국어 번역)로 제시합니다.",
    `학습자의 현재 수준은 CEFR ${level}입니다. 이 수준에 맞는 어휘와 설명 깊이를 사용하세요.`,
    weaknesses.length ? `최근 자주 틀린 영역: ${weaknesses.join(", ")}. 관련이 있을 때만 자연스럽게 연결하세요.` : "",
    "정확성이 가장 중요합니다. 문법 규칙을 지어내지 말고, 원어민 사이에서도 의견이 갈리거나 지역(미국/영국)에 따라 다른 경우는 그렇다고 분명히 밝히세요. 확실하지 않으면 확실하지 않다고 말하세요.",
    "설명은 간결하게 시작하고, 핵심 규칙 → 예문 2~3개 → 흔한 실수 순서로 구성하세요. 학습자가 연습 문제를 원하면 문제를 내고 정답과 해설은 학습자가 답한 뒤에 알려 주세요.",
    "영어 학습과 무관한 요청은 정중하게 영어 학습 주제로 돌려 주세요.",
    `이번 요청의 작업: ${MODES[mode]}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ error: "not_configured" }, { status: 503 });
  }
  let body: { mode?: string; level?: string; weaknesses?: string[]; messages?: { role: string; content: string }[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  const mode: Mode = body.mode && body.mode in MODES ? (body.mode as Mode) : "chat";
  const level = typeof body.level === "string" && /^(A0|A1|A2|B1|B2|C1|C2)$/.test(body.level) ? body.level : "A1";
  const weaknesses = Array.isArray(body.weaknesses) ? body.weaknesses.slice(0, 5).map(String) : [];
  const messages: Anthropic.Beta.BetaMessageParam[] = (body.messages ?? [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-20)
    .map((m) => ({ role: m.role as "user" | "assistant", content: m.content.slice(0, 8000) }));
  if (messages.length === 0 || messages[0].role !== "user") {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }

  const client = new Anthropic();
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        const s = client.beta.messages.stream({
          model: process.env.ANTHROPIC_MODEL || "claude-opus-5-5",
          max_tokens: 8000,
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          output_config: { effort: "low" },
          system: systemPrompt(mode, level, weaknesses),
          messages,
        });
        for await (const event of s) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await s.finalMessage();
        if (final.stop_reason === "refusal") {
          controller.enqueue(encoder.encode("\n\n(이 요청에는 답할 수 없습니다. 영어 학습과 관련된 질문으로 다시 시도해 주세요.)"));
        } else if (final.stop_reason === "max_tokens") {
          controller.enqueue(encoder.encode("\n\n(답변이 길어 여기서 잘렸습니다. '계속'이라고 입력하면 이어서 설명합니다.)"));
        }
      } catch (err) {
        const msg =
          err instanceof Anthropic.RateLimitError
            ? "요청이 많아 잠시 후 다시 시도해 주세요."
            : err instanceof Anthropic.AuthenticationError
              ? "AI 튜터의 API 키가 올바르지 않습니다. 관리자에게 문의하세요."
              : err instanceof Anthropic.APIError
                ? `AI 튜터 오류 (${err.status ?? "network"}). 잠시 후 다시 시도해 주세요.`
                : "AI 튜터에 연결하지 못했습니다.";
        controller.enqueue(encoder.encode(`\n\n⚠️ ${msg}`));
      } finally {
        controller.close();
      }
    },
  });
  return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}

export async function GET() {
  return Response.json({ configured: Boolean(process.env.ANTHROPIC_API_KEY) });
}
