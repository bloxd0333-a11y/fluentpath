import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c1-u10";

const OPEDS =
  "(연습용 가상 칼럼 두 편)\nA. The sugar tax works. Let's extend it.\nWhen the UK introduced its Soft Drinks Industry Levy in April 2018, critics predicted disaster. Instead, many manufacturers cut the sugar in their drinks before the tax even began, and government figures showed that the average sugar content of drinks covered by the levy fell by almost 30 per cent between 2015 and 2018. Mexico, which introduced a tax of one peso per litre on sugary drinks in 2014, has also reported lower sales. The evidence is clear: when unhealthy products cost more, people buy less of them. It is time to apply the same logic to sweets, cakes and biscuits.\nB. Taxing food is not the answer\nSupporters of the sugar tax point proudly to falling sugar levels in soft drinks. But a reduction in sugar in one category of products does not prove that people are healthier, and obesity is influenced by many factors, from income and housing to sleep and exercise. Food taxes also fall hardest on poorer families, who spend a larger share of their income on food. Those who oppose further taxes are not, as some claim, 'defending the sugar industry'; they simply believe that education, better school meals and affordable fresh food would do more good. If we tax biscuits today, what will be next: bread? Cheese? Before extending the tax, we need stronger evidence that it actually improves health.";

export const c1u10: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Argument vocabulary", titleKo: "논증 어휘",
      objective: "주장을 분석하고 평가할 때 쓰는 어휘(premise, flawed, substantiate, undermine, implication, sweeping generalisation)를 익힙니다.",
      vocabIds: ["premise", "flawed", "substantiate", "undermine", "implication", "sweeping-generalisation"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:premise"], prompt: "The argument rests on the ___ that all customers want lower prices.",
          options: [
            { text: "premise", why: "정답. 논증의 전제." },
            { text: "premises", why: "premises는 주로 '건물, 구내'를 뜻합니다." },
            { text: "promise", why: "promise는 '약속'입니다. 주장이 바탕으로 삼는 '전제'는 철자가 비슷한 premise입니다." },
          ],
          answer: 0,
          feedback: fb("premise = 전제.", "The argument rests on the premise that …", "rest on / be based on the premise.", "a false premise", "잘못된 전제"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:flawed"], sentence: "The study was seriously ___: it only included 12 participants.",
          answers: ["flawed"], traps: { flaw: "형용사 flawed가 필요합니다.", flawless: "흠 없는 = 뜻이 반대입니다." },
          feedback: fb("flawed = 결함이 있는.", "The study was seriously flawed.", "a flawed argument / methodology.", "a fatal flaw", "치명적 결함"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:substantiate"], prompt: "'The writer fails to substantiate her claims' means she ___.",
          options: [
            { text: "doesn't provide evidence to support them", why: "정답." },
            { text: "doesn't make any claims", why: "주장은 했지만 근거가 없습니다." },
            { text: "changes her claims", why: "주장을 바꾼다는 뜻이 아닙니다. substantiate는 '실체(substance)를 주다', 곧 근거로 뒷받침한다는 말입니다." },
          ],
          answer: 0,
          feedback: fb("substantiate = 입증하다.", "The writer fails to substantiate her claims.", "unsubstantiated claims = 근거 없는 주장.", "unsubstantiated rumours", "근거 없는 소문"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:undermine"], sentence: "These new figures underline the minister's argument, showing it to be false.",
          answers: ["These new figures undermine the minister's argument, showing it to be false"],
          feedback: fb("undermine = 약화시키다, underline = 강조하다.", "These new figures undermine the minister's argument.", "철자가 비슷해 혼동 주의.", "undermine confidence", "신뢰를 약화시키다"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:implication"], sentence: "The ___ of the report is that the policy has failed, although it never says so directly.",
          answers: ["implication"], traps: { implicate: "명사 implication이 필요합니다.", implementation: "implementation은 '시행'입니다." },
          feedback: fb("implication = 함의, 암시.", "The implication is that the policy has failed.", "동사 imply.", "by implication", "함축적으로"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:sweeping-generalisation"], ko: "모든 십대가 게으르다고 말하는 것은 지나친 일반화이다.",
          words: ["Saying", "that", "all", "teenagers", "are", "lazy", "is", "a", "sweeping", "generalisation"], answers: ["Saying that all teenagers are lazy is a sweeping generalisation"],
          feedback: fb("sweeping generalisation = 지나친 일반화.", "Saying that all teenagers are lazy is a sweeping generalisation.", "미국 철자 generalization.", "make a generalisation", "일반화하다"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:premise", "vocab:flawed"], source: "그 주장은 잘못된 전제에 기반하고 있어서 결함이 있다.",
          answers: ["The argument is flawed because it is based on a false premise", "The argument is flawed because it rests on a false premise", "The argument is based on a false premise, so it is flawed", "The argument is flawed as it is based on a false premise", "The argument is flawed because it's based on a false premise"],
          feedback: fb("flawed + based on a false premise.", "The argument is flawed because it is based on a false premise.", "논증 비판의 기본 문장.", "a faulty premise", "잘못된 전제"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Stance and evaluation language", titleKo: "태도와 평가의 언어",
      objective: "필자가 중립적으로 보고하는지, 동의하는지, 거리를 두는지를 드러내는 언어(평가 형용사, so-called, 인용 부호, claim vs show, loaded words)를 식별하고 사용합니다.",
      grammarTopicId: "evaluative-language",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:evaluative-language"], prompt: "'The so-called experts were wrong again.' What does 'so-called' show?",
          options: [
            { text: "The writer doubts that they really are experts.", why: "정답. 거리 두기·비꼼." },
            { text: "The writer respects the experts.", why: "so-called는 '이른바'라며 의심하는 말입니다. 뒤의 wrong again도 존중과 반대입니다." },
            { text: "The experts are called 'so'.", why: "글자 그대로의 해석입니다." },
          ],
          answer: 0,
          feedback: fb("so-called = 이른바 (회의적).", "The so-called experts were wrong again.", "중립 용어 소개에도 쓰이나 흔히 비판적.", "the so-called 'miracle cure'", "이른바 '기적의 치료제'"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:evaluative-language"], sentence: "The company ___ that its products are eco-friendly, but it has provided no evidence.",
          answers: ["claims", "claimed", "insists", "maintains", "alleges"], traps: { shows: "show는 사실로 받아들인다는 뜻이라 뒤의 but과 맞지 않습니다.", proves: "prove는 입증되었다는 의미입니다." },
          feedback: fb("claim = 주장하다 (사실 여부 불확실).", "The company claims that its products are eco-friendly.", "show/demonstrate = 필자가 사실로 인정.", "allegedly", "주장된 바에 따르면"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:evaluative-language"], sentence: "The research clearly demonstrates that the drug might possibly help some patients.",
          answers: ["The research suggests that the drug might help some patients", "The research suggests that the drug may help some patients", "The research clearly demonstrates that the drug helps some patients", "The research indicates that the drug may help some patients"],
          feedback: fb("강한 동사(clearly demonstrates)와 약한 완곡(might possibly) 충돌.", "The research suggests that the drug may help some patients.", "확신 수준을 일치시키기.", "consistent stance", "일관된 태도"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:evaluative-language"], instruction: "Make the sentence neutral by replacing the loaded words 'mob' and 'stormed'.", source: "A mob of protesters stormed the town hall.",
          answers: ["A group of protesters entered the town hall", "A crowd of protesters entered the town hall", "A group of protesters went into the town hall", "A large group of protesters entered the town hall"],
          feedback: fb("loaded words → 중립어.", "A group of protesters entered the town hall.", "mob, stormed는 부정적 판단.", "loaded language", "편향된 언어"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:evaluative-language"], prompt: "Which sentence shows that the writer AGREES with the source?",
          options: [
            { text: "As Smith rightly points out, the costs have been underestimated.", why: "정답. rightly + points out = 동의." },
            { text: "Smith claims that the costs have been underestimated.", why: "claims는 중립 또는 거리 두기." },
            { text: "Smith alleges that the costs have been underestimated.", why: "alleges는 의심을 내포합니다." },
          ],
          answer: 0,
          feedback: fb("rightly / point out / show = 동의.", "As Smith rightly points out, …", "보고 동사가 필자의 태도를 드러냄.", "as X convincingly argues", "X가 설득력 있게 주장하듯"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:evaluative-language"], ko: "그 이른바 '개혁'은 실제로는 아무것도 바꾸지 않았다.",
          words: ["The", "so-called", "reforms", "have", "in", "fact", "changed", "nothing"], answers: ["The so-called reforms have in fact changed nothing"],
          feedback: fb("so-called + in fact = 비판적 평가.", "The so-called reforms have in fact changed nothing.", "in fact로 실제와 대조.", "in reality", "실제로는"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:evaluative-language"], source: "저자는 근거 없이 그 정책이 성공했다고 주장한다.",
          answers: ["The author claims, without evidence, that the policy has succeeded", "The author claims without evidence that the policy succeeded", "The author claims that the policy has been a success, without providing evidence", "Without any evidence, the author claims that the policy has succeeded", "The author claims, without evidence, that the policy was successful"],
          feedback: fb("claim + without evidence = 비판적 보고.", "The author claims, without evidence, that the policy has succeeded.", "삽입구로 평가 추가.", "without providing evidence", "근거를 제시하지 않고"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: sarcastic vs sincere tone", titleKo: "발음: 비꼬는 어조 vs 진심 어린 어조",
      objective: "같은 문장도 억양, 속도, 강세에 따라 진심(sincere) 또는 비꼼(sarcastic)으로 들린다는 것을 이해하고, 들을 때 화자의 진짜 의도를 파악합니다.",
      pronunciationId: "sarcasm-tone",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:sarcasm-tone"], prompt: "Which features often signal sarcasm in English?",
          options: [
            { text: "Slow, exaggerated stress, flat or over-dramatic pitch, sometimes a long drawn-out word", why: "정답." },
            { text: "Fast speech with natural, lively pitch", why: "보통 진심 어린 어조의 특징입니다." },
            { text: "Whispering every word", why: "비꼼의 일반적 신호가 아닙니다." },
          ],
          answer: 0,
          feedback: fb("비꼼 = 과장 또는 평탄함 + 느린 속도.", "Oh, GREAT. ➝ (flat, slow)", "문맥과 표정도 중요.", "deadpan", "무표정한 (어조)"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:sarcasm-tone", "speaking"],
          target: "That's great news! Congratulations!",
          feedback: fb("진심: 높고 넓은 음폭, 밝은 상승-하강.", "that's GREAT NEWS ↗↘ | congratuLAtions ↗↘", "목소리에 에너지를.", "I'm so happy for you!", "정말 잘됐다!"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:sarcasm-tone", "listening"],
          audio: "(after the train is cancelled for the third time) Oh, wonderful. Just what I needed.",
          options: ["The speaker is being sarcastic.", "The speaker is genuinely pleased.", "The speaker is asking a question."], answers: ["The speaker is being sarcastic."],
          feedback: fb("상황(세 번째 취소) + 과장된 칭찬 = 비꼼.", "Oh, WONderful. | Just what I NEEDed.", "말과 상황의 불일치.", "Just what I needed.", "딱 필요했던 거네 (비꼼)."),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:sarcasm-tone"], prompt: "Why should learners be careful when using sarcasm in English?",
          options: [
            { text: "Without the right tone and shared context, it can sound rude or be taken literally.", why: "정답." },
            { text: "Sarcasm is grammatically incorrect.", why: "반어는 문법과 관계가 없습니다. 말투와 상황이 전달되지 않으면 진심이나 무례로 들리는 것이 문제입니다." },
            { text: "English speakers never use sarcasm.", why: "특히 영국 영어에서 흔합니다." },
          ],
          answer: 0,
          feedback: fb("비꼼은 문맥 의존적.", "Oh, brilliant. (= terrible)", "글에서는 특히 오해가 쉬움.", "Are you being sarcastic?", "지금 비꼬는 거야?"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:sarcasm-tone", "speaking"],
          target: "Thank you so much for your help. I really appreciate it.",
          feedback: fb("진심: really와 appreciate에 자연스러운 강세, 따뜻한 하강.", "thank you SO MUCH for your HELP | i REALly apPREciate it ↘", "속도는 자연스럽게.", "I owe you one.", "신세 졌어."),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "choose", tags: ["pron:sarcasm-tone", "listening"],
          audio: "(sincere, warm) What a lovely surprise! I had no idea you were coming!",
          options: ["The speaker is genuinely happy.", "The speaker is annoyed.", "The speaker is bored."], answers: ["The speaker is genuinely happy."],
          feedback: fb("진심: 넓은 음폭, 빠르고 밝은 리듬.", "what a LOVEly surPRISE ↗↘", "에너지 있는 억양.", "What a nice surprise!", "깜짝 놀랐어, 반가워!"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Critique an argument", titleKo: "말하기: 주장 비평하기",
      objective: "다른 사람의 주장을 요약하고, 강점을 인정한 뒤, 전제·근거·논리의 약점을 공손하지만 명확하게 지적합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:premise"],
          target: "The argument rests on the premise that higher prices always reduce demand.",
          feedback: fb("전제 요약.", "the ARgument RESTS on the PREMise | that HIGHer PRICes ALways reDUCE deMAND", "rest on = ~에 기반하다.", "The writer assumes that …", "저자는 ~이라고 가정한다."),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:evaluative-language"],
          target: "Tutor: What's the main strength of Article A?", promptKo: "강점을 인정하세요 (One strength is … / The writer makes a good point about … / It is well supported by …).",
          requirements: [
            { pattern: "\\b(strength|good point|well supported|convincing|persuasive|makes a (fair|valid|strong) point)\\b", label: "강점 인정" },
          ],
          feedback: fb("공정하게 강점부터.", "One strength is that it uses real figures from the UK and Mexico.", "구체적 근거 언급.", "a valid point", "타당한 지적"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:flawed"],
          target: "Tutor: And its main weakness?", promptKo: "약점을 지적하세요 (However, it assumes … / The problem is that … / It doesn't prove that …).",
          requirements: [
            { pattern: "\\b(however|the problem is|doesn't (prove|show)|does not (prove|show)|assumes|weakness|flawed|fails to)\\b", label: "약점 지적" },
          ],
          feedback: fb("논리의 빈틈.", "However, it assumes that less sugar in drinks automatically means better health, which it doesn't prove.", "assume = 근거 없이 가정.", "jump to conclusions", "성급히 결론 내리다"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:slippery-slope"],
          target: "Tutor: What do you think of B's question 'If we tax biscuits today, what will be next: bread?'", promptKo: "이것이 어떤 오류인지 말하세요 (slippery slope / exaggeration / there's no evidence that …).",
          requirements: [
            { pattern: "\\b(slippery slope|exaggerat\\w*|no evidence|fallacy|doesn't follow|does not follow)\\b", label: "오류 식별" },
          ],
          feedback: fb("오류 이름 + 이유.", "That's a slippery slope argument: there's no evidence that a biscuit tax would lead to a tax on bread.", "lead to = ~으로 이어지다.", "It doesn't follow that …", "~라는 결론이 나오지 않는다."),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:evaluating-evidence"],
          target: "Tutor: So, which article is more convincing overall?", promptKo: "균형 잡힌 결론을 말하세요 (On balance, … / Overall, … / Although …, …).",
          requirements: [
            { pattern: "\\b(on balance|overall|all things considered|taking everything into account|although|while)\\b", label: "균형 잡힌 결론" },
          ],
          feedback: fb("On balance + 이유.", "On balance, I find A more convincing because it uses evidence, although B raises fair points about fairness.", "although로 양보.", "On balance, …", "모든 것을 고려하면, …"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Logical fallacies", titleKo: "논리적 오류",
      objective: "논증의 흔한 오류(fallacy, straw man, slippery slope, ad hominem, anecdotal evidence, cherry-pick)를 영어로 식별하고 설명합니다.",
      vocabIds: ["fallacy", "straw-man", "slippery-slope", "ad-hominem", "anecdotal", "cherry-pick"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:ad-hominem"], prompt: "'We shouldn't listen to his views on climate change: he can't even keep his garden tidy.' This is ___.",
          options: [
            { text: "an ad hominem attack", why: "정답. 주장 대신 사람을 공격." },
            { text: "a strong argument", why: "정원 관리는 기후 변화 의견과 관계가 없습니다. 주장 대신 사람을 공격하면 ad hominem입니다." },
            { text: "a statistic", why: "수치가 전혀 없습니다. 주장 대신 사람을 공격하면 ad hominem입니다." },
          ],
          answer: 0,
          feedback: fb("ad hominem = 인신공격 오류.", "attacking the person instead of the argument", "라틴어 '사람에게'.", "a personal attack", "인신공격"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:anecdotal"], sentence: "'My grandfather smoked and lived to 95' is only ___ evidence.",
          answers: ["anecdotal"], traps: { anecdote: "형용사 anecdotal이 필요합니다.", antidotal: "antidote(해독제)와 혼동하지 마세요." },
          feedback: fb("anecdotal evidence = 일화적 증거.", "That's only anecdotal evidence.", "개인 사례는 일반화할 수 없음.", "an anecdote", "일화"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:straw-man"], prompt: "A: 'We should reduce the defence budget slightly.' B: 'So you want to leave the country completely defenceless?' B is using ___.",
          options: [
            { text: "a straw man", why: "정답. 상대 주장을 왜곡해 공격." },
            { text: "a fair summary", why: "slightly를 completely로 왜곡했습니다." },
            { text: "anecdotal evidence", why: "자기 경험담을 근거로 든 것이 아닙니다. '조금 줄이자'를 '모두 없애자'로 과장해 공격하는 straw man입니다." },
          ],
          answer: 0,
          feedback: fb("straw man = 허수아비 공격.", "misrepresenting someone's argument to make it easier to attack", "과장된 버전을 반박.", "That's not what I said.", "제가 한 말은 그게 아닙니다."),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:cherry-pick"], sentence: "The report cherry-picks only the data who supports its conclusion.",
          answers: ["The report cherry-picks only the data that supports its conclusion", "The report cherry-picks only the data which supports its conclusion", "The report cherry-picks only the data that support its conclusion"],
          feedback: fb("사물 선행사 → that/which.", "The report cherry-picks only the data that supports its conclusion.", "cherry-pick = 유리한 것만 골라내다.", "selective use of data", "자료의 선택적 사용"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:slippery-slope"], sentence: "'If we allow phones in class, soon students will be watching films all day.' This is a slippery ___ argument.",
          answers: ["slope"], traps: { road: "고정 표현은 slippery slope입니다.", hill: "slippery slope입니다." },
          feedback: fb("slippery slope = 미끄러운 비탈길 오류.", "a slippery slope argument", "근거 없는 연쇄 결과 가정.", "the thin end of the wedge", "사태의 시작 (영국 관용어)"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:fallacy"], ko: "많은 사람이 믿는다고 해서 그것이 사실이라는 것은 오류이다.",
          words: ["It", "is", "a", "fallacy", "that", "something", "is", "true", "because", "many", "people", "believe", "it"], answers: ["It is a fallacy that something is true because many people believe it"],
          feedback: fb("fallacy = 오류, 잘못된 믿음.", "It is a fallacy that something is true because many people believe it.", "bandwagon fallacy(군중 호소).", "a common fallacy", "흔한 오류"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:cherry-pick", "vocab:anecdotal"], source: "그 기사는 일화적 증거에 의존하고 유리한 수치만 골라냈다.",
          answers: ["The article relies on anecdotal evidence and cherry-picks favourable figures", "The article relies on anecdotal evidence and cherry-picks favorable figures", "The article relied on anecdotal evidence and cherry-picked favourable figures", "The article relies on anecdotal evidence and cherry-picks the figures that suit it", "The article relies on anecdotal evidence and only cherry-picks favourable figures"],
          feedback: fb("rely on + cherry-pick.", "The article relies on anecdotal evidence and cherry-picks favourable figures.", "비판적 서평의 전형 문장.", "rely heavily on", "~에 크게 의존하다"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Inferring meaning", titleKo: "의미 추론하기",
      objective: "글에서 직접 말하지 않은 내용을 추론할 때 쓰는 구조(imply vs infer, It can be inferred that, The writer suggests/implies, must/can't + have p.p.)를 정확히 사용합니다.",
      grammarTopicId: "inference-language",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:inference-language"], prompt: "Choose the correct verbs: The writer ___ that the policy failed, and readers ___ that she disapproves of it.",
          options: [
            { text: "implies / infer", why: "정답. 필자는 imply(암시), 독자는 infer(추론)." },
            { text: "infers / imply", why: "둘이 바뀌었습니다. 글쓴이는 넌지시 말하고(imply), 독자는 읽고 추론합니다(infer)." },
            { text: "infers / infer", why: "필자는 imply합니다." },
          ],
          answer: 0,
          feedback: fb("imply = 말하는 사람, infer = 듣는 사람.", "The writer implies …; readers infer …", "가장 흔한 혼동 쌍.", "What are you implying?", "무슨 뜻으로 하는 말이야?"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:inference-language"], sentence: "It can be ___ from the text that the writer has children.",
          answers: ["inferred", "concluded", "deduced", "assumed"], traps: { implied: "It can be implied는 부자연스럽습니다. 독자가 추론하는 것이므로 inferred.", infer: "수동태이므로 과거분사입니다." },
          feedback: fb("It can be inferred that … = ~라고 추론할 수 있다.", "It can be inferred from the text that …", "독해 문제의 정형.", "It can be deduced that …", "~라고 추론할 수 있다."),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:inference-language"], sentence: "The writer must has visited the place, because the description is so detailed.",
          answers: ["The writer must have visited the place, because the description is so detailed", "The writer must have visited the place because the description is so detailed"],
          feedback: fb("must have + p.p. = ~했음에 틀림없다.", "The writer must have visited the place.", "과거 추론.", "can't have known", "알았을 리 없다"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:inference-language"], instruction: "Rewrite using 'The writer seems to …'.", source: "It appears that the writer is unhappy with the decision.",
          answers: ["The writer seems to be unhappy with the decision"],
          feedback: fb("It appears that S + V → S seems to + V.", "The writer seems to be unhappy with the decision.", "추론의 완곡 표현.", "appear to be", "~인 것 같다"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:inference-language"], prompt: "'Not everyone was thrilled with the new manager.' What can you infer?",
          options: [
            { text: "Some people were unhappy with the new manager.", why: "정답. 완곡한 부정 표현." },
            { text: "Everyone loved the new manager.", why: "Not everyone은 '모두가 ~한 것은 아니다'라서 일부는 좋아하지 않았다는 뜻입니다." },
            { text: "Nobody met the new manager.", why: "만났는지는 이 문장으로 알 수 없습니다. not everyone was thrilled에서 불만인 사람이 있었음을 짐작합니다." },
          ],
          answer: 0,
          feedback: fb("understatement 해석.", "Not everyone was thrilled … = 일부는 불만.", "영어의 완곡 어법.", "not exactly happy", "그다지 기쁘지 않은"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:inference-language"], ko: "필자의 어조로 보아 그가 그 계획을 반대한다는 것을 알 수 있다.",
          words: ["The", "writer's", "tone", "suggests", "that", "he", "is", "against", "the", "plan"], answers: ["The writer's tone suggests that he is against the plan"],
          feedback: fb("X suggests that … = X로 보아 ~임을 알 수 있다.", "The writer's tone suggests that he is against the plan.", "사물 주어 + suggest.", "His silence suggested that …", "그의 침묵은 ~을 시사했다."),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:inference-language"], source: "그 글로부터 저자가 그 결정에 동의하지 않는다고 추론할 수 있다.",
          answers: ["It can be inferred from the text that the author disagrees with the decision", "We can infer from the text that the author disagrees with the decision", "It can be inferred from the text that the author does not agree with the decision", "From the text, it can be inferred that the author disagrees with the decision", "We can infer from the text that the author doesn't agree with the decision"],
          feedback: fb("It can be inferred / We can infer.", "It can be inferred from the text that the author disagrees with the decision.", "infer from + 출처.", "infer from", "~에서 추론하다"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: two opposing op-eds", titleKo: "읽기: 상반된 두 칼럼",
      objective: "설탕세에 대한 연습용 가상 찬반 칼럼 두 편을 읽고, 각 글의 근거, 전제, 논리적 오류를 비교·평가합니다. 영국과 멕시코의 설탕세 관련 수치는 실제 사실입니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: OPEDS, question: "What evidence does Article A use?",
          options: [
            { text: "Falling sugar content in UK drinks and lower sales in Mexico", why: "정답." },
            { text: "Personal stories from parents", why: "일화는 쓰지 않았습니다." },
            { text: "Opinions of celebrities", why: "유명인은 나오지 않습니다. A의 근거는 fell by almost 30 per cent와 멕시코의 lower sales입니다." },
          ],
          answer: 0,
          feedback: fb("근거 파악.", "the average sugar content … fell by almost 30 per cent … Mexico … has also reported lower sales", "two sources of evidence.", "cite evidence", "근거를 인용하다"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:evaluating-evidence"], passage: OPEDS, question: "What is B's main criticism of A's evidence?",
          options: [
            { text: "Less sugar in drinks does not prove people are healthier.", why: "정답. 결과 지표와 목표의 차이." },
            { text: "The figures are invented.", why: "수치 자체를 부정하지 않습니다." },
            { text: "Mexico has no sugar tax.", why: "멕시코는 2014년에 세금을 도입했습니다. B의 비판은 does not prove that people are healthier입니다." },
          ],
          answer: 0,
          feedback: fb("증거 평가: 측정한 것 vs 주장하는 것.", "a reduction in sugar in one category of products does not prove that people are healthier", "does not prove = 입증하지 못한다.", "a proxy measure", "대리 지표"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:sweeping-generalisation"], passage: OPEDS, question: "Which statement in Article A is the biggest generalisation?",
          options: [
            { text: "'when unhealthy products cost more, people buy less of them'", why: "정답. 음료 사례를 모든 제품으로 일반화." },
            { text: "'the UK introduced its Soft Drinks Industry Levy in April 2018'", why: "날짜로 확인할 수 있는 사실입니다. 일반화는 모든 제품과 모든 사람에게 넓혀 말하는 문장입니다." },
            { text: "'Mexico … has also reported lower sales'", why: "한 나라의 구체적인 사례입니다. 일반화는 모든 제품과 모든 사람에게 넓혀 말하는 문장입니다." },
          ],
          answer: 0,
          feedback: fb("일반화 식별.", "The evidence is clear: when unhealthy products cost more, people buy less of them.", "The evidence is clear는 과신의 신호.", "overstate", "과장하다"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:straw-man"], passage: OPEDS, question: "In Article B, what does the writer reject with 'not, as some claim, \"defending the sugar industry\"'?",
          options: [
            { text: "A straw-man description of opponents of the tax", why: "정답. 상대의 왜곡된 묘사를 반박." },
            { text: "The sugar industry's profits", why: "이익 이야기가 아닙니다. as some claim은 반대파를 '설탕 업계 편'으로 왜곡한 말을 물리칩니다." },
            { text: "Education programmes", why: "교육은 B가 더 낫다고 지지하는 방법입니다. 물리치는 것은 반대파를 왜곡한 설명입니다." },
          ],
          answer: 0,
          feedback: fb("as some claim + 인용 부호 = 거리 두기.", "Those who oppose further taxes are not, as some claim, 'defending the sugar industry'", "상대의 프레임 거부.", "as some claim", "일부가 주장하듯"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:slippery-slope"], passage: OPEDS, question: "Which fallacy appears in Article B?",
          options: [
            { text: "A slippery slope: 'If we tax biscuits today, what will be next: bread? Cheese?'", why: "정답." },
            { text: "An ad hominem attack on Mexican officials", why: "멕시코 공무원을 공격한 부분은 없습니다. 비스킷 다음은 빵, 치즈라며 끝없이 번진다는 논리를 찾으세요." },
            { text: "No fallacy at all", why: "slippery slope가 있습니다." },
          ],
          answer: 0,
          feedback: fb("근거 없는 연쇄 가정.", "If we tax biscuits today, what will be next: bread? Cheese?", "수사 의문문 + 오류.", "a slippery slope", "미끄러운 비탈길"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "grammar:inference-language"], passage: OPEDS, question: "What can be inferred about B's view of poorer families?",
          options: [
            { text: "B believes food taxes are unfair to them.", why: "정답." },
            { text: "B thinks they should pay more tax.", why: "세금이 가난한 가정에 가장 무겁다(fall hardest on)고 비판했으므로 반대입니다." },
            { text: "B does not mention them.", why: "poorer families를 직접 말합니다. Food taxes also fall hardest on 뒤를 보세요." },
          ],
          answer: 0,
          feedback: fb("추론: fall hardest on = 가장 큰 타격.", "Food taxes also fall hardest on poorer families", "regressive tax = 역진세.", "a regressive tax", "역진세"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: a critical review", titleKo: "듣기: 비평적 서평",
      objective: "연습용 가상 팟캐스트에서 진행자가 한 자기계발서를 비평하는 것을 듣고, 칭찬과 비판, 증거 평가 표현을 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "grammar:evaluative-language"],
          audio: "(practice scenario) Host: The book is beautifully written, and I can see why it became a bestseller.",
          options: ["The host praises the writing style.", "The host criticises the writing style.", "The host hasn't read the book."], answers: ["The host praises the writing style."],
          feedback: fb("평가 부사·형용사.", "The book is beautifully written", "강점 먼저.", "a page-turner", "손에서 놓을 수 없는 책"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "vocab:anecdotal"],
          audio: "However, most of its evidence is anecdotal.",
          answers: ["However, most of its evidence is anecdotal.", "However, most of its evidence is anecdotal", "However most of its evidence is anecdotal"],
          feedback: fb("However = 비판 시작.", "HOWever | MOST of its EVidence is anecDOtal", "anecdotal 강세 -DO-.", "anecdotal", "일화적인"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:evaluating-evidence"],
          audio: "The author claims that waking up at five a.m. made her successful, but of course, correlation doesn't mean causation.",
          options: ["Early rising may not be the cause of her success.", "Early rising definitely caused her success.", "The author wakes up late."], answers: ["Early rising may not be the cause of her success."],
          feedback: fb("상관관계 ≠ 인과관계.", "correlation doesn't mean causation", "다른 원인 가능성.", "Correlation does not imply causation.", "상관관계가 인과관계를 의미하지는 않는다."),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:cherry-pick"],
          audio: "She also cherry-picks examples of famous people who fit her theory.",
          answers: ["She also cherry-picks examples of famous people who fit her theory.", "She also cherry-picks examples of famous people who fit her theory", "She also cherry picks examples of famous people who fit her theory"],
          feedback: fb("cherry-pick = 유리한 사례만.", "she ALso CHERry-picks exAMples of FAmous PEOple", "survivorship bias와 연결.", "survivorship bias", "생존자 편향"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "pron:sarcasm-tone"],
          audio: "Host: (slowly, flatly) Oh yes, because every successful person gets up at five. Obviously.",
          options: ["The host is being sarcastic and doesn't believe it.", "The host sincerely agrees.", "The host is asking a real question."], answers: ["The host is being sarcastic and doesn't believe it."],
          feedback: fb("평탄한 어조 + Obviously = 비꼼.", "oh YES | because EVery … | OBviously ➝", "과장된 일반화를 조롱.", "Yeah, right.", "퍽이나 (비꼼)."),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:evaluating-evidence"],
          target: "Friend: Should I read that book?", promptKo: "강점과 약점을 모두 언급하며 조언하세요 (It's well written, but … / The evidence is weak, so …).",
          requirements: [
            { pattern: "\\b(but|however|although|though)\\b", label: "균형" },
            { pattern: "\\b(evidence|anecdotal|proof|research|claims)\\b", label: "근거 평가" },
          ],
          feedback: fb("균형 잡힌 추천.", "It's well written, but the evidence is mostly anecdotal, so don't take it too seriously.", "take something with a pinch of salt.", "Take it with a pinch of salt.", "그대로 믿지는 마."),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a critical response", titleKo: "쓰기: 비평적 응답문",
      objective: "칼럼 B에 대한 비평적 응답문을 씁니다. 글의 주장을 공정하게 요약하고, 강점을 인정하고, 근거와 논리의 약점(오류 포함)을 지적한 뒤, 균형 잡힌 결론을 냅니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:evaluative-language"], prompt: "Which sentence fairly summarises Article B before critiquing it?",
          options: [
            { text: "The writer argues that food taxes are unfair and that other measures would be more effective.", why: "정답. 중립적이고 정확한 요약." },
            { text: "The writer foolishly defends sugar companies.", why: "왜곡(straw man)과 감정적 평가입니다." },
            { text: "The writer is clearly right about everything.", why: "요약이 아니라 평가입니다." },
          ],
          answer: 0,
          feedback: fb("비평 전 공정한 요약.", "The writer argues that …", "중립 보고 동사 argue.", "The writer contends that …", "저자는 ~라고 주장한다."),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:evaluating-evidence"], instruction: "Make the criticism more academic, beginning 'This claim is not supported by'.", source: "There's no proof for this.",
          answers: ["This claim is not supported by any evidence", "This claim is not supported by evidence", "This claim is not supported by any data", "This claim is not supported by any proof"],
          feedback: fb("비격식 → 학술적 비판.", "This claim is not supported by any evidence.", "수동 + 중립 어조.", "unsupported by evidence", "근거가 없는"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:evaluative-language", "grammar:evaluating-evidence", "vocab:slippery-slope"],
          prompt: "Write a critical response (150–190 words) to Article B ('Taxing food is not the answer').",
          promptKo: "칼럼 B에 대한 비평적 응답문을 150~190단어로 쓰세요. 중립 보고 동사로 요약(argues / claims / contends), 강점 인정(makes a valid point / rightly), 약점 지적(However / fails to / does not provide), 논리적 오류 1개 이상 명명(slippery slope / straw man / anecdotal / generalisation), 결론 표지(On balance / Overall)를 넣으세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\b(argues|claims|contends|maintains|suggests)\\b", label: "중립 보고 동사" },
            { pattern: "\\b(valid point|rightly|fair point|strength|convincing)\\b", label: "강점 인정" },
            { pattern: "\\b(however|fails to|does not (provide|offer|prove)|doesn't (provide|prove))\\b", label: "약점 지적" },
            { pattern: "\\b(slippery slope|straw man|anecdotal|generali[sz]ation|ad hominem|cherry-pick\\w*)\\b", label: "오류 명명" },
            { pattern: "\\b(on balance|overall|all things considered)\\b", label: "결론" },
          ],
          sample: "In 'Taxing food is not the answer', the writer argues that extending the sugar tax would be unfair and that education and affordable fresh food would do more to improve health.\nThe article makes a valid point when it notes that a fall in sugar levels in drinks does not, on its own, prove that people are healthier. The writer also rightly highlights that food taxes take a larger share of poorer families' income, an issue that supporters of the tax must address.\nHowever, the article has several weaknesses. Firstly, it fails to provide any evidence that the alternatives it proposes would be more effective. Secondly, its claim that obesity has many causes, while true, does not show that a tax cannot be one useful part of the solution. Finally, the question 'If we tax biscuits today, what will be next: bread?' is a slippery slope argument; there is no reason to believe that a tax on sweets would lead to taxes on basic foods.\nOn balance, the writer raises important concerns about fairness, but the argument would be far stronger if it were supported by evidence rather than rhetoric.",
          feedback: fb("요약 → 강점 → 약점(오류) → 결론.", "On balance, the writer raises important concerns, but the argument would be stronger if it were supported by evidence.", "가정법 if it were로 제안.", "rather than rhetoric", "수사 대신"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Evaluating evidence", titleKo: "증거 평가하기",
      objective: "증거의 강도와 한계를 평가하는 표현(The evidence is (in)conclusive, robust, limited / The sample is small / correlation vs causation / This does not necessarily mean …)을 정확히 사용합니다.",
      grammarTopicId: "evaluating-evidence",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:evaluating-evidence"], prompt: "Which sentence correctly describes weak evidence?",
          options: [
            { text: "The evidence is inconclusive because the sample was very small.", why: "정답." },
            { text: "The evidence is robust because only five people took part.", why: "5명은 강력한 근거가 아닙니다." },
            { text: "The evidence is conclusive, although nobody has tested it.", why: "conclusive는 '결정적인'입니다. 검증하지 않은 증거가 결정적일 수는 없으니 inconclusive가 맞습니다." },
          ],
          answer: 0,
          feedback: fb("inconclusive = 결정적이지 않은.", "The evidence is inconclusive because the sample was very small.", "robust = 견고한.", "robust evidence", "강력한 증거"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:evaluating-evidence"], sentence: "Just because two things happen together, it does not ___ mean that one causes the other.",
          answers: ["necessarily"], traps: { necessary: "부사 necessarily가 필요합니다.", needly: "존재하지 않는 단어입니다." },
          feedback: fb("does not necessarily mean = 반드시 ~인 것은 아니다.", "It does not necessarily mean that one causes the other.", "부분 부정.", "not necessarily", "반드시 그렇지는 않다"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:evaluating-evidence"], sentence: "The results are based on a sample of only 20 people, so it should be generalised to the whole population.",
          answers: ["The results are based on a sample of only 20 people, so they should not be generalised to the whole population", "The results are based on a sample of only 20 people, so they cannot be generalised to the whole population", "The results are based on a sample of only 20 people, so they should not be generalized to the whole population"],
          feedback: fb("논리 + 대명사 일치 (results → they).", "… so they should not be generalised to the whole population.", "small sample → 일반화 불가.", "a representative sample", "대표성 있는 표본"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:evaluating-evidence"], instruction: "Make the claim more cautious using 'There is some evidence to suggest that'.", source: "Green tea prevents cancer.",
          answers: ["There is some evidence to suggest that green tea may help prevent cancer", "There is some evidence to suggest that green tea may prevent cancer", "There is some evidence to suggest that green tea can help prevent cancer", "There is some evidence to suggest that green tea might help prevent cancer"],
          feedback: fb("과장된 주장 → 완곡.", "There is some evidence to suggest that green tea may help prevent cancer.", "may help로 이중 완화.", "There is little evidence that …", "~라는 증거는 거의 없다."),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:evaluating-evidence"], prompt: "'Ice cream sales and drowning both rise in summer.' What's the best evaluation?",
          options: [
            { text: "Both are probably linked to a third factor: hot weather.", why: "정답. 교란 변수." },
            { text: "Ice cream causes drowning.", why: "상관관계를 인과로 오해." },
            { text: "Drowning makes people buy ice cream.", why: "역시 인과 오해입니다." },
          ],
          answer: 0,
          feedback: fb("confounding factor = 교란 변수.", "Both are probably linked to a third factor: hot weather.", "상관 ≠ 인과의 고전적 예.", "a third variable", "제3의 변수"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:evaluating-evidence"], ko: "이 결과는 더 큰 연구로 확인될 필요가 있다.",
          words: ["These", "findings", "need", "to", "be", "confirmed", "by", "larger", "studies"], answers: ["These findings need to be confirmed by larger studies"],
          feedback: fb("need to be + p.p.", "These findings need to be confirmed by larger studies.", "한계 + 후속 연구 제안.", "further research is needed", "추가 연구가 필요하다"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:evaluating-evidence"], source: "그 연구는 흥미롭지만 결정적이지는 않으며, 표본이 대표성이 없다.",
          answers: ["The study is interesting but inconclusive, and the sample is not representative", "The study is interesting but not conclusive, and the sample is not representative", "The study is interesting but inconclusive, and the sample isn't representative", "The research is interesting but inconclusive, and the sample is not representative", "Although the study is interesting, it is inconclusive, and the sample is not representative"],
          feedback: fb("interesting but inconclusive.", "The study is interesting but inconclusive, and the sample is not representative.", "강점 + 한계 두 개.", "unrepresentative", "대표성이 없는"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 10 exam", titleKo: "10단원 시험",
      objective: "C1 10단원의 논증 어휘, 논리적 오류, 평가 언어, 추론 표현, 증거 평가, 비꼼과 진심의 어조, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["vocab:undermine"], prompt: "The scandal seriously ___ public trust in the government.",
          options: [
            { text: "undermined", why: "정답. 약화시켰다." },
            { text: "underlined", why: "underlined는 '밑줄을 치다, 강조하다'입니다. 신뢰를 서서히 무너뜨리는 것은 undermined입니다." },
            { text: "underwent", why: "underwent는 '겪다'입니다. 신뢰를 서서히 무너뜨리는 것은 undermined입니다." },
          ],
          answer: 0,
          feedback: fb("undermine trust.", "The scandal seriously undermined public trust.", "under- 동사 구별.", "undermine confidence", "신뢰를 무너뜨리다"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:substantiate"], sentence: "The newspaper printed the story without any attempt to ___ it.",
          answers: ["substantiate", "verify", "confirm", "check"], traps: { substance: "명사입니다. to 뒤에는 동사가 필요합니다.", substantial: "형용사입니다." },
          feedback: fb("substantiate = 입증하다.", "without any attempt to substantiate it", "unsubstantiated = 근거 없는.", "verify a claim", "주장을 검증하다"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:inference-language"], sentence: "From his tone, I implied that he was angry.",
          answers: ["From his tone, I inferred that he was angry", "From his tone, I could tell that he was angry", "From his tone, I concluded that he was angry"],
          feedback: fb("듣는 사람은 infer.", "From his tone, I inferred that he was angry.", "He implied … / I inferred ….", "read between the lines", "행간을 읽다"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["vocab:cherry-pick"], prompt: "A report includes only the three months when sales rose and ignores the nine months when they fell. This is ___.",
          options: [
            { text: "cherry-picking", why: "정답." },
            { text: "an ad hominem attack", why: "사람 공격이 아닙니다." },
            { text: "a fair summary", why: "불리한 자료를 숨겼습니다." },
          ],
          answer: 0,
          feedback: fb("선택적 자료 사용.", "The report cherry-picks the three good months.", "전체 그림 왜곡.", "the full picture", "전체 그림"),
        },
        {
          id: `${U}-ex-e5`, type: "fill", tags: ["grammar:evaluating-evidence"], sentence: "The evidence for the theory is far from ___; more research is needed.",
          answers: ["conclusive", "clear", "certain", "convincing"], traps: { conclusion: "형용사가 필요합니다.", inconclusive: "far from inconclusive는 뜻이 반대가 됩니다." },
          feedback: fb("far from conclusive = 전혀 결정적이지 않은.", "The evidence is far from conclusive.", "far from = 결코 ~이 아닌.", "far from perfect", "완벽과는 거리가 먼"),
        },
        {
          id: `${U}-ex-e6`, type: "read", tags: ["reading", "grammar:evaluative-language"], passage: OPEDS, question: "Which phrase in Article A shows the writer is very confident?",
          options: [
            { text: "'The evidence is clear'", why: "정답. 강한 확신 표현." },
            { text: "'critics predicted disaster'", why: "비판자의 예측을 보고합니다." },
            { text: "'has also reported lower sales'", why: "has reported는 사실을 전할 뿐입니다. 확신은 The evidence is clear에서 드러납니다." },
          ],
          answer: 0,
          feedback: fb("확신 표현 식별.", "The evidence is clear: …", "비판적 독자는 과신을 경계.", "It is beyond doubt that …", "~은 의심의 여지가 없다."),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:sarcasm-tone"],
          audio: "(flat, slow) Oh, brilliant. The printer's broken again.",
          options: ["The speaker is annoyed and being sarcastic.", "The speaker is delighted.", "The speaker fixed the printer."], answers: ["The speaker is annoyed and being sarcastic."],
          feedback: fb("평탄한 어조 + 부정적 상황.", "oh, BRILliant ➝", "말과 상황 불일치.", "Just my luck.", "역시 내 운이 그렇지."),
        },
        {
          id: `${U}-ex-e8`, type: "transform", tags: ["vocab:ad-hominem"], instruction: "Rewrite as a fair criticism of the argument (not the person), beginning 'Her argument'.", source: "She's too young to know anything about pensions.",
          answers: ["Her argument does not take into account the long-term costs of pensions", "Her argument is not supported by any evidence", "Her argument does not consider the long-term costs", "Her argument fails to consider the long-term costs of pensions", "Her argument lacks evidence"],
          feedback: fb("사람 → 주장 비판.", "Her argument does not take into account the long-term costs.", "ad hominem 피하기.", "take into account", "고려하다"),
        },
        {
          id: `${U}-ex-e9`, type: "mcq", tags: ["grammar:evaluating-evidence"], prompt: "Which sentence avoids confusing correlation with causation?",
          options: [
            { text: "Countries with more doctors tend to have longer life expectancy, although other factors may explain this.", why: "정답." },
            { text: "More doctors cause longer life, so we should hire more.", why: "함께 나타난다고 원인으로 단정했습니다. tend to와 other factors may explain으로 가능성을 남기세요." },
            { text: "Longer life causes more doctors.", why: "방향만 뒤집었을 뿐 여전히 원인으로 단정합니다. 다른 요인의 가능성을 남겨야 합니다." },
          ],
          answer: 0,
          feedback: fb("tend to + 다른 요인 언급.", "… although other factors may explain this.", "신중한 해석.", "tend to", "~하는 경향이 있다"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["vocab:anecdotal", "grammar:evaluating-evidence"], source: "그 주장은 일화적 증거에 기반하므로 반드시 사실이라고 할 수는 없다.",
          answers: ["The claim is based on anecdotal evidence, so it is not necessarily true", "The claim is based on anecdotal evidence, so it isn't necessarily true", "Since the claim is based on anecdotal evidence, it is not necessarily true", "The claim is based on anecdotal evidence, so it cannot necessarily be considered true", "The claim relies on anecdotal evidence, so it is not necessarily true"],
          feedback: fb("based on anecdotal evidence + not necessarily.", "The claim is based on anecdotal evidence, so it is not necessarily true.", "부분 부정.", "not necessarily true", "반드시 사실은 아닌"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "evaluative-language",
      level: "C1",
      title: "Stance and evaluation language",
      titleKo: "태도와 평가의 언어 (비판적 읽기)",
      concept:
        "글쓴이는 사실을 보고하는 것처럼 보이면서도 단어 선택으로 자신의 태도를 드러냅니다. 보고 동사(show vs claim vs allege), 평가 형용사·부사(rightly, misleading, so-called), 인용 부호(scare quotes), 감정이 실린 어휘(loaded words: mob, regime, slashed)가 대표적입니다. 비판적 독자는 이런 신호를 읽어 내고, 비판적 필자는 이를 의도적이고 일관되게 사용합니다.",
      structure: {
        formulas: [
          "동의: X shows/demonstrates/rightly points out that …",
          "중립: X states/argues/suggests that …",
          "거리 두기·의심: X claims/alleges/insists that … / the so-called …",
          "인용 부호로 거리 두기: the 'reforms' / so-called 'experts'",
          "loaded vs neutral: mob ↔ crowd, regime ↔ government, slash ↔ reduce",
        ],
        parts: [
          { label: "reporting verbs", ko: "보고 동사의 강도" },
          { label: "evaluative adverbs", ko: "rightly, wrongly, convincingly, misleadingly" },
          { label: "scare quotes", ko: "인용 부호로 회의 표시" },
          { label: "loaded words", ko: "감정이 실린 어휘" },
        ],
        wordOrder: "평가 부사는 보고 동사 앞이나 As 구문에 넣습니다: 'As Smith rightly points out, …', 'The author misleadingly suggests that …'. so-called는 명사 앞에 오며 하이픈을 씁니다: 'the so-called experts'.",
      },
      explanation: [
        {
          heading: "보고 동사가 드러내는 태도",
          body:
            "같은 내용을 전달해도 보고 동사에 따라 필자의 태도가 달라집니다. 'The study shows that …'은 필자가 그 결과를 사실로 받아들인다는 뜻이고, 'The study suggests that …'은 신중한 중립, 'The company claims that …'은 사실 여부가 불확실하다는 거리 두기, 'He alleges that …'은 법적·도덕적 의심을 담습니다. 그래서 비판적 읽기에서는 '누가 무엇을 말했는가'뿐 아니라 '필자가 그 말을 어떤 동사로 전했는가'를 봐야 합니다. 'As Smith rightly points out'은 동의를, 'Smith wrongly assumes'는 반대를 분명히 드러냅니다. 자신의 글에서도 동사 선택으로 동의와 비판을 정확히 표현하세요.",
        },
        {
          heading: "so-called와 인용 부호",
          body:
            "so-called는 원래 '이른바'라는 중립적 의미도 있지만, 현대 영어에서는 '그렇게 불리지만 실제로는 그렇지 않다'는 회의적 의미로 훨씬 자주 쓰입니다: 'The so-called experts were wrong again.' 비슷하게 단어에 인용 부호를 붙이면(scare quotes) 필자가 그 표현을 받아들이지 않는다는 신호가 됩니다: 'The government's \"reforms\" have changed nothing.' 말할 때는 손가락으로 따옴표 모양을 만드는 몸짓(air quotes)이 같은 역할을 합니다. 이런 장치는 짧지만 강한 비판이므로 학술 글에서는 절제해서 쓰고, 근거 없이 남발하지 않아야 합니다.",
        },
        {
          heading: "감정이 실린 어휘와 일관성",
          body:
            "loaded words는 중립적 사실에 판단을 덧씌웁니다. 'A crowd entered the building'과 'A mob stormed the building'은 같은 사건을 전혀 다르게 그립니다. 'The government reduced funding'과 'The regime slashed funding'도 마찬가지입니다. 비판적 독자는 이런 단어를 찾아 중립 어휘로 바꿔 보며 사실과 평가를 분리합니다. 필자로서 주의할 점은 태도의 일관성입니다. 'The research clearly demonstrates that the drug might possibly help'처럼 강한 확신(clearly demonstrates)과 약한 완곡(might possibly)을 섞으면 독자는 필자의 입장을 알 수 없습니다. 증거의 강도에 맞는 표현을 하나 골라 일관되게 쓰세요.",
        },
      ],
      examples: [
        { en: "As Smith rightly points out, the costs have been underestimated.", ko: "스미스가 정확히 지적하듯 비용이 과소평가되었다.", note: "동의" },
        { en: "The company claims that its products are eco-friendly.", ko: "그 회사는 자사 제품이 친환경적이라고 주장한다.", note: "거리 두기" },
        { en: "The so-called experts were wrong again.", ko: "이른바 전문가들이 또 틀렸다.", note: "회의적 so-called" },
        { en: "The government's 'reforms' have changed nothing.", ko: "정부의 '개혁'은 아무것도 바꾸지 못했다.", note: "인용 부호" },
        { en: "A group of protesters entered the town hall.", ko: "시위대 일부가 시청에 들어갔다.", note: "중립 어휘" },
        { en: "The author misleadingly suggests that the problem has been solved.", ko: "저자는 문제가 해결된 것처럼 오해의 소지가 있게 암시한다.", note: "비판 부사" },
      ],
      mistakes: [
        { wrong: "The company shows that its products are green, but there is no evidence.", right: "The company claims that its products are green, but there is no evidence.", why: "show는 사실 인정, 의심할 때는 claim." },
        { wrong: "The research clearly demonstrates that the drug might possibly help.", right: "The research suggests that the drug may help.", why: "확신 수준을 일관되게." },
        { wrong: "the so called experts", right: "the so-called experts", why: "명사 앞에서는 하이픈." },
      ],
      comparison: {
        title: "보고 동사의 강도",
        headers: ["필자의 태도", "보고 동사·표현"],
        rows: [
          { a: "동의 (사실로 인정)", b: "show, demonstrate, rightly point out" },
          { a: "중립", b: "state, argue, suggest, report" },
          { a: "의심·거리 두기", b: "claim, allege, insist, so-called" },
          { a: "반대", b: "wrongly assume, misleadingly suggest" },
        ],
        summary: "동사 하나, 부사 하나, 따옴표 하나가 필자의 입장을 드러냅니다.",
      },
    },
    {
      id: "inference-language",
      level: "C1",
      title: "Inferring meaning",
      titleKo: "추론의 언어 (imply, infer, suggest)",
      concept:
        "비판적 읽기에서는 글에 직접 쓰이지 않은 의미를 추론해야 합니다. 영어에는 추론을 표현하는 정해진 구조가 있습니다. 말하는 사람이 넌지시 전하는 것은 imply, 듣는 사람이 끌어내는 것은 infer입니다. 사물을 주어로 하는 suggest/indicate, 비인칭 수동 'It can be inferred that', 과거 추론 'must/can't have + p.p.', 완곡한 'seem/appear to'도 추론에 자주 쓰입니다.",
      structure: {
        formulas: [
          "화자: The writer implies/suggests/hints that …",
          "독자: We can infer (from X) that … / It can be inferred that …",
          "사물 주어: The tone/evidence suggests/indicates that …",
          "과거 추론: must have + p.p. / can't have + p.p. / may have + p.p.",
          "완곡: The writer seems/appears to + V",
        ],
        parts: [
          { label: "imply", ko: "(말하는 사람이) 암시하다" },
          { label: "infer", ko: "(듣는 사람이) 추론하다" },
          { label: "suggest / indicate", ko: "(사물이) 시사하다" },
          { label: "modal perfect", ko: "과거 사실 추론" },
        ],
        wordOrder: "infer는 from과 함께 씁니다: 'infer something from something'. imply는 that절이나 명사를 바로 씁니다: 'What are you implying?'. 'It can be implied'는 부자연스러우므로 수동 추론에는 inferred, concluded, deduced를 씁니다.",
      },
      explanation: [
        {
          heading: "imply와 infer",
          body:
            "imply와 infer는 원어민도 혼동하는 쌍이지만, 격식 글에서는 구별해야 합니다. imply는 말하거나 쓰는 사람이 직접 말하지 않고 의미를 넌지시 전하는 것입니다: 'The writer implies that the policy failed.' infer는 읽거나 듣는 사람이 단서를 바탕으로 결론을 끌어내는 것입니다: 'From the figures, we can infer that the policy failed.' 즉 의미는 필자에게서 imply되어 독자에게 infer됩니다. 'I implied from his tone that he was angry'는 주체가 틀린 문장이므로 'I inferred from his tone …'으로 고쳐야 합니다. 독해 문제의 'What can be inferred from the passage?'라는 질문도 이 구분을 바탕으로 합니다.",
        },
        {
          heading: "사물 주어와 비인칭 구조",
          body:
            "추론을 객관적으로 표현할 때는 사람 대신 단서를 주어로 둡니다. 'The writer's tone suggests that he is against the plan', 'The evidence indicates that …', 'His silence implied that he disagreed.' 이렇게 하면 추론의 근거가 무엇인지 분명히 드러납니다. 학술적인 글이나 독해 답안에서는 비인칭 수동도 자주 씁니다: 'It can be inferred from the text that …', 'It may be concluded that …'. 이때 can, may 같은 조동사로 추론의 확실성을 조절합니다. 근거가 강하면 'It is clear that …', 약하면 'It may be that …'을 씁니다.",
        },
        {
          heading: "과거 추론과 완곡 표현",
          body:
            "과거의 일을 단서로 추론할 때는 조동사 완료형을 씁니다. 'The description is so detailed that the writer must have visited the place'(분명 방문했을 것이다), 'He can't have read the report, or he wouldn't have said that'(읽었을 리 없다), 'She may have changed her mind'(바꿨을지도 모른다). must have 다음에 has를 쓰는 실수('must has visited')가 흔하니 have는 항상 원형임을 기억하세요. 확신이 낮을 때는 'The writer seems to be unhappy', 'The company appears to have ignored the warnings'처럼 seem/appear to를 써서 추론임을 드러냅니다. 비판적 글쓰기에서는 사실과 추론을 이렇게 구별해 표시하는 것이 신뢰를 높입니다.",
        },
      ],
      examples: [
        { en: "The writer implies that the policy has failed.", ko: "필자는 그 정책이 실패했음을 암시한다.", note: "imply (필자)" },
        { en: "It can be inferred from the text that the writer has children.", ko: "글에서 필자에게 자녀가 있다고 추론할 수 있다.", note: "infer (독자)" },
        { en: "The writer's tone suggests that he is against the plan.", ko: "필자의 어조로 보아 그는 그 계획에 반대한다.", note: "사물 주어" },
        { en: "She must have visited the place; the description is so detailed.", ko: "묘사가 너무 자세해서 그녀가 그곳에 가 봤음에 틀림없다.", note: "must have p.p." },
        { en: "He can't have read the report carefully.", ko: "그가 보고서를 꼼꼼히 읽었을 리 없다.", note: "can't have p.p." },
        { en: "The company appears to have ignored the warnings.", ko: "회사는 경고를 무시한 것으로 보인다.", note: "완곡 추론" },
      ],
      mistakes: [
        { wrong: "From his tone, I implied that he was angry.", right: "From his tone, I inferred that he was angry.", why: "듣는 사람은 infer." },
        { wrong: "The writer must has visited the place.", right: "The writer must have visited the place.", why: "조동사 뒤 have 원형." },
        { wrong: "It can be implied from the text that …", right: "It can be inferred from the text that …", why: "수동 추론은 inferred." },
      ],
      comparison: {
        title: "imply vs infer",
        headers: ["imply", "infer"],
        rows: [
          { a: "말하는·쓰는 사람", b: "듣는·읽는 사람" },
          { a: "The writer implies that …", b: "Readers infer that …" },
          { a: "의미를 넌지시 담다", b: "단서에서 결론을 끌어내다" },
          { a: "What are you implying?", b: "What can we infer from this?" },
        ],
        summary: "필자는 imply하고 독자는 infer합니다. 근거를 주어로 두면 추론이 객관적이 됩니다.",
      },
    },
    {
      id: "evaluating-evidence",
      level: "C1",
      title: "Evaluating evidence",
      titleKo: "증거 평가의 언어",
      concept:
        "주장의 가치는 그것을 뒷받침하는 증거의 질에 달려 있습니다. C1 수준의 비판적 읽기와 쓰기에서는 증거의 강도(robust, conclusive, limited, inconclusive), 표본의 문제(small, unrepresentative), 상관관계와 인과관계의 구별, 일반화의 한계를 정확한 영어로 평가할 수 있어야 합니다. 동시에 비판은 공정해야 하므로, 증거가 무엇을 보여 주는지와 무엇을 보여 주지 못하는지를 구분해 표현합니다.",
      structure: {
        formulas: [
          "강한 증거: The evidence is robust/compelling/conclusive.",
          "약한 증거: The evidence is limited/inconclusive/far from conclusive.",
          "표본: The sample is small/unrepresentative/self-selected.",
          "인과: correlation does not (necessarily) imply causation / This does not necessarily mean that …",
          "완곡한 결론: There is some evidence to suggest that … / These findings need to be confirmed by …",
        ],
        parts: [
          { label: "strength", ko: "증거의 강도" },
          { label: "sample", ko: "표본의 크기와 대표성" },
          { label: "causation", ko: "인과 vs 상관" },
          { label: "generalisation", ko: "일반화 범위" },
        ],
        wordOrder: "부분 부정 'does not necessarily mean'은 '반드시 ~인 것은 아니다'라는 뜻으로, 완전 부정 'does not mean'보다 공정합니다. 'There is some evidence to suggest that …', 'There is little evidence that …'처럼 evidence는 불가산 명사로 some, little, much와 함께 씁니다.",
      },
      explanation: [
        {
          heading: "증거의 강도 표현",
          body:
            "증거를 평가하는 형용사는 강도 순으로 정리할 수 있습니다. 가장 강한 것은 conclusive(결정적인), robust(견고한), compelling(설득력 있는)이고, 중간은 some evidence, suggestive(시사하는), 약한 것은 limited(제한적인), inconclusive(결정적이지 않은), anecdotal(일화적인), weak입니다. 'The evidence is far from conclusive'처럼 far from을 쓰면 정중하지만 분명한 비판이 됩니다. 증거를 과장하지도 축소하지도 않는 것이 핵심입니다. 실제로 많은 과학 연구가 'There is some evidence to suggest that …'처럼 신중하게 쓰이는데, 언론은 이를 'Scientists prove that …'으로 바꾸곤 합니다. 비판적 독자는 이 차이를 포착해야 합니다.",
        },
        {
          heading: "상관관계와 인과관계",
          body:
            "두 현상이 함께 일어난다고 해서 하나가 다른 하나의 원인이라는 뜻은 아닙니다. 아이스크림 판매와 익사 사고는 둘 다 여름에 늘어나지만, 아이스크림이 익사를 일으키는 것이 아니라 더운 날씨라는 제3의 요인이 둘 모두에 영향을 줍니다. 이런 요인을 confounding factor(교란 변수)라고 부릅니다. 영어로는 'Correlation does not imply causation', 'This does not necessarily mean that A causes B', 'Other factors may explain this'로 표현합니다. 또 인과 방향이 반대일 가능성도 있습니다(reverse causation). 이런 표현을 쓰면 상대 주장을 단순히 부정하지 않고 논리적 빈틈을 정확히 짚을 수 있습니다.",
        },
        {
          heading: "표본과 일반화",
          body:
            "연구 결과가 얼마나 넓게 적용될 수 있는지는 표본에 달려 있습니다. 'The sample was very small'(표본이 매우 작았다), 'The participants were all university students, so the results may not apply to older people'(대표성 부족), 'The survey was self-selected'(자발적 응답자만 포함)는 흔한 비판입니다. 이런 한계가 있을 때는 'The results should not be generalised to the whole population', 'These findings need to be confirmed by larger studies'처럼 결론의 범위를 제한합니다. 대명사 일치에도 주의하세요. results는 복수이므로 they로 받습니다. 공정한 평가는 한계를 지적하면서도 연구의 가치를 인정합니다: 'The study is interesting but inconclusive.'",
        },
      ],
      examples: [
        { en: "The evidence is inconclusive because the sample was very small.", ko: "표본이 매우 작아서 증거가 결정적이지 않다.", note: "약한 증거" },
        { en: "There is robust evidence that smoking causes lung cancer.", ko: "흡연이 폐암을 유발한다는 강력한 증거가 있다.", note: "강한 증거" },
        { en: "This does not necessarily mean that one causes the other.", ko: "이것이 반드시 하나가 다른 하나의 원인이라는 뜻은 아니다.", note: "부분 부정" },
        { en: "Both are probably linked to a third factor: hot weather.", ko: "둘 다 아마 제3의 요인인 더운 날씨와 관련이 있을 것이다.", note: "교란 변수" },
        { en: "The results should not be generalised to the whole population.", ko: "그 결과를 전체 인구로 일반화해서는 안 된다.", note: "일반화 제한" },
        { en: "These findings need to be confirmed by larger studies.", ko: "이 결과는 더 큰 연구로 확인되어야 한다.", note: "후속 연구 제안" },
      ],
      mistakes: [
        { wrong: "The evidence is robust because only five people took part.", right: "The evidence is limited because only five people took part.", why: "표본 크기와 평가가 일치해야 합니다." },
        { wrong: "It does not necessary mean that …", right: "It does not necessarily mean that …", why: "부사 necessarily." },
        { wrong: "There are many evidences.", right: "There is a lot of evidence.", why: "evidence는 불가산." },
      ],
      comparison: {
        title: "증거의 강도 표현",
        headers: ["강도", "표현"],
        rows: [
          { a: "강함", b: "conclusive, robust, compelling, overwhelming" },
          { a: "중간", b: "some evidence to suggest, suggestive, indicative" },
          { a: "약함", b: "limited, inconclusive, anecdotal, far from conclusive" },
          { a: "없음", b: "no evidence, unsubstantiated, unfounded" },
        ],
        summary: "증거가 보여 주는 만큼만 주장하고, 상관과 인과를 구별하고, 표본의 한계를 밝히세요.",
      },
    },
  ],
  pron: [
    {
      id: "sarcasm-tone",
      level: "C1",
      title: "Sarcastic vs sincere tone",
      titleKo: "비꼬는 어조와 진심 어린 어조",
      sounds: [
        { symbol: "sincere ↗↘", label: "진심: 넓은 음폭, 밝은 상승-하강" },
        { symbol: "sarcastic ➝", label: "비꼼: 평탄하거나 과장된 음높이" },
        { symbol: "slow / drawn-out", label: "비꼼: 느리고 늘어진 핵심어 (Grrreat)" },
        { symbol: "context", label: "말과 상황의 불일치" },
      ],
      mouth:
        "진심 어린 칭찬은 입꼬리가 올라가고 모음을 밝게 발음합니다. 비꼬는 말은 입 모양 변화가 적고 무표정하게(deadpan) 말하거나, 반대로 핵심어의 모음을 지나치게 길게 늘여(Oh, wonderfuuul) 과장합니다.",
      voicing:
        "진심은 자연스러운 속도와 넓은 음높이 변화로 에너지를 전달합니다. 비꼼은 속도가 느려지고, 음높이가 평탄하거나(flat) 반대로 과장되게 높았다가 떨어지며, 마지막에 약간 낮게 끝납니다. 그러나 억양만으로는 확실하지 않고, 상황과 말의 내용이 맞지 않는다는 점이 가장 중요한 단서입니다.",
      koreanDifficulty:
        "한국어 화자는 영어의 비꼼, 특히 영국식 건조한 아이러니를 글자 그대로 받아들여 'Oh, brilliant'를 칭찬으로 오해하기 쉽습니다. 반대로 진심으로 칭찬할 때 억양이 평탄하면 비꼬는 것처럼 들릴 위험도 있습니다. 진심을 전할 때는 의도적으로 음폭을 넓히고 목소리에 에너지를 실으세요.",
      stress:
        "비꼼에서는 평가 단어(great, wonderful, brilliant, lovely, perfect)에 과장된 강세를 두고 길게 늘입니다: 'Oh, PER-fect.' 'Just what I NEEDED.' 진심에서는 강세가 자연스럽게 여러 내용어에 분산됩니다: 'That's GREAT NEWS!'",
      linking:
        "진심 어린 말은 자연스럽게 연결되어 흐릅니다: 'What_a lovely surprise!' 비꼬는 말은 단어 사이를 끊어 또박또박 말하는 경우가 많습니다: 'Oh. | Great. | Thanks.'",
      intonation:
        "진심: 'What a LOVEly surPRISE! ↗↘' (높게 시작해 크게 떨어짐). 비꼼: 'Oh, WONderful. ➝' (평탄) 또는 'Oh, WONderful ↘↘' (낮고 길게). 'Yeah, right' 같은 표현은 거의 항상 비꼼으로 쓰입니다.",
      examples: [
        { word: "great", ipa: "/ɡreɪt/", ko: "훌륭한 (비꼼에 자주)" },
        { word: "wonderful", ipa: "/ˈwʌndəfl/", ko: "멋진" },
        { word: "brilliant", ipa: "/ˈbrɪliənt/", ko: "훌륭한 (영국식 비꼼에 자주)" },
        { word: "lovely", ipa: "/ˈlʌvli/", ko: "사랑스러운" },
        { word: "perfect", ipa: "/ˈpɜːfɪkt/", ko: "완벽한" },
        { word: "obviously", ipa: "/ˈɒbviəsli/", ko: "분명히" },
        { word: "fantastic", ipa: "/fænˈtæstɪk/", ko: "환상적인" },
        { word: "sarcastic", ipa: "/sɑːˈkæstɪk/", ko: "비꼬는" },
        { word: "sincere", ipa: "/sɪnˈsɪə/", ko: "진심 어린" },
        { word: "congratulations", ipa: "/kənˌɡrætʃuˈleɪʃnz/", ko: "축하합니다" },
        { word: "appreciate", ipa: "/əˈpriːʃieɪt/", ko: "감사하다" },
      ],
    },
  ],
  vocab: [
    {
      id: "premise", word: "premise", ko: "전제", ipa: "/ˈpremɪs/", pos: "noun", level: "C1",
      examples: [
        { en: "The argument rests on the premise that all customers want lower prices.", ko: "그 주장은 모든 고객이 더 낮은 가격을 원한다는 전제에 기반한다." },
        { en: "If the premise is false, the conclusion is unreliable.", ko: "전제가 틀리면 결론도 신뢰할 수 없다." },
      ],
      synonyms: ["assumption", "basis", "starting point"], antonyms: ["conclusion"], collocations: ["a false premise", "the basic premise", "rest on the premise that"],
      mistake: "premises(복수)는 주로 '건물·구내'.",
      usage: "논증이나 이론의 출발점이 되는 가정.", register: "학술",
    },
    {
      id: "flawed", word: "flawed", ko: "결함이 있는", ipa: "/flɔːd/", pos: "adjective", level: "C1",
      examples: [
        { en: "The study was seriously flawed.", ko: "그 연구는 심각한 결함이 있었다." },
        { en: "It's a flawed but fascinating film.", ko: "결점은 있지만 매혹적인 영화다." },
      ],
      synonyms: ["faulty", "defective", "imperfect"], antonyms: ["flawless", "sound"], collocations: ["a flawed argument", "deeply flawed", "flawed methodology"],
      mistake: "명사 flaw, 반대말 flawless.",
      usage: "중요한 약점이나 오류가 있는.",
    },
    {
      id: "substantiate", word: "substantiate", ko: "입증하다", ipa: "/səbˈstænʃieɪt/", pos: "verb", level: "C1",
      examples: [
        { en: "The writer fails to substantiate her claims.", ko: "필자는 자신의 주장을 입증하지 못한다." },
        { en: "The rumours were never substantiated.", ko: "그 소문은 결코 입증되지 않았다." },
      ],
      synonyms: ["prove", "support", "back up"], antonyms: ["refute", "disprove"], collocations: ["substantiate a claim", "unsubstantiated allegations"],
      mistake: "unsubstantiated = 근거 없는.",
      usage: "증거로 사실임을 보여 주다.", register: "격식",
    },
    {
      id: "undermine", word: "undermine", ko: "약화시키다, 훼손하다", ipa: "/ˌʌndəˈmaɪn/", pos: "verb", level: "C1",
      examples: [
        { en: "These figures undermine the minister's argument.", ko: "이 수치들은 장관의 주장을 약화시킨다." },
        { en: "The scandal undermined public trust.", ko: "그 스캔들은 대중의 신뢰를 무너뜨렸다." },
      ],
      synonyms: ["weaken", "damage", "erode"], antonyms: ["strengthen", "support"], collocations: ["undermine confidence", "undermine an argument", "seriously undermine"],
      mistake: "underline(강조하다)과 구별.",
      usage: "점차 또는 은밀하게 약하게 만들다.",
    },
    {
      id: "implication", word: "implication", ko: "함의, 암시; 영향", ipa: "/ˌɪmplɪˈkeɪʃn/", pos: "noun", level: "C1",
      examples: [
        { en: "The implication of the report is that the policy has failed.", ko: "보고서의 함의는 정책이 실패했다는 것이다." },
        { en: "The decision has serious implications for jobs.", ko: "그 결정은 일자리에 심각한 영향을 미친다." },
      ],
      synonyms: ["suggestion", "inference", "consequence"], antonyms: [], collocations: ["by implication", "have implications for", "the implication is that"],
      mistake: "implementation(시행)과 구별.",
      usage: "직접 말하지 않은 의미; 미래에 미칠 영향.",
    },
    {
      id: "sweeping-generalisation", word: "sweeping generalisation", ko: "지나친 일반화", ipa: "/ˌswiːpɪŋ ˌdʒenrəlaɪˈzeɪʃn/", pos: "noun phrase", level: "C1",
      examples: [
        { en: "Saying that all teenagers are lazy is a sweeping generalisation.", ko: "모든 십대가 게으르다는 것은 지나친 일반화다." },
        { en: "The article is full of sweeping generalisations.", ko: "그 기사는 지나친 일반화로 가득하다." },
      ],
      synonyms: ["overgeneralisation", "stereotype"], antonyms: ["nuanced view"], collocations: ["make a sweeping generalisation", "a sweeping statement"],
      mistake: "미국 철자 generalization.",
      usage: "소수의 사례로 전체를 단정하는 것.",
    },
    {
      id: "fallacy", word: "fallacy", ko: "오류, 잘못된 믿음", ipa: "/ˈfæləsi/", pos: "noun", level: "C1",
      examples: [
        { en: "It is a fallacy that something is true because many people believe it.", ko: "많은 사람이 믿으니 사실이라는 것은 오류다." },
        { en: "The argument contains a logical fallacy.", ko: "그 논증에는 논리적 오류가 있다." },
      ],
      synonyms: ["misconception", "error", "myth"], antonyms: ["truth"], collocations: ["a logical fallacy", "a common fallacy", "the fallacy that"],
      mistake: "형용사 fallacious (격식).",
      usage: "잘못된 추론이나 널리 퍼진 오해.", register: "학술",
    },
    {
      id: "straw-man", word: "straw man", ko: "허수아비 논증 (왜곡된 상대 주장)", ipa: "/ˌstrɔː ˈmæn/", pos: "noun", level: "C1",
      examples: [
        { en: "That's a straw man: I never said we should abolish the army.", ko: "그건 허수아비 논증이야. 나는 군대를 없애자고 한 적이 없어." },
        { en: "The article attacks a straw man version of the policy.", ko: "그 기사는 정책을 왜곡한 버전을 공격한다." },
      ],
      synonyms: ["misrepresentation"], antonyms: ["fair summary"], collocations: ["a straw man argument", "attack a straw man"],
      mistake: "strawman 한 단어로도 씀.",
      usage: "상대 주장을 과장·왜곡한 뒤 그것을 반박하는 오류.",
    },
    {
      id: "slippery-slope", word: "slippery slope", ko: "미끄러운 비탈길 (연쇄 결과 오류)", ipa: "/ˌslɪpəri ˈsləʊp/", pos: "noun", level: "C1",
      examples: [
        { en: "'If we allow this, soon everything will be allowed' is a slippery slope argument.", ko: "'이걸 허용하면 곧 모든 게 허용될 것'은 미끄러운 비탈길 논증이다." },
        { en: "Critics warned that the law was a slippery slope.", ko: "비판자들은 그 법이 위험한 첫걸음이라고 경고했다." },
      ],
      synonyms: ["the thin end of the wedge"], antonyms: [], collocations: ["a slippery slope argument", "be on a slippery slope"],
      mistake: "모든 연쇄 경고가 오류는 아님: 근거가 없을 때 오류.",
      usage: "작은 조치가 근거 없이 극단적 결과로 이어진다고 주장하는 것.",
    },
    {
      id: "ad-hominem", word: "ad hominem", ko: "인신공격의", ipa: "/ˌæd ˈhɒmɪnem/", pos: "adjective / adverb", level: "C1",
      examples: [
        { en: "Instead of answering the question, he launched an ad hominem attack.", ko: "그는 질문에 답하는 대신 인신공격을 했다." },
        { en: "Criticise the argument, not the person: avoid ad hominem remarks.", ko: "사람이 아니라 주장을 비판하라. 인신공격성 발언을 피하라." },
      ],
      synonyms: ["personal"], antonyms: [], collocations: ["an ad hominem attack", "ad hominem argument"],
      mistake: "라틴어, 이탤릭으로 쓰기도 함.",
      usage: "주장 대신 주장하는 사람을 공격하는.", register: "학술",
    },
    {
      id: "anecdotal", word: "anecdotal", ko: "일화적인", ipa: "/ˌænɪkˈdəʊtl/", pos: "adjective", level: "C1",
      examples: [
        { en: "That's only anecdotal evidence.", ko: "그건 일화적 증거일 뿐이다." },
        { en: "Most of the book's evidence is anecdotal.", ko: "그 책의 증거 대부분은 일화적이다." },
      ],
      synonyms: ["informal", "unscientific"], antonyms: ["empirical", "systematic"], collocations: ["anecdotal evidence", "purely anecdotal"],
      mistake: "명사 anecdote, antidote(해독제)와 구별.",
      usage: "체계적 연구가 아닌 개인 경험·이야기에 기반한.",
    },
    {
      id: "cherry-pick", word: "cherry-pick", ko: "(유리한 것만) 골라내다", ipa: "/ˈtʃeri pɪk/", pos: "verb", level: "C1",
      examples: [
        { en: "The report cherry-picks only the data that supports its conclusion.", ko: "그 보고서는 결론을 뒷받침하는 자료만 골라냈다." },
        { en: "She cherry-picked examples that fit her theory.", ko: "그녀는 자기 이론에 맞는 사례만 골랐다." },
      ],
      synonyms: ["select selectively"], antonyms: ["consider all the evidence"], collocations: ["cherry-pick data", "cherry-pick evidence", "cherry-picking"],
      mistake: "하이픈 cherry-pick.",
      usage: "전체 중 유리한 것만 선택해 보여 주다.",
    },
  ],
};
