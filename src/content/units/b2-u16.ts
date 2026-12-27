import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "b2-u16";

const CASE =
  "Interests, not positions\nIn 1981, Roger Fisher and William Ury of the Harvard Negotiation Project published Getting to Yes, a short book that has become one of the best-known guides to negotiation. Its central idea is that people often argue about positions — what they say they want — when they should be talking about interests: why they want it.\nThe authors illustrate this with a simple story. Two sisters are arguing over an orange. In the end they agree to cut it in half, which seems fair. The first sister eats her half and throws away the peel. The second sister throws away the fruit and uses the peel to bake a cake. If they had discussed their interests instead of their positions, each could have had everything she needed.\nFisher and Ury suggest four principles. First, separate the people from the problem, so that disagreements do not become personal. Second, focus on interests, not positions. Third, invent options for mutual gain before deciding what to do. Finally, insist on using objective criteria, such as market prices or expert opinion, rather than simply seeing who is more stubborn.\nThe book also introduced a term that negotiators still use today: BATNA, the 'best alternative to a negotiated agreement'. Your BATNA is what you will do if the talks fail. If you know that you have a good alternative — another job offer, for example — you can negotiate with more confidence, provided that you do not use it as a threat too early. Knowing your BATNA also tells you when it would be wiser to walk away than to accept a bad deal.";

