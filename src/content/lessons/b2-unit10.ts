import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b2-u10";

export const b2Unit10: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Journalism", titleKo: "저널리즘 어휘",
    objective: "뉴스와 언론에 대해 말할 때 쓰는 단어(headline, coverage, bias, breaking news, tabloid, correspondent)를 익힙니다.",
    vocabIds: ["headline", "coverage", "bias", "breaking-news", "tabloid", "correspondent"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:headline"], prompt: "The scandal ___ all over the world.",
        options: [
          { text: "made headlines", why: "정답. 크게 보도되다." },
          { text: "made a coverage", why: "coverage는 불가산이며 make와 쓰지 않습니다." },
          { text: "did headlines", why: "make headlines가 맞습니다." },
        ],
        answer: 0,
        feedback: fb("make headlines = 크게 보도되다.", "The scandal made headlines all over the world.", "hit the headlines도 가능.", "The story hit the headlines.", "그 이야기가 헤드라인을 장식했다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:coverage"], sentence: "The final will have live ___ on Channel 2.",
        answers: ["coverage"], traps: { cover: "명사 coverage가 필요합니다.", covering: "live coverage = 생중계." },
        feedback: fb("live coverage = 생중계.", "The final will have live coverage on Channel 2.", "불가산.", "Media coverage was huge.", "언론 보도가 엄청났다."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:bias"], sentence: "Many viewers complained that the report was ___ against young people.",
        answers: ["biased", "unfair"], traps: { bias: "be동사 뒤에는 형용사 biased.", biasing: "형용사 biased가 필요합니다." },
        feedback: fb("biased against = ~에 불리하게 편향된.", "The report was biased against young people.", "명사 bias / 형용사 biased.", "It's a very biased article.", "아주 편향된 기사다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:breaking-news"], sentence: "I've just heard a breaking news about the election.",
        answers: ["I've just heard some breaking news about the election", "I have just heard some breaking news about the election", "I've just heard breaking news about the election", "I've just heard a piece of breaking news about the election"],
        feedback: fb("news = 불가산 (a news ✗).", "I've just heard some breaking news about the election.", "a piece of news.", "Have you heard the news?", "그 소식 들었어?"),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:tabloid"], prompt: "Which headline sounds most like a TABLOID?",
        options: [
          { text: "Central bank holds interest rates at 3%", why: "정론지 스타일입니다." },
          { text: "STAR'S SECRET LOVE SHOCK!", why: "정답. 자극적인 연예 가십." },
          { text: "Report examines rural school funding", why: "정론지 스타일입니다." },
        ],
        answer: 1,
        feedback: fb("tabloid = 자극적인 대중지.", "STAR'S SECRET LOVE SHOCK!", "broadsheet = 정론지.", "The tabloids loved the story.", "타블로이드 신문들이 그 이야기를 좋아했다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:correspondent"], ko: "우리 아시아 특파원이 도쿄에서 전해 드립니다.",
        words: ["Our", "Asia", "correspondent", "reports", "from", "Tokyo"], answers: ["Our Asia correspondent reports from Tokyo"],
        feedback: fb("correspondent = 특파원.", "Our Asia correspondent reports from Tokyo.", "foreign correspondent.", "She's a war correspondent.", "그녀는 종군 기자다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:bias", "vocab:coverage"], source: "좋은 기자는 보도에서 편향을 피하려고 노력한다.",
        answers: ["Good journalists try to avoid bias in their coverage", "Good journalists try to avoid bias in their reporting", "A good journalist tries to avoid bias in their coverage", "A good journalist tries to avoid bias in their reporting", "Good reporters try to avoid bias in their coverage", "Good reporters try to avoid bias in their reporting", "Good journalists try to avoid being biased in their coverage", "Good journalists try to avoid being biased in their reporting", "Good journalists try not to be biased in their reporting", "Good journalists try to avoid bias in their reports"],
        feedback: fb("avoid bias in + 명사.", "Good journalists try to avoid bias in their coverage.", "bias = 불가산.", "The coverage was fair.", "보도는 공정했다."),
      },
    ],
  },
];