export const b2u16: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Negotiation language", titleKo: "협상 표현",
      objective: "협상에서 자주 쓰는 단어(negotiate, concession, counteroffer, deal-breaker, win-win, leverage)와 연어(make a concession, reach a deal)를 익힙니다.",
      vocabIds: ["negotiate", "concession", "counteroffer", "deal-breaker", "win-win", "leverage"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:concession"], prompt: "To reach a deal, both sides had to make some ___.",
          options: [
            { text: "concessions", why: "정답. make a concession = 양보하다." },
            { text: "conclusions", why: "conclusion은 결론입니다." },
            { text: "confessions", why: "confession은 고백입니다." },
          ],
          answer: 0,
          feedback: fb("make concessions = 양보하다.", "Both sides had to make some concessions.", "동사 concede.", "He conceded the point.", "그는 그 점을 인정했다."),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:negotiate"], sentence: "We're still ___ the price with the supplier.",
          answers: ["negotiating", "discussing"], traps: { negotiate: "be동사 뒤 진행형 -ing.", negotiation: "명사가 아니라 동사가 필요합니다." },
          feedback: fb("negotiate sth (with sb).", "We're still negotiating the price with the supplier.", "negotiate with + 사람.", "They negotiated a new contract.", "그들은 새 계약을 협상했다."),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:deal-breaker"], prompt: "'If they don't offer remote work, I won't accept. That's a ___ for me.'",
          options: [
            { text: "deal-breaker", why: "정답. 그것이 없으면 거래 불가인 조건." },
            { text: "win-win", why: "양쪽 모두 이득인 상황입니다." },
            { text: "counteroffer", why: "counteroffer는 상대 제안에 내놓는 역제안입니다. 안 되면 거래를 포기할 조건은 deal-breaker입니다." },
          ],
          answer: 0,
          feedback: fb("deal-breaker = 거래를 깨는 조건.", "That's a deal-breaker for me.", "비격식 표현.", "Price isn't a deal-breaker.", "가격은 결정적 문제가 아니다."),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:counteroffer"], sentence: "They rejected our offer and made a counter offering.",
          answers: ["They rejected our offer and made a counteroffer", "They rejected our offer and made a counter-offer", "They rejected our offer and made a counter offer"],
          feedback: fb("make a counteroffer.", "They made a counteroffer.", "counter- = 반대·대응.", "We received a counteroffer.", "우리는 역제안을 받았다."),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:win-win"], sentence: "Flexible hours are a ___ situation: staff are happier and the company saves on office costs.",
          answers: ["win-win", "win win"], traps: { "win-lose": "한쪽만 이득이라는 뜻입니다.", winning: "고정 표현은 win-win." },
          feedback: fb("win-win = 모두에게 이득.", "It's a win-win situation.", "a win-win solution / deal.", "Everyone wins.", "모두가 이긴다."),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:leverage"], ko: "다른 일자리 제안이 있어서 협상에서 유리한 입장이었다.",
          words: ["Another", "job", "offer", "gave", "me", "leverage", "in", "the", "negotiation"], answers: ["Another job offer gave me leverage in the negotiation"],
          feedback: fb("give sb leverage.", "Another job offer gave me leverage in the negotiation.", "leverage = 영향력, 협상력.", "We have little leverage.", "우리는 협상력이 거의 없다."),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:negotiate", "vocab:concession"], source: "우리는 몇 가지를 양보한 후 거래를 성사시켰다.",
          answers: ["We reached a deal after making some concessions", "We made a deal after making some concessions", "We reached an agreement after making some concessions", "After making some concessions, we reached a deal", "We closed the deal after making some concessions", "We reached a deal after we made some concessions"],
          feedback: fb("reach a deal / make concessions.", "We reached a deal after making some concessions.", "strike / close a deal도 가능.", "They struck a deal.", "그들은 거래를 성사시켰다."),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Conditionals for bargaining", titleKo: "협상 조건문",
      objective: "협상에서 조건을 걸고 교환을 제안하는 조건문(If you …, we'll …; If you were to …, we could …; We could …, provided that …)을 사용합니다.",
      grammarTopicId: "bargaining-conditionals",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:bargaining-conditionals"], prompt: "'If you order 500 units, we ___ you a 10% discount.'",
          options: [
            { text: "'ll give", why: "정답. 현실적인 제안 = 1조건문." },
            { text: "gave", why: "if절이 현재이므로 결과는 will." },
            { text: "would have given", why: "과거 가정은 맞지 않습니다." },
          ],
          answer: 0,
          feedback: fb("If + 현재, will = 분명한 제안.", "If you order 500 units, we'll give you a 10% discount.", "조건 교환.", "If you sign today, we'll deliver free.", "오늘 서명하시면 무료로 배송해 드립니다."),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:bargaining-conditionals"], sentence: "If you were ___ (pay) in advance, we could lower the price.",
          answers: ["to pay"], traps: { paid: "were to + 원형 구조입니다.", paying: "were to + 원형." },
          feedback: fb("If you were to + 원형 = 가정적·조심스러운 제안.", "If you were to pay in advance, we could lower the price.", "부드럽게 탐색.", "If we were to extend the deadline…", "마감을 연장한다면…"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:bargaining-conditionals"], sentence: "We could offer free delivery provided that you will sign a two-year contract.",
          answers: ["We could offer free delivery provided that you signed a two-year contract", "We could offer free delivery provided that you sign a two-year contract", "We could offer free delivery provided you signed a two-year contract", "We could offer free delivery provided you sign a two-year contract"],
          feedback: fb("조건절 안에는 will ✗.", "We could offer free delivery provided that you sign a two-year contract.", "could 뒤에는 과거형도 가능.", "provided you agree", "동의하신다면"),
        },
        {
          id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:bargaining-conditionals"], prompt: "Which offer sounds the most tentative (less direct)?",
          options: [
            { text: "If we agreed to a longer contract, would you consider a lower price?", why: "정답. 2조건문 + would you consider." },
            { text: "Lower the price or we'll leave.", why: "최후통첩처럼 들립니다." },
            { text: "If you lower the price, we sign.", why: "직접적이고 문법도 어색합니다." },
          ],
          answer: 0,
          feedback: fb("2조건문 = 가정적, 부드러운 탐색.", "If we agreed to a longer contract, would you consider a lower price?", "would you consider…?", "Would you consider it?", "고려해 보시겠어요?"),
        },
        {
          id: `${U}-l2-e5`, type: "transform", tags: ["grammar:bargaining-conditionals"], instruction: "Make it more tentative: 'If you were to …, we could …'.", source: "If you increase the order, we will reduce the price.",
          answers: ["If you were to increase the order, we could reduce the price", "If you were to increase the order, we could reduce the price."],
          feedback: fb("will → could, 현재 → were to.", "If you were to increase the order, we could reduce the price.", "약속이 아닌 가능성 제시.", "If you were to wait…", "기다려 주신다면…"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:bargaining-conditionals"], ko: "가격을 맞춰 주시면 오늘 주문하겠습니다.",
          words: ["If", "you", "can", "match", "the", "price,", "we'll", "order", "today"], answers: ["If you can match the price, we'll order today"],
          feedback: fb("If you can …, we'll …", "If you can match the price, we'll order today.", "match the price = 가격을 맞추다.", "Can you match that?", "그 가격에 맞춰 줄 수 있나요?"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:bargaining-conditionals"], source: "계약을 1년 연장하신다면 수수료를 낮춰 드릴 수 있습니다.",
          answers: ["If you extend the contract by a year, we can lower the fee", "If you were to extend the contract by a year, we could lower the fee", "If you extended the contract by a year, we could lower the fee", "If you extend the contract by one year, we can lower the fee", "If you extend the contract for a year, we can reduce the fee", "If you extend the contract by a year, we could lower the fee", "If you extend the contract by a year, we can reduce the fee"],
          feedback: fb("조건 + 교환.", "If you extend the contract by a year, we can lower the fee.", "extend by + 기간.", "We extended it by a month.", "우리는 한 달 연장했다."),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: tentative intonation", titleKo: "발음: 조심스러운 억양",
      objective: "제안을 부드럽게 할 때의 상승·하강-상승 억양과 짧은 멈춤을 익혀, 같은 문장도 단정적이지 않고 열린 태도로 들리게 말합니다.",
      pronunciationId: "tentative-intonation",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:tentative-intonation"], prompt: "Which intonation makes 'We could look at the price' sound like an open suggestion?",
          options: [
            { text: "A fall-rise at the end (↘↗)", why: "정답. 하강-상승은 '어떠세요?'라는 열린 느낌." },
            { text: "A sharp fall at the end (↘)", why: "끝을 뚝 떨어뜨리면 이미 결정한 말처럼 들립니다. 열린 제안은 끝을 내렸다가 살짝 올립니다." },
            { text: "Flat with no change", why: "관심 없는 것처럼 들립니다." },
          ],
          answer: 0,
          feedback: fb("fall-rise = 미완결, 상대의 의견을 기다림.", "we could LOOK at the PRICE ↘↗", "끝을 살짝 올림.", "Maybe ↘↗", "아마도…?"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:tentative-intonation", "speaking"],
          target: "Would you be willing to consider a slightly lower price?",
          feedback: fb("would you에서 약하게, consider와 lower에 강세.", "would you be WILling to conSIDer a SLIGHTly LOWer PRICE ↗", "Yes/No 질문은 끝 상승.", "Would that work for you?", "그게 괜찮으실까요?"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:tentative-intonation", "listening"],
          audio: "I was wondering if we could possibly discuss the delivery date.",
          options: ["The speaker is making a polite, indirect request.", "The speaker is refusing to discuss the date.", "The speaker is angry about the date."], answers: ["The speaker is making a polite, indirect request."],
          feedback: fb("I was wondering if … could possibly = 매우 공손.", "I was wondering if we could possibly discuss the delivery date.", "과거진행형 + could = 거리감.", "I was wondering if you could help.", "도와주실 수 있을까 해서요."),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:tentative-intonation"], prompt: "Where is a short pause most natural? 'That might be difficult … for us.'",
          options: [
            { text: "After 'difficult', before 'for us'", why: "정답. 망설이는 쉼으로 부드럽게 거절." },
            { text: "After 'That'", why: "주어 뒤 쉼은 어색합니다." },
            { text: "No pause anywhere", why: "가능하지만 덜 조심스럽게 들립니다." },
          ],
          answer: 0,
          feedback: fb("망설임의 쉼 = 완곡한 거절 신호.", "That might be DIFficult … for US.", "might + 쉼.", "That could be tricky.", "그건 좀 어려울 수 있어요."),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:tentative-intonation", "speaking"],
          target: "We'd be happy to go ahead, provided that the price is right.",
          feedback: fb("go ahead 뒤 쉼, provided 이후 낮게 덧붙임.", "we'd be HAPpy to go aHEAD | proVIDed that the PRICE is RIGHT", "조건절은 끝을 내림.", "Provided it's on time.", "제시간에만 온다면요."),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:tentative-intonation", "listening"],
          audio: "Perhaps we could meet halfway.",
          answers: ["Perhaps we could meet halfway.", "Perhaps we could meet halfway", "Perhaps we could meet half way"],
          feedback: fb("meet halfway = 서로 양보하다.", "perHAPS we could MEET HALFway ↘↗", "Perhaps로 부드럽게 시작.", "Let's meet halfway.", "서로 조금씩 양보하자."),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Negotiate a deal", titleKo: "말하기: 거래 협상",
      objective: "연습용 가상 상황에서 공급업체와 가격·배송 조건을 협상합니다. 조건 제시(if, provided that), 완곡한 제안(could, would), 양보와 역제안을 말합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:bargaining-conditionals"],
          target: "If you can deliver by Friday, we'll place a larger order.",
          feedback: fb("조건 → 교환.", "if you can deLIVer by FRIday | we'll place a LARGer ORder", "쉼표에서 쉼.", "If you can do that, we'll agree.", "그렇게 해 주시면 동의하겠습니다."),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:tentative-would-could"],
          target: "Supplier: Our price is $20 per unit.", promptKo: "가격이 높다는 뜻을 완곡하게 말하고 다른 가격을 제안하세요. (would / could / might 사용)",
          requirements: [
            { pattern: "\\b(would|could|might)\\b", label: "would / could / might" },
          ],
          feedback: fb("완곡하게 반대 + 제안.", "That's a little higher than we expected. Would you be able to do $17?", "a little / slightly로 부드럽게.", "Could you do a bit better?", "조금 더 낮춰 주실 수 있나요?"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:conditionals-without-if"],
          target: "Supplier: We can't go below $18, I'm afraid.", promptKo: "provided that / as long as로 조건을 붙여 $18를 받아들이세요.",
          requirements: [
            { pattern: "\\b(provided( that)?|providing( that)?|as long as|on condition that)\\b", label: "provided that / as long as" },
          ],
          feedback: fb("조건부 수락.", "OK, we could accept $18, provided that delivery is free.", "조건을 끝에.", "As long as it arrives on time.", "제시간에 도착하기만 한다면."),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:concession"],
          target: "Supplier: Free delivery is difficult. What else could you offer us?", promptKo: "양보(concession)를 제시하세요. If we … , would you …? 형태로 말해 보세요.",
          requirements: [
            { pattern: "\\bif (we|i)\\b", label: "If we …" },
            { pattern: "\\b(would|could|will|can) you\\b", label: "would/could you …?" },
          ],
          feedback: fb("교환 제안.", "If we paid within 14 days instead of 30, would you include delivery?", "결제 조건을 양보.", "If we commit to a year, would you…?", "1년 약정하면 …해 주시겠어요?"),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:win-win"],
          target: "Supplier: All right. That sounds fair to me.", promptKo: "합의를 확인하고 다음 단계를 말하세요. (So, just to confirm … / I'll send …)",
          requirements: [
            { pattern: "\\b(confirm|summarise|summarize|recap|so we've agreed|so we agreed)\\b", label: "합의 확인" },
          ],
          feedback: fb("요약 + 후속 조치.", "Great. So, just to confirm: $18 per unit, free delivery, and payment within 14 days. I'll send you an email today.", "합의 내용을 정리.", "Let me confirm the details.", "세부 사항을 확인하겠습니다."),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Contracts and terms", titleKo: "계약과 조건",
      objective: "계약서와 조건을 설명하는 단어(clause, terms, binding, fine print, renegotiate, obligation)를 익힙니다.",
      vocabIds: ["clause", "terms", "binding", "fine-print", "renegotiate", "obligation"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:clause"], prompt: "There's a ___ in the contract that lets either side cancel with one month's notice.",
          options: [
            { text: "clause", why: "정답. 계약서의 조항." },
            { text: "claws", why: "발톱이라는 뜻의 동음어입니다." },
            { text: "cause", why: "cause는 '원인'입니다. 계약서의 조항은 l이 들어간 clause입니다." },
          ],
          answer: 0,
          feedback: fb("clause = 조항.", "There's a clause in the contract.", "a cancellation clause.", "Read clause 4.", "4조를 읽어 보세요."),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:fine-print"], sentence: "Always read the ___ print before you sign anything.",
          answers: ["fine", "small"], traps: { thin: "fine print / small print가 고정 표현.", little: "fine print / small print." },
          feedback: fb("the fine print (미) / the small print (영).", "Always read the fine print.", "작은 글씨의 세부 조건.", "It's in the small print.", "작은 글씨에 적혀 있어."),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:binding"], prompt: "Once you sign, the agreement is legally ___. You can't change your mind.",
          options: [
            { text: "binding", why: "정답. 법적 구속력이 있는." },
            { text: "bound", why: "be bound to(~해야 한다)와 혼동하기 쉬운 형태로, 여기서는 binding이 맞습니다." },
            { text: "bonding", why: "bonding은 '유대감 형성'입니다. 법적으로 구속력이 있다는 말은 binding입니다." },
          ],
          answer: 0,
          feedback: fb("legally binding.", "The agreement is legally binding.", "non-binding = 구속력 없는.", "a binding contract", "구속력 있는 계약"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:terms"], sentence: "We agreed the term of the contract.",
          answers: ["We agreed the terms of the contract", "We agreed on the terms of the contract", "We agreed to the terms of the contract"],
          feedback: fb("계약 조건은 복수 terms.", "We agreed the terms of the contract.", "term(단수) = 기간.", "terms and conditions", "이용 약관"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:renegotiate"], sentence: "Prices have risen, so we'd like to ___ the contract next year.",
          answers: ["renegotiate", "review", "revise"], traps: { negotiate: "이미 있는 계약을 다시 협상 → renegotiate.", renegotiation: "to 뒤에는 동사." },
          feedback: fb("re- = 다시.", "We'd like to renegotiate the contract.", "renegotiate the terms.", "They renegotiated the deal.", "그들은 거래를 재협상했다."),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:obligation"], ko: "당신은 그 제안을 받아들일 의무가 없습니다.",
          words: ["You", "are", "under", "no", "obligation", "to", "accept", "the", "offer"], answers: ["You are under no obligation to accept the offer"],
          feedback: fb("be under no obligation to.", "You are under no obligation to accept the offer.", "격식 표현.", "No obligation to buy.", "구매 의무 없음."),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:clause", "vocab:binding"], source: "이 조항은 법적 구속력이 없습니다.",
          answers: ["This clause is not legally binding", "This clause isn't legally binding", "This clause is not binding", "This clause is legally non-binding", "This clause isn't binding"],
          feedback: fb("legally binding.", "This clause is not legally binding.", "non-binding agreement.", "It's a non-binding agreement.", "구속력 없는 합의다."),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Tentative language: would, could", titleKo: "완곡한 제안: would, could",
      objective: "would, could, might와 완곡 장치(a little, perhaps, I was wondering if, Would it be possible to …?)를 사용해 협상과 업무 대화에서 제안·반대·요청을 부드럽게 합니다.",
      grammarTopicId: "tentative-would-could",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:tentative-would-could"], prompt: "Which is the most tentative way to disagree?",
          options: [
            { text: "I'm not sure that would work for us.", why: "정답. not sure + would = 완곡한 반대." },
            { text: "That won't work.", why: "직접적이고 단정적입니다." },
            { text: "That's wrong.", why: "협상에서는 무례하게 들립니다." },
          ],
          answer: 0,
          feedback: fb("I'm not sure + would.", "I'm not sure that would work for us.", "반대를 의견처럼.", "That might be difficult.", "그건 어려울 수도 있어요."),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:tentative-would-could"], sentence: "___ it be possible to extend the deadline by a week?",
          answers: ["Would", "Could"], traps: { Will: "Will it be possible도 가능하지만 Would가 더 완곡합니다. 여기서는 Would/Could를 쓰세요.", Is: "Is it possible는 덜 완곡합니다. 여기서는 Would/Could를 쓰세요." },
          feedback: fb("Would it be possible to …?", "Would it be possible to extend the deadline?", "가장 공손한 요청 중 하나.", "Would it be possible to meet?", "만나 뵐 수 있을까요?"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:tentative-would-could"], sentence: "I was wondering if you can send the contract today.",
          answers: ["I was wondering if you could send the contract today", "I was wondering whether you could send the contract today"],
          feedback: fb("I was wondering if + could.", "I was wondering if you could send the contract today.", "과거형으로 시제 일치 + 공손.", "I was wondering if you could help.", "도와주실 수 있을까 해서요."),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:tentative-would-could"], instruction: "Make it more tentative using 'We would prefer …'.", source: "We want to pay in two instalments.",
          answers: ["We would prefer to pay in two instalments", "We'd prefer to pay in two instalments", "We would prefer to pay in two installments", "We'd prefer to pay in two installments"],
          feedback: fb("want → would prefer.", "We'd prefer to pay in two instalments.", "want는 직접적.", "I'd prefer not to.", "안 하는 게 좋겠어요."),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:tentative-would-could"], prompt: "Which word softens this sentence most? 'The price is ___ high for our budget.'",
          options: [
            { text: "a little", why: "정답. 문제를 작게 표현해 완곡하게." },
            { text: "extremely", why: "extremely는 '극도로'라서 오히려 더 세게 들립니다. 부드럽게 하려면 a little을 넣으세요." },
            { text: "absolutely", why: "absolutely는 뜻을 강하게 만드는 말입니다. 부드럽게 하려면 a little을 넣으세요." },
          ],
          answer: 0,
          feedback: fb("완곡어: a little, slightly, a bit.", "The price is a little high for our budget.", "문제를 축소해 말하기.", "It's slightly over budget.", "예산을 약간 넘어요."),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:tentative-would-could"], ko: "어쩌면 저희가 납기일을 다시 검토해 볼 수 있을 것 같습니다.",
          words: ["Perhaps", "we", "could", "look", "at", "the", "delivery", "date", "again"], answers: ["Perhaps we could look at the delivery date again"],
          feedback: fb("Perhaps + could.", "Perhaps we could look at the delivery date again.", "제안을 열어 둠.", "Maybe we could try.", "한번 해 볼 수도 있겠네요."),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:tentative-would-could"], source: "그건 저희에게 조금 어려울 수도 있습니다.",
          answers: ["That might be a little difficult for us", "That could be a little difficult for us", "That might be a bit difficult for us", "That may be a little difficult for us", "That might be slightly difficult for us", "That could be a bit difficult for us", "It might be a little difficult for us"],
          feedback: fb("might/could + a little.", "That might be a little difficult for us.", "사실상 정중한 거절.", "That could be tricky.", "그건 까다로울 수 있어요."),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a negotiation case study", titleKo: "읽기: 협상 사례",
      objective: "피셔와 유리의 『Getting to Yes』가 소개한 '입장이 아니라 이익' 원칙과 오렌지 이야기, BATNA 개념을 읽고 핵심 원칙을 파악합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: CASE, question: "What is the difference between a position and an interest, according to the text?",
          options: [
            { text: "A position is what you say you want; an interest is why you want it.", why: "정답." },
            { text: "A position is more important than an interest.", why: "글의 주장과 반대입니다." },
            { text: "They mean the same thing.", why: "글은 둘을 구별합니다." },
          ],
          answer: 0,
          feedback: fb("정의 문장 찾기.", "positions — what they say they want — … interests: why they want it", "대시(—)는 설명을 덧붙임.", "Focus on why, not what.", "무엇이 아니라 왜에 집중하라."),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: CASE, question: "What does the orange story show?",
          options: [
            { text: "Both sisters could have got everything they needed if they had talked about their interests.", why: "정답. 3조건문." },
            { text: "Cutting things in half is always the fairest solution.", why: "이야기는 그 반대를 보여 줍니다." },
            { text: "One sister was more stubborn than the other.", why: "고집 이야기는 네 번째 원칙에 나옵니다. 오렌지 이야기는 서로 '왜' 원하는지 말하지 않은 것이 핵심입니다." },
          ],
          answer: 0,
          feedback: fb("3조건문으로 교훈 전달.", "If they had discussed their interests …, each could have had everything she needed.", "If + had p.p., could have p.p.", "We could have saved money.", "돈을 아낄 수도 있었는데."),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: CASE, question: "Which of these is NOT one of the four principles?",
          options: [
            { text: "Always make the first offer.", why: "정답. 네 원칙에 없습니다." },
            { text: "Separate the people from the problem.", why: "First 뒤에 나온 첫 번째 원칙입니다. NOT이 있으니 본문에 없는 것을 골라야 합니다." },
            { text: "Insist on using objective criteria.", why: "Finally 뒤에 나온 네 번째 원칙입니다. NOT이 있으니 본문에 없는 것을 골라야 합니다." },
          ],
          answer: 0,
          feedback: fb("First / Second / Third / Finally로 목록 찾기.", "First, separate the people from the problem …", "열거 신호어.", "First, … Finally, …", "첫째, … 마지막으로, …"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: CASE, question: "What does BATNA stand for?",
          options: [
            { text: "Best alternative to a negotiated agreement", why: "정답." },
            { text: "Best agreement through negotiation and action", why: "글자를 맞춰 지어낸 말입니다. 따옴표 안의 best alternative to a negotiated agreement가 뜻입니다." },
            { text: "Basic aim of the negotiation", why: "목표가 아니라 협상이 깨졌을 때의 대안입니다. 핵심 단어는 alternative입니다." },
          ],
          answer: 0,
          feedback: fb("약어 정의.", "BATNA, the 'best alternative to a negotiated agreement'", "stand for = ~의 약자이다.", "What does UN stand for?", "UN은 무엇의 약자인가요?"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:conditionals-without-if"], passage: CASE, question: "What warning does the text give about using your BATNA?",
          options: [
            { text: "Don't use it as a threat too early.", why: "정답. provided that 조건." },
            { text: "Never tell anyone about it.", why: "비밀로 하라는 말은 없습니다. provided that 뒤의 not use it as a threat too early가 주의점입니다." },
            { text: "Always accept the first offer.", why: "나쁜 조건이면 받지 말고 물러나는 편이 현명하다고 했으므로 반대입니다." },
          ],
          answer: 0,
          feedback: fb("provided that = ~라는 조건으로.", "provided that you do not use it as a threat too early", "조건 접속사.", "provided that you're careful", "조심한다면"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading"], passage: CASE, question: "According to the text, knowing your BATNA helps you decide ___.",
          options: [
            { text: "when to walk away from a bad deal", why: "정답." },
            { text: "how to cut an orange", why: "이야기와 혼동하지 마세요." },
            { text: "which book to read", why: "책을 고르는 일과 관계없습니다. tells you when 뒤의 walk away가 답입니다." },
          ],
          answer: 0,
          feedback: fb("마지막 문장.", "it would be wiser to walk away than to accept a bad deal", "walk away = 협상에서 물러나다.", "Be ready to walk away.", "물러날 준비를 하라."),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: salary talks", titleKo: "듣기: 연봉 협상",
      objective: "연습용 가상 연봉 협상 대화를 듣고 제시된 금액, 조건, 양보 내용을 파악하며 완곡한 표현과 조건 표현을 이해합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening"],
          audio: "Manager: We'd like to offer you a starting salary of forty-two thousand pounds a year.",
          options: ["The offer is £42,000 a year.", "The offer is £24,000 a year.", "The offer is £42,000 a month."], answers: ["The offer is £42,000 a year."],
          feedback: fb("숫자 듣기: forty-two thousand.", "a starting salary of forty-two thousand pounds a year", "forty(40) vs fourteen(14) 강세 구별.", "a starting salary", "초봉"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "grammar:tentative-would-could"],
          audio: "Thank you. I was hoping for something closer to forty-six thousand.",
          answers: ["Thank you. I was hoping for something closer to forty-six thousand.", "Thank you. I was hoping for something closer to forty-six thousand", "Thank you, I was hoping for something closer to forty-six thousand", "Thank you. I was hoping for something closer to 46,000", "Thank you. I was hoping for something closer to forty six thousand"],
          feedback: fb("I was hoping for = 완곡한 요구.", "I was hoping for something closer to forty-six thousand.", "과거진행형으로 부드럽게.", "I was hoping you could help.", "도와주실 수 있을까 했어요."),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:conditionals-without-if"],
          audio: "Manager: We can't go that high right now, but we could review your salary after six months, provided that you meet your targets.",
          options: ["There may be a raise after six months if the candidate meets targets.", "The candidate will get £46,000 immediately.", "There will be no salary review."], answers: ["There may be a raise after six months if the candidate meets targets."],
          feedback: fb("provided that = 조건.", "we could review your salary after six months, provided that you meet your targets", "could = 가능성.", "provided you agree", "동의하신다면"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "choose", tags: ["listening", "grammar:bargaining-conditionals"],
          audio: "Candidate: If you were able to offer one day a week working from home, I'd be happy to accept forty-four.",
          options: ["The candidate would accept £44,000 with one day of remote work.", "The candidate wants to work from home every day.", "The candidate refuses the job."], answers: ["The candidate would accept £44,000 with one day of remote work."],
          feedback: fb("If you were able to …, I'd … = 교환 제안.", "If you were able to offer one day a week working from home, I'd be happy to accept forty-four.", "금액과 조건을 교환.", "I'd be happy to accept.", "기꺼이 수락하겠습니다."),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "type", tags: ["listening", "vocab:win-win"],
          audio: "I think that sounds like a win-win for both of us.",
          answers: ["I think that sounds like a win-win for both of us.", "I think that sounds like a win-win for both of us", "I think that sounds like a win win for both of us"],
          feedback: fb("sounds like + 명사.", "that sounds like a win-win for both of us", "합의의 신호.", "That sounds fair.", "공정한 것 같네요."),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:tentative-would-could"],
          target: "Manager: So, what salary were you expecting?", promptKo: "희망 연봉을 완곡하게 말하고, 조건이나 근거를 하나 덧붙이세요. (I was hoping for … / Would it be possible …?)",
          requirements: [
            { pattern: "\\b(i was hoping|i'd be hoping|would it be possible|i would be looking|i'd be looking|i was expecting|i was thinking)\\b", label: "완곡한 희망 표현" },
          ],
          feedback: fb("완곡한 금액 제시 + 근거.", "I was hoping for something around 3,800 a month, given my five years of experience in the industry.", "given = ~을 고려하면.", "given my experience", "제 경력을 고려하면"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a follow-up email", titleKo: "쓰기: 후속 이메일",
      objective: "협상 회의 후 합의 내용을 정리하고 남은 문제를 제안하는 후속 이메일을 씁니다. 조건 표현(provided that, as long as)과 완곡한 표현(could, would)을 사용합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which is the best opening line for a follow-up email after a meeting?",
          options: [
            { text: "Thank you for meeting with us yesterday.", why: "정답. 감사 + 맥락." },
            { text: "You remember the meeting, right?", why: "비격식적이고 공격적으로 들립니다." },
            { text: "Here is what you must do.", why: "명령조라 부적절합니다." },
          ],
          answer: 0,
          feedback: fb("후속 이메일은 감사로 시작.", "Thank you for meeting with us yesterday.", "Further to our meeting … (격식).", "Further to our call, …", "통화에 이어, …"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:conditionals-without-if"], instruction: "Rewrite with 'provided that'.", source: "We will sign the contract if the delivery date is confirmed.",
          answers: ["We will sign the contract provided that the delivery date is confirmed", "We'll sign the contract provided that the delivery date is confirmed", "We will sign the contract provided the delivery date is confirmed"],
          feedback: fb("if → provided that (조건 강조).", "We will sign the contract provided that the delivery date is confirmed.", "격식 있는 조건.", "provided that it's approved", "승인된다면"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:conditionals-without-if", "grammar:tentative-would-could"],
          prompt: "Write a follow-up email (90–130 words) to a supplier after a negotiation meeting.",
          promptKo: "협상 회의 후 공급업체에 보내는 후속 이메일을 90~130단어로 쓰세요. 인사(Dear …), 회의에 대한 감사, 합의 내용 요약(we agreed / to confirm), 조건 표현(provided that / as long as) 1회 이상, 완곡한 표현(could / would) 1회 이상, 맺음말(Best regards / Kind regards)을 넣으세요.",
          minWords: 90,
          requirements: [
            { pattern: "\\bdear\\b", label: "Dear …" },
            { pattern: "\\b(thank you|thanks)\\b", label: "감사" },
            { pattern: "\\b(agreed|to confirm|confirm|summary|summarise|summarize)\\b", label: "합의 요약" },
            { pattern: "\\b(provided( that)?|providing( that)?|as long as|on condition that)\\b", label: "조건 표현" },
            { pattern: "\\b(could|would)\\b", label: "could / would" },
            { pattern: "\\b(best regards|kind regards|regards|best wishes|yours sincerely)\\b", label: "맺음말" },
          ],
          sample: "Dear Mr Taylor,\nThank you for meeting with us yesterday. I am writing to confirm what we agreed. You will supply 2,000 units at $18 per unit, and delivery will be free provided that we pay within 14 days of receiving the invoice. The first delivery will arrive on 3 March.\nThere is one point that we did not have time to discuss. Our warehouse is closed at weekends, so we would be grateful if all deliveries could be made between Monday and Friday. As long as this is possible for you, we are ready to sign the contract next week.\nCould you please send us the final version when it is ready?\nKind regards,\nJimin Park\nPurchasing Manager",
          feedback: fb("감사 → 합의 확인 → 남은 문제 → 요청 → 맺음.", "I am writing to confirm what we agreed.", "조건은 provided that으로 명확하게.", "We would be grateful if …", "~해 주시면 감사하겠습니다."),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "as long as, on condition that", titleKo: "조건 접속사",
      objective: "as long as, provided (that), on condition that, unless, even if, otherwise로 조건을 정밀하게 말하고, 각각의 뉘앙스와 격식 차이를 구별합니다.",
      grammarTopicId: "conditionals-without-if",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:conditionals-without-if"], prompt: "You can borrow my car ___ you return it with a full tank.",
          options: [
            { text: "as long as", why: "정답. ~하기만 하면." },
            { text: "unless", why: "unless는 '~하지 않으면'으로 뜻이 반대가 됩니다." },
            { text: "even if", why: "even if는 '설령 ~하더라도'입니다." },
          ],
          answer: 0,
          feedback: fb("as long as = 조건 강조.", "You can borrow my car as long as you return it with a full tank.", "조건절에 will ✗.", "as long as you're careful", "조심하기만 하면"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:conditionals-without-if"], sentence: "The loan was approved on ___ that it was repaid within two years.",
          answers: ["condition"], traps: { conditions: "on condition that (단수).", the: "on condition that이 고정 표현." },
          feedback: fb("on condition that = 격식 조건.", "The loan was approved on condition that it was repaid within two years.", "계약·규칙에서.", "on condition that you sign", "서명한다는 조건으로"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:conditionals-without-if"], sentence: "We'll accept the offer as long as they will reduce the price.",
          answers: ["We'll accept the offer as long as they reduce the price", "We will accept the offer as long as they reduce the price"],
          feedback: fb("조건절 안에는 현재시제.", "We'll accept the offer as long as they reduce the price.", "if와 같은 규칙.", "as long as it doesn't rain", "비만 안 오면"),
        },
        {
          id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:conditionals-without-if"], prompt: "'We'll go ahead ___ the price goes up. The project is too important.'",
          options: [
            { text: "even if", why: "정답. 가격이 올라도 진행." },
            { text: "as long as", why: "가격 인상이 조건이 되어 뜻이 이상해집니다." },
            { text: "provided that", why: "조건이 되어 뜻이 맞지 않습니다." },
          ],
          answer: 0,
          feedback: fb("even if = 조건과 관계없이.", "We'll go ahead even if the price goes up.", "결과가 바뀌지 않음.", "Even if it rains, we'll go.", "비가 와도 갈 거야."),
        },
        {
          id: `${U}-l10-e5`, type: "transform", tags: ["grammar:conditionals-without-if"], instruction: "Rewrite with 'unless'.", source: "If you don't sign by Friday, the offer will expire.",
          answers: ["Unless you sign by Friday, the offer will expire", "The offer will expire unless you sign by Friday"],
          feedback: fb("if … not = unless.", "Unless you sign by Friday, the offer will expire.", "unless 뒤에 not ✗.", "Unless you hurry, you'll be late.", "서두르지 않으면 늦을 거야."),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:conditionals-without-if"], ko: "결제를 오늘 해 주셔야 합니다. 그렇지 않으면 주문이 취소됩니다.",
          words: ["Please", "pay", "today;", "otherwise,", "the", "order", "will", "be", "cancelled"], answers: ["Please pay today; otherwise, the order will be cancelled"],
          feedback: fb("otherwise = 그렇지 않으면.", "Please pay today; otherwise, the order will be cancelled.", "앞 문장의 반대 조건.", "Hurry, otherwise we'll miss it.", "서둘러, 안 그러면 놓쳐."),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:conditionals-without-if"], source: "품질이 좋기만 하면 가격은 문제가 되지 않습니다.",
          answers: ["As long as the quality is good, the price doesn't matter", "Provided that the quality is good, the price doesn't matter", "As long as the quality is good, the price is not a problem", "Provided the quality is good, the price doesn't matter", "The price doesn't matter as long as the quality is good", "As long as the quality is good, price doesn't matter", "The price is not a problem as long as the quality is good"],
          feedback: fb("as long as / provided that.", "As long as the quality is good, the price doesn't matter.", "조건 강조.", "As long as you're happy.", "네가 행복하기만 하면."),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 16 exam", titleKo: "16단원 시험",
      objective: "B2 16단원의 협상·계약 어휘, 협상 조건문, 완곡한 would/could, 조건 접속사, 조심스러운 억양, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:bargaining-conditionals"], prompt: "'If you ___ to increase the order, we could offer better terms.'",
          options: [
            { text: "were", why: "정답. If you were to + 원형." },
            { text: "will", why: "조건절에 will ✗." },
            { text: "would", why: "if절에 would를 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("were to = 가정적 제안.", "If you were to increase the order, we could offer better terms.", "더 조심스러운 탐색.", "If we were to agree…", "저희가 동의한다면…"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:conditionals-without-if"], sentence: "We'll pay the full amount ___ long as the work is finished on time.",
          answers: ["as", "so"], traps: { if: "as long as가 고정 표현.", far: "as far as는 범위(~하는 한)를 뜻합니다." },
          feedback: fb("as long as.", "We'll pay as long as the work is finished on time.", "so long as는 다소 격식.", "as long as you agree", "동의하기만 하면"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:tentative-would-could"], sentence: "I was wondering if you will give us more time.",
          answers: ["I was wondering if you could give us more time", "I was wondering if you would give us more time", "I was wondering whether you could give us more time"],
          feedback: fb("I was wondering if + could/would.", "I was wondering if you could give us more time.", "시제 일치.", "I was wondering if we could talk.", "이야기할 수 있을까 해서요."),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["vocab:binding", "vocab:fine-print"], prompt: "'Before you sign this legally ___ contract, read the ___ print.'",
          options: [
            { text: "binding / fine", why: "정답." },
            { text: "bound / thin", why: "고정 연어가 아닙니다." },
            { text: "bonding / fine", why: "bonding은 유대입니다." },
          ],
          answer: 0,
          feedback: fb("legally binding / the fine print.", "Before you sign this legally binding contract, read the fine print.", "연어로 기억.", "the small print", "작은 글씨 조건"),
        },
        {
          id: `${U}-ex-e5`, type: "fill", tags: ["vocab:concession"], sentence: "Neither side was willing to make any ___, so the talks failed.",
          answers: ["concessions", "concession", "compromises"], traps: { conclusions: "결론이 아니라 양보.", concessive: "명사가 필요합니다." },
          feedback: fb("make concessions.", "Neither side was willing to make any concessions.", "talks failed = 협상 결렬.", "The talks broke down.", "협상이 결렬됐다."),
        },
        {
          id: `${U}-ex-e6`, type: "transform", tags: ["grammar:conditionals-without-if"], instruction: "Rewrite with 'on condition that'.", source: "They gave him the job, but he had to move to Busan.",
          answers: ["They gave him the job on condition that he moved to Busan", "They gave him the job on condition that he move to Busan", "They gave him the job on condition that he would move to Busan"],
          feedback: fb("on condition that + 절.", "They gave him the job on condition that he moved to Busan.", "격식 조건.", "on condition that it's kept secret", "비밀로 한다는 조건으로"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:tentative-intonation"],
          audio: "That might be a little difficult for us, to be honest.",
          options: ["The speaker is politely saying no.", "The speaker is happily agreeing.", "The speaker is asking a question."], answers: ["The speaker is politely saying no."],
          feedback: fb("might + a little + to be honest = 완곡한 거절.", "That might be a little difficult for us, to be honest.", "직접 No라고 하지 않음.", "I'm not sure about that.", "그건 잘 모르겠네요."),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: CASE, question: "Who wrote Getting to Yes?",
          options: [
            { text: "Roger Fisher and William Ury", why: "정답." },
            { text: "Two sisters", why: "이야기 속 인물입니다." },
            { text: "The Harvard Business Review", why: "Harvard Negotiation Project에 속한 두 사람이 썼습니다. 잡지 Harvard Business Review는 나오지 않습니다." },
          ],
          answer: 0,
          feedback: fb("첫 문장 정보.", "Roger Fisher and William Ury of the Harvard Negotiation Project published Getting to Yes", "publish = 출판하다.", "It was published in 1981.", "1981년에 출판되었다."),
        },
        {
          id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:tentative-intonation", "speaking"],
          target: "Would it be possible to meet halfway on the price?",
          feedback: fb("possible, HALFway, PRICE에 강세, 끝 상승.", "would it be POSsible to meet HALFway on the PRICE ↗", "완곡한 요청.", "Could we meet halfway?", "서로 양보할 수 있을까요?"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:bargaining-conditionals", "vocab:negotiate"], source: "오늘 계약하시면 첫 달 요금을 받지 않겠습니다.",
          answers: ["If you sign today, we won't charge you for the first month", "If you sign the contract today, we won't charge you for the first month", "If you sign today, the first month will be free", "If you sign today, we will not charge you for the first month", "If you sign today, we'll give you the first month free", "If you sign the contract today, the first month will be free"],
          feedback: fb("If + 현재, will = 확실한 제안.", "If you sign today, we won't charge you for the first month.", "charge sb for sth.", "They didn't charge us.", "그들은 요금을 받지 않았다."),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "bargaining-conditionals",
      level: "B2",
      title: "Conditionals for bargaining",
      titleKo: "협상 조건문 (If you …, we'll … / If you were to …, we could …)",
      concept:
        "협상은 '당신이 이것을 해 주면 우리는 저것을 해 주겠다'는 교환의 연속입니다. 그래서 조건문이 핵심 도구입니다. 1조건문(If you …, we'll …)은 실제로 지킬 수 있는 분명한 제안이고, 2조건문(If you …ed, we would/could …)이나 If you were to …는 가정적이라서 상대의 반응을 떠보는 조심스러운 제안이 됩니다.",
      structure: {
        formulas: [
          "If you + 현재, we'll / we can + 원형 → 분명한 제안",
          "If you + 과거, we would / could + 원형 → 가정적 탐색",
          "If you were to + 원형, we could + 원형 → 더 조심스러운 탐색",
          "Would you + 원형 … if we + 과거? → 교환 질문",
        ],
        parts: [
          { label: "1조건문", ko: "확정적 제안, 약속에 가까움" },
          { label: "2조건문", ko: "가정, 아직 약속하지 않음" },
          { label: "were to", ko: "가장 거리감 있는 가정" },
          { label: "could", ko: "가능성만 열어 둠" },
        ],
        wordOrder: "if절과 주절의 순서는 바꿀 수 있습니다: 'We could lower the price if you ordered more.' if절이 앞이면 쉼표를 씁니다. 조건절 안에는 will을 쓰지 않습니다: 'If you will order …'(✗). 질문형으로도 자주 씁니다: 'If we paid in advance, would you include delivery?'",
      },
      explanation: [
        {
          heading: "1조건문: 분명한 교환 제안",
          body:
            "1조건문은 협상에서 실제로 제시하는 구체적인 조건입니다. 'If you order 1,000 units, we'll give you a 5% discount.'라고 말하면 상대가 주문을 하는 순간 할인은 약속이 됩니다. 그래서 1조건문은 자신이 정말로 지킬 수 있는 조건에만 써야 합니다. 협상 전문가들은 무언가를 양보할 때 반드시 조건을 붙이라고 조언합니다. 그냥 'We'll give you a discount.'라고 하면 아무 대가 없이 양보한 것이 되지만, 'If you pay within 14 days, we'll give you a discount.'라고 하면 양보와 대가를 교환한 것이 됩니다. 이처럼 if절에 상대의 행동, 주절에 나의 행동을 넣는 것이 기본 패턴입니다.",
        },
        {
          heading: "2조건문과 were to: 떠보기",
          body:
            "아직 약속하고 싶지 않지만 가능성을 탐색하고 싶을 때는 2조건문을 씁니다. 'If we agreed to a two-year contract, would you be able to lower the price?'는 '2년 계약을 하겠다'는 약속이 아니라 '만약 그렇게 한다면 어떻게 되나요?'라는 질문입니다. 상대가 거절해도 우리는 아무것도 양보하지 않은 셈입니다. If you were to + 원형은 이보다 더 가정적이고 격식 있게 들립니다: 'If you were to increase the order, we could look at the price again.' 주절에 will 대신 could, might를 쓰면 약속의 강도가 더 약해집니다. 한국어로는 '혹시 ~하신다면 ~할 수도 있을 것 같습니다' 정도의 느낌입니다.",
        },
        {
          heading: "실수하기 쉬운 점",
          body:
            "가장 흔한 실수는 조건절 안에 will이나 would를 넣는 것입니다: 'If you will pay early, …'(✗), 'If you would pay early, …'(이는 매우 공손한 요청으로 다른 뜻). 조건절에는 현재 또는 과거시제를 씁니다. 또 1조건문과 2조건문을 섞으면 의도가 모호해집니다: 'If you order more, we would lower the price.'는 문법적으로 어색하고 약속인지 가정인지 분명하지 않습니다. 대화 중에 단계적으로 강도를 높이는 것도 좋은 전략입니다. 처음에는 2조건문으로 떠보고(If we ordered more, would you …?), 상대가 긍정적이면 1조건문으로 확정합니다(OK. If you can do that, we'll order 2,000).",
        },
      ],
      examples: [
        { en: "If you order 500 units, we'll give you a 10% discount.", ko: "500개를 주문하시면 10% 할인해 드리겠습니다.", note: "1조건문: 확정 제안" },
        { en: "If we paid in advance, would you include delivery?", ko: "저희가 선불로 지불하면 배송을 포함해 주시겠어요?", note: "2조건문 질문" },
        { en: "If you were to extend the contract, we could lower the fee.", ko: "계약을 연장하신다면 수수료를 낮춰 드릴 수 있습니다.", note: "were to" },
        { en: "We could offer free training if you signed for two years.", ko: "2년 계약하시면 무료 교육을 제공할 수 있습니다.", note: "주절 먼저" },
        { en: "If you can match their price, we'll switch to you.", ko: "그쪽 가격에 맞춰 주시면 귀사로 바꾸겠습니다.", note: "can + will" },
        { en: "What if we split the cost fifty-fifty?", ko: "비용을 반반 나누면 어떨까요?", note: "What if + 과거/현재" },
      ],
      mistakes: [
        { wrong: "If you will order more, we'll give a discount.", right: "If you order more, we'll give a discount.", why: "조건절에 will ✗." },
        { wrong: "If you were to paying early, …", right: "If you were to pay early, …", why: "were to + 동사원형." },
        { wrong: "If you order more, we would lower the price.", right: "If you ordered more, we would lower the price.", why: "would에는 과거 조건절을 짝지어야 의도가 분명합니다." },
      ],
      comparison: {
        title: "1조건문 vs 2조건문 (협상에서)",
        headers: ["1조건문 (If + 현재, will)", "2조건문 (If + 과거, would/could)"],
        rows: [
          { a: "분명한 제안, 약속", b: "가정, 떠보기" },
          { a: "If you sign today, we'll deliver free.", b: "If you signed today, could we talk about delivery?" },
          { a: "지킬 수 있을 때만", b: "아직 약속하지 않을 때" },
          { a: "협상 마무리 단계", b: "협상 탐색 단계" },
        ],
        summary: "양보에는 항상 조건을 붙이고, 확정이면 1조건문, 탐색이면 2조건문이나 were to를 씁니다.",
      },
    },
    {
      id: "tentative-would-could",
      level: "B2",
      title: "Tentative language: would, could, might",
      titleKo: "완곡한 표현: would, could, might",
      concept:
        "업무와 협상에서는 같은 내용을 얼마나 부드럽게 말하느냐가 결과를 바꿉니다. would, could, might 같은 조동사와 a little, perhaps, I was wondering if 같은 표현을 쓰면 요청, 제안, 반대가 덜 직접적이고 더 공손하게 들립니다. 이것을 완곡한(tentative) 언어라고 합니다.",
      structure: {
        formulas: [
          "Would it be possible to + 원형? → 요청",
          "I was wondering if you could + 원형 → 매우 공손한 요청",
          "We could / Perhaps we could + 원형 → 제안",
          "That might be + (a little) + 형용사 → 완곡한 반대·거절",
          "We would prefer to + 원형 → 선호 표현",
        ],
        parts: [
          { label: "would / could / might", ko: "가능성·거리감을 만드는 조동사" },
          { label: "a little / slightly / a bit", ko: "문제를 작게 표현" },
          { label: "perhaps / maybe", ko: "제안을 열어 둠" },
          { label: "I was wondering", ko: "과거진행형으로 거리감" },
        ],
        wordOrder: "완곡어는 보통 형용사나 비교급 앞에 둡니다: 'a little expensive', 'slightly higher'. 부정적인 형용사 대신 not + 긍정 형용사를 쓰면 더 부드럽습니다: 'That's not ideal.'(= bad), 'I'm not sure that's possible.'(= impossible). Perhaps는 문장 앞, could 뒤에 원형이 옵니다.",
      },
      explanation: [
        {
          heading: "왜 완곡하게 말하는가",
          body:
            "영어권 비즈니스 문화에서는 직접적인 'No'나 'That's too expensive'가 공격적으로 들릴 수 있습니다. 같은 뜻이라도 'That's a little more than we were expecting.'이라고 하면 관계를 해치지 않으면서 입장을 분명히 전달할 수 있습니다. 협상에서는 상대와 앞으로도 함께 일해야 하는 경우가 많으므로, 문제와 사람을 분리하는 데 완곡한 언어가 큰 역할을 합니다. 단, 너무 완곡하면 상대가 진짜 의도를 알아듣지 못할 수 있으니, 핵심 정보(금액, 날짜)는 정확하게 말하고 태도만 부드럽게 하는 것이 요령입니다. 예를 들어 'We'd need the price to be closer to $15.'는 공손하지만 숫자는 분명합니다.",
        },
        {
          heading: "주요 장치와 형태",
          body:
            "첫째, 현재형 대신 would, could, might를 씁니다: 'That will be difficult' → 'That might be difficult'. 둘째, 요청을 질문으로 바꿉니다: 'Send the contract.' → 'Could you send the contract?' → 'Would it be possible to send the contract today?' 셋째, 과거진행형을 써서 거리감을 만듭니다: 'I was wondering if you could …', 'We were hoping for …' 이때 과거형이지만 뜻은 현재입니다. 넷째, 문제를 작게 표현하는 a little, slightly, a bit을 넣습니다. 다섯째, 부정적인 말 대신 not + 긍정어를 씁니다: 'not ideal', 'not quite what we had in mind'. 이 장치들을 두세 개 함께 쓰면 매우 공손한 문장이 됩니다.",
        },
        {
          heading: "주의할 점: 시제 일치와 과용",
          body:
            "I was wondering if 다음에는 can이 아닌 could를 쓰는 것이 자연스럽습니다: 'I was wondering if you could …'(○), 'I was wondering if you can …'(덜 자연스러움). 또 would와 could의 차이도 알아 두세요. 'Would you …?'는 상대의 의지를, 'Could you …?'는 상대의 능력이나 가능성을 묻는 느낌이 있지만, 실제 요청에서는 거의 같은 정도로 공손합니다. 반대로 'Will you …?'는 더 직접적이고, 'Can you …?'는 친한 사이에서 씁니다. 마지막으로, 모든 문장에 완곡어를 넣으면 자신감이 없어 보일 수 있습니다. 요청과 반대처럼 상대의 체면이 걸린 부분에서만 완곡하게 말하세요.",
        },
      ],
      examples: [
        { en: "Would it be possible to extend the deadline?", ko: "마감을 연장하는 것이 가능할까요?", note: "공손한 요청" },
        { en: "I was wondering if you could send us a sample.", ko: "샘플을 보내 주실 수 있을까 해서요.", note: "과거진행 + could" },
        { en: "That might be a little difficult for us.", ko: "그건 저희에게 조금 어려울 수도 있습니다.", note: "완곡한 거절" },
        { en: "Perhaps we could look at other options.", ko: "어쩌면 다른 방안을 살펴볼 수도 있겠습니다.", note: "제안" },
        { en: "We'd prefer to pay in two instalments.", ko: "저희는 두 번에 나누어 지불하고 싶습니다.", note: "선호" },
        { en: "The price is slightly higher than we expected.", ko: "가격이 예상보다 약간 높네요.", note: "문제 축소" },
      ],
      mistakes: [
        { wrong: "I was wondering if you can help us.", right: "I was wondering if you could help us.", why: "과거진행형 뒤 시제 일치로 could." },
        { wrong: "Would it be possible extend the deadline?", right: "Would it be possible to extend the deadline?", why: "possible 뒤 to부정사." },
        { wrong: "Your price is too expensive.", right: "The price is a little higher than we expected.", why: "직접적 비판 대신 완곡하게, price는 high/low." },
      ],
      comparison: {
        title: "직접적 vs 완곡한 표현",
        headers: ["직접적", "완곡한"],
        rows: [
          { a: "That's too expensive.", b: "That's a little more than we expected." },
          { a: "No, we can't do that.", b: "I'm not sure that would work for us." },
          { a: "Send it today.", b: "Would it be possible to send it today?" },
          { a: "We want a discount.", b: "We were hoping for a small discount." },
        ],
        summary: "would/could/might + 완곡어 + 질문형 + 과거진행형으로 내용은 정확하게, 태도는 부드럽게.",
      },
    },
  ],
  pron: [
    {
      id: "tentative-intonation",
      level: "B2",
      title: "Tentative intonation",
      titleKo: "조심스러운 억양 (하강-상승과 망설임의 쉼)",
      sounds: [
        { symbol: "↘↗", label: "하강-상승: 열린 제안, 완곡한 반대" },
        { symbol: "↗", label: "상승: Yes/No 질문, 확인" },
        { symbol: "|", label: "짧은 쉼: 망설임, 신중함" },
        { symbol: "/kəd/ · /wəd/", label: "could, would의 약형" },
      ],
      mouth:
        "could와 would는 문장 중간에서 약형 /kəd/, /wəd/로 짧게 발음합니다. 입술을 둥글게 잠깐 모았다가 /ə/로 풀고, 끝의 /d/는 다음 소리에 흡수시킵니다. 하강-상승 억양에서는 강세 음절에서 목소리를 내렸다가 문장 끝에서 다시 살짝 올립니다. 입 모양보다 목소리의 높낮이 변화가 중요합니다.",
      voicing:
        "조심스러운 말투는 음량이 조금 낮고 속도가 조금 느립니다. 핵심 단어 앞에서 0.3초 정도 짧게 쉬면 신중하게 생각하고 있다는 인상을 줍니다. 그러나 너무 작게 말하면 자신감이 없어 보이므로, 숫자와 조건 같은 핵심 정보는 또렷하게 말합니다.",
      koreanDifficulty:
        "한국어는 존댓말 어미(-ㄹ 수도 있을 것 같습니다)로 공손함을 표현하지만, 영어는 단어 선택과 함께 억양이 큰 역할을 합니다. 한국어 화자가 'That might be difficult.'를 평평하게 끝까지 내려 말하면 공손한 단어를 써도 단정적이고 차갑게 들릴 수 있습니다. 반대로 모든 문장 끝을 올리면 질문처럼 들려 혼란을 줍니다.",
      stress:
        "완곡한 문장에서는 조동사가 아니라 핵심 내용어에 강세를 둡니다: 'We could LOOK at the PRICE.' 반대를 말할 때는 not sure의 SURE, a little의 LITtle에 약한 강세를 둡니다. 숫자는 항상 분명하게 강세를 둡니다: 'around EIGHTeen DOLlars'.",
      linking:
        "could_you → [쿠쥬], would_you → [우쥬], might_be → [마잇비], was_wondering → [워즈원더링], a_little → [어리틀] (미국식 t 플랩)처럼 이어서 말합니다.",
      intonation:
        "열린 제안과 완곡한 반대는 하강-상승으로 끝냅니다: 'Perhaps we could meet halfway ↘↗.' 'That might be difficult ↘↗.' 공손한 Yes/No 질문은 끝을 올립니다: 'Would it be possible ↗?' 합의를 확정할 때는 분명히 내려 자신감을 보입니다: 'So we've agreed on eighteen ↘.'",
      examples: [
        { word: "Perhaps we could meet halfway.", ipa: "/pəˈhæps wi kəd ˌmiːt ˌhɑːfˈweɪ/", ko: "서로 조금씩 양보하면 어떨까요." },
        { word: "That might be difficult.", ipa: "/ðæt ˈmaɪt bi ˈdɪfɪkəlt/", ko: "그건 어려울 수도 있어요." },
        { word: "Would it be possible?", ipa: "/wʊd ɪt bi ˈpɒsəbl/", ko: "가능할까요?" },
        { word: "Could you do a bit better?", ipa: "/kʊdʒu ˈduː ə bɪt ˈbetə/", ko: "조금 더 해 주실 수 있나요?" },
        { word: "I was wondering if …", ipa: "/aɪ wəz ˈwʌndərɪŋ ɪf/", ko: "~할 수 있을까 해서요" },
        { word: "I'm not sure about that.", ipa: "/aɪm ˌnɒt ˈʃʊər əˌbaʊt ðæt/", ko: "그건 잘 모르겠네요." },
        { word: "a little high", ipa: "/ə ˈlɪtl ˈhaɪ/", ko: "약간 높은" },
        { word: "slightly lower", ipa: "/ˈslaɪtli ˈləʊə/", ko: "약간 더 낮은" },
        { word: "provided that", ipa: "/prəˈvaɪdɪd ðæt/", ko: "~라는 조건으로" },
        { word: "negotiate", ipa: "/nɪˈɡəʊʃieɪt/", ko: "협상하다" },
        { word: "concession", ipa: "/kənˈseʃn/", ko: "양보" },
      ],
    },
  ],
  vocab: [
    {
      id: "negotiate", word: "negotiate", ko: "협상하다", ipa: "/nɪˈɡəʊʃieɪt/", pos: "verb", level: "B2",
      examples: [
        { en: "We negotiated a better price with the supplier.", ko: "우리는 공급업체와 더 나은 가격을 협상했다." },
        { en: "The two countries are negotiating a trade agreement.", ko: "두 나라는 무역 협정을 협상 중이다." },
      ],
      synonyms: ["bargain", "discuss terms"], antonyms: [], collocations: ["negotiate a deal", "negotiate with sb", "negotiate a contract", "negotiating table"],
      mistake: "negotiate with + 사람, negotiate + 대상(price/deal). 명사 negotiation.",
      usage: "합의에 이르기 위해 조건을 논의하는 것.",
    },
    {
      id: "concession", word: "concession", ko: "양보", ipa: "/kənˈseʃn/", pos: "noun", level: "B2",
      examples: [
        { en: "Both sides made concessions to reach an agreement.", ko: "양측은 합의에 이르기 위해 양보했다." },
        { en: "Free delivery was a big concession for a small company.", ko: "무료 배송은 작은 회사에게 큰 양보였다." },
      ],
      synonyms: ["compromise", "allowance"], antonyms: ["demand"], collocations: ["make a concession", "win concessions", "a major concession"],
      mistake: "동사 concede /kənˈsiːd/.",
      usage: "협상에서 상대를 위해 원래 입장에서 물러나는 것.",
    },
    {
      id: "counteroffer", word: "counteroffer", ko: "역제안", ipa: "/ˈkaʊntərɒfə/", pos: "noun", level: "B2",
      examples: [
        { en: "The seller rejected our offer and made a counteroffer.", ko: "판매자는 우리 제안을 거절하고 역제안을 했다." },
        { en: "Her employer made a counteroffer to stop her from leaving.", ko: "그녀의 고용주는 그녀가 떠나지 않도록 역제안을 했다." },
      ],
      synonyms: ["counterproposal"], antonyms: [], collocations: ["make a counteroffer", "accept a counteroffer"],
      mistake: "counter-offer, counter offer로도 씁니다.",
      usage: "상대의 제안에 대해 다른 조건으로 다시 하는 제안.",
    },
    {
      id: "deal-breaker", word: "deal-breaker", ko: "거래를 깨는 조건, 결정적 문제", ipa: "/ˈdiːl breɪkə/", pos: "noun", level: "B2",
      examples: [
        { en: "The long commute was a deal-breaker for me.", ko: "긴 통근 시간이 나에게는 결정적인 문제였다." },
        { en: "Is the price a deal-breaker, or is there room to negotiate?", ko: "가격이 절대 조건인가요, 아니면 협상의 여지가 있나요?" },
      ],
      synonyms: ["sticking point"], antonyms: [], collocations: ["a real deal-breaker", "not a deal-breaker"],
      mistake: "비격식적이므로 공식 문서에서는 a decisive issue 등을 씁니다.",
      usage: "그것 때문에 거래나 결정을 포기하게 되는 요소.", register: "비격식",
    },
    {
      id: "win-win", word: "win-win", ko: "모두에게 이로운", ipa: "/ˌwɪn ˈwɪn/", pos: "adjective / noun", level: "B2",
      examples: [
        { en: "The new schedule is a win-win for staff and customers.", ko: "새 일정은 직원과 고객 모두에게 이롭다." },
        { en: "We're looking for a win-win solution.", ko: "우리는 모두에게 이로운 해결책을 찾고 있다." },
      ],
      synonyms: ["mutually beneficial"], antonyms: ["zero-sum", "win-lose"], collocations: ["a win-win situation", "a win-win solution", "a win-win deal"],
      mistake: "하이픈을 넣어 win-win.",
      usage: "모든 당사자가 이득을 얻는 상황.",
    },
    {
      id: "leverage", word: "leverage", ko: "영향력, 협상력; 활용하다", ipa: "/ˈliːvərɪdʒ/", pos: "noun / verb", level: "B2",
      examples: [
        { en: "A competing offer gives you more leverage.", ko: "경쟁 제안이 있으면 협상력이 더 커진다." },
        { en: "The company leveraged its reputation to enter new markets.", ko: "그 회사는 명성을 활용해 새로운 시장에 진출했다." },
      ],
      synonyms: ["bargaining power", "influence"], antonyms: [], collocations: ["gain leverage", "have leverage over sb", "use sth as leverage"],
      mistake: "영국 /ˈliːvərɪdʒ/, 미국 /ˈlevərɪdʒ/.",
      usage: "협상에서 원하는 결과를 얻을 수 있게 해 주는 힘.",
    },
    {
      id: "clause", word: "clause", ko: "(계약서의) 조항; (문법) 절", ipa: "/klɔːz/", pos: "noun", level: "B2",
      examples: [
        { en: "There's a clause that allows us to cancel the contract.", ko: "계약을 해지할 수 있는 조항이 있다." },
        { en: "Please read clause 7 carefully.", ko: "7조를 주의 깊게 읽어 주세요." },
      ],
      synonyms: ["provision", "term"], antonyms: [], collocations: ["a cancellation clause", "a penalty clause", "include a clause"],
      mistake: "claws(발톱)와 발음이 같습니다.",
      usage: "계약서나 법률 문서의 개별 조항.",
    },
    {
      id: "terms", word: "terms", ko: "(계약·거래의) 조건", ipa: "/tɜːmz/", pos: "noun (plural)", level: "B2",
      examples: [
        { en: "We couldn't agree on the terms of the deal.", ko: "우리는 거래 조건에 합의하지 못했다." },
        { en: "Please read the terms and conditions before you buy.", ko: "구매 전에 이용 약관을 읽어 주세요." },
      ],
      synonyms: ["conditions", "provisions"], antonyms: [], collocations: ["terms and conditions", "payment terms", "agree terms", "on equal terms"],
      mistake: "조건은 복수 terms. 단수 term은 '기간, 학기, 용어'.",
      usage: "계약이나 합의의 구체적인 조건.",
    },
    {
      id: "binding", word: "binding", ko: "구속력이 있는", ipa: "/ˈbaɪndɪŋ/", pos: "adjective", level: "B2",
      examples: [
        { en: "A signed contract is legally binding.", ko: "서명된 계약은 법적 구속력이 있다." },
        { en: "The agreement is not binding until both sides sign it.", ko: "그 합의는 양측이 서명하기 전까지 구속력이 없다." },
      ],
      synonyms: ["obligatory", "enforceable"], antonyms: ["non-binding", "optional"], collocations: ["legally binding", "a binding agreement", "binding on sb"],
      mistake: "bound(구속된), bonding(유대)과 구별.",
      usage: "법적으로 지켜야 하는 의무가 생기는.",
    },
    {
      id: "fine-print", word: "fine print", ko: "(계약서의) 작은 글씨 조항", ipa: "/ˈfaɪn prɪnt/", pos: "noun", level: "B2",
      examples: [
        { en: "The extra charges were hidden in the fine print.", ko: "추가 요금은 작은 글씨 조항에 숨겨져 있었다." },
        { en: "Always read the fine print before signing.", ko: "서명하기 전에 항상 작은 글씨를 읽어라." },
      ],
      synonyms: ["small print (영)"], antonyms: [], collocations: ["read the fine print", "hidden in the fine print"],
      mistake: "미국 fine print, 영국 small print. 항상 the와 함께.",
      usage: "계약서에 작게 적힌, 놓치기 쉬운 중요한 조건.",
    },
    {
      id: "renegotiate", word: "renegotiate", ko: "재협상하다", ipa: "/ˌriːnɪˈɡəʊʃieɪt/", pos: "verb", level: "B2",
      examples: [
        { en: "The union wants to renegotiate the pay deal.", ko: "노조는 임금 협약을 재협상하길 원한다." },
        { en: "We renegotiated the loan to get a lower interest rate.", ko: "우리는 더 낮은 금리를 위해 대출을 재협상했다." },
      ],
      synonyms: ["revise", "rework"], antonyms: [], collocations: ["renegotiate a contract", "renegotiate the terms"],
      mistake: "명사 renegotiation.",
      usage: "이미 합의한 조건을 다시 협상하는 것.",
    },
    {
      id: "obligation", word: "obligation", ko: "의무", ipa: "/ˌɒblɪˈɡeɪʃn/", pos: "noun", level: "B2",
      examples: [
        { en: "You are under no obligation to buy anything.", ko: "당신은 아무것도 살 의무가 없습니다." },
        { en: "The company has a legal obligation to protect customer data.", ko: "회사는 고객 데이터를 보호할 법적 의무가 있다." },
      ],
      synonyms: ["duty", "responsibility"], antonyms: ["choice", "option"], collocations: ["a legal obligation", "under no obligation", "fulfil an obligation", "a moral obligation"],
      mistake: "형용사 obliged (be obliged to), obligatory.",
      usage: "법이나 약속 때문에 꼭 해야 하는 일.",
    },
  ],
};
