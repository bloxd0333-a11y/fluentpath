import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c1-u5";

const ARTICLE =
  "The 'Mozart effect': how a small study became a popular myth\nIn 1993, Frances Rauscher, Gordon Shaw and Katherine Ky published a short paper in the journal Nature. In their experiment, 36 college students completed spatial reasoning tasks after listening to ten minutes of Mozart's Sonata for Two Pianos in D major, after listening to relaxation instructions, or after sitting in silence. The students performed better on the tasks after hearing the Mozart sonata. Crucially, however, the authors reported that the improvement was temporary, lasting only around ten to fifteen minutes, and they made no claims about general intelligence or about children.\nThe finding nevertheless attracted enormous attention. Within a few years, the so-called 'Mozart effect' was being used to sell recordings for babies, and the claim that classical music makes children more intelligent became widely accepted.\nSubsequent research has been far less encouraging. Many attempts to replicate the original result failed. In 1999, the psychologist Christopher Chabris published an analysis combining the results of numerous studies, concluding that any effect was small. A larger meta-analysis by Jakob Pietschnig, Martin Voracek and Anton Formann in 2010, covering about 40 studies with more than 3,000 participants, found little evidence of a specific Mozart effect. Some researchers have argued that any short-term benefit is better explained by increased arousal and enjoyment: listening to something you like may simply put you in a better state to solve problems.\nThe case is often cited as an example of how scientific findings can be distorted as they move from academic journals into the media. The original study was modest in its claims; it was the popular version that was not.";

export const c1u5: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Academic word list", titleKo: "학술 어휘",
      objective: "학술적 글에서 자주 쓰는 핵심 어휘(empirical, coherent, comprehensive, inherent, subsequent, paradigm)의 뜻과 연어를 익힙니다.",
      vocabIds: ["empirical", "coherent", "comprehensive", "inherent", "subsequent", "paradigm"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:empirical"], prompt: "'Empirical evidence' is evidence based on ___.",
          options: [
            { text: "observation and experiment", why: "정답." },
            { text: "personal opinion", why: "개인 의견은 empirical이 아닙니다." },
            { text: "pure theory", why: "이론만으로는 empirical이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("empirical = 경험적·실증적.", "There is little empirical evidence for the claim.", "theoretical과 대비.", "empirical research", "실증 연구"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:coherent"], sentence: "Your essay has good ideas, but it isn't very ___: the paragraphs don't connect logically.",
          answers: ["coherent", "cohesive", "clear", "logical"], traps: { coherence: "형용사가 필요합니다.", consistent: "consistent는 일관된(변하지 않는)입니다." },
          feedback: fb("coherent = 논리적으로 일관된.", "The essay isn't very coherent.", "명사 coherence.", "a coherent argument", "논리 정연한 주장"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:subsequent"], prompt: "The first study was published in 1993. ___ studies failed to repeat the result.",
          options: [
            { text: "Subsequent", why: "정답. 그 이후의." },
            { text: "Previous", why: "previous는 '이전의'입니다. 첫 연구(first)보다 앞선 연구는 있을 수 없으니 '이후의' subsequent입니다." },
            { text: "Consequent", why: "결과로 생긴이라는 뜻으로 여기서는 부자연스럽습니다." },
          ],
          answer: 0,
          feedback: fb("subsequent = 그 후의.", "Subsequent studies failed to repeat the result.", "subsequently = 그 후에.", "subsequent years", "그 이후 몇 년"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:comprehensive"], sentence: "The report gives a comprehensible overview of all the research since 1990.",
          answers: ["The report gives a comprehensive overview of all the research since 1990", "The report gives a comprehensive overview of the research since 1990"],
          feedback: fb("comprehensive = 포괄적인, comprehensible = 이해할 수 있는.", "a comprehensive overview", "혼동하기 쉬운 쌍.", "a comprehensive review", "포괄적 검토"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:inherent"], sentence: "There are risks ___ in any new technology.",
          answers: ["inherent", "involved"], traps: { inherit: "inherit은 동사 '물려받다'입니다.", inherited: "inherited는 '물려받은'입니다." },
          feedback: fb("inherent in = ~에 내재된.", "There are risks inherent in any new technology.", "inherent + 명사도 가능.", "an inherent weakness", "고유한 약점"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:paradigm"], ko: "그 발견은 물리학의 패러다임 전환으로 이어졌다.",
          words: ["The", "discovery", "led", "to", "a", "paradigm", "shift", "in", "physics"], answers: ["The discovery led to a paradigm shift in physics"],
          feedback: fb("a paradigm shift = 패러다임 전환.", "The discovery led to a paradigm shift in physics.", "발음 /ˈpærədaɪm/.", "a new paradigm", "새로운 패러다임"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:empirical", "vocab:comprehensive"], source: "이 분야에 대한 포괄적인 실증 연구는 거의 없다.",
          answers: ["There is little comprehensive empirical research in this field", "There is little comprehensive empirical research on this field", "There has been little comprehensive empirical research in this field", "There is very little comprehensive empirical research in this area", "There is little comprehensive empirical research in this area", "Little comprehensive empirical research exists in this field"],
          feedback: fb("little + 불가산 = 거의 없는.", "There is little comprehensive empirical research in this field.", "research는 불가산.", "There is little evidence.", "증거가 거의 없다."),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Paraphrasing structures", titleKo: "바꿔 쓰기 구조",
      objective: "원문을 바꿔 쓸 때 단어만 바꾸는 것이 아니라 품사 바꾸기(decide → decision), 능동↔수동, 절↔구 전환, 문장 순서 바꾸기를 조합해 자신의 문장으로 재구성합니다.",
      grammarTopicId: "paraphrasing-structures",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:paraphrasing-structures"], prompt: "Original: 'Prices rose sharply in 2022.' Which is the best paraphrase?",
          options: [
            { text: "2022 saw a sharp rise in prices.", why: "정답. 동사 → 명사, 주어 전환." },
            { text: "Prices rose sharply in 2022, according to me.", why: "원문을 그대로 베꼈습니다." },
            { text: "Prices increased sharply in 2022.", why: "단어 하나만 바꾼 것은 충분한 바꿔 쓰기가 아닙니다." },
          ],
          answer: 0,
          feedback: fb("동사 rise → 명사 a rise, 연도를 주어로.", "2022 saw a sharp rise in prices.", "X saw + 명사 = X에 ~이 있었다.", "The decade saw huge changes.", "그 10년 동안 큰 변화가 있었다."),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:paraphrasing-structures"], sentence: "Original: 'The government decided to close the factory.' Paraphrase: 'The government's ___ to close the factory …'",
          answers: ["decision"], traps: { decide: "명사형이 필요합니다.", deciding: "the government's 뒤에는 명사 decision." },
          feedback: fb("decide → decision (명사화).", "The government's decision to close the factory …", "소유격 + 명사 + to부정사.", "their refusal to pay", "그들의 지불 거부"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:paraphrasing-structures"], sentence: "Original: 'Researchers found that sleep improves memory.' Paraphrase: 'It was finding that memory is improved by sleep.'",
          answers: ["It was found that memory is improved by sleep", "It was found that sleep improves memory", "Researchers discovered that memory is improved by sleep"],
          feedback: fb("It was found that … (비인칭 수동).", "It was found that memory is improved by sleep.", "found(p.p.)를 정확히.", "It was shown that…", "~이 밝혀졌다."),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:paraphrasing-structures"], instruction: "Paraphrase using 'Because of …' and a noun.", source: "Because the weather was poor, the event was cancelled.",
          answers: ["Because of the poor weather, the event was cancelled", "Because of the bad weather, the event was cancelled", "Because of poor weather, the event was cancelled", "Because of the poor weather, the event was called off"],
          feedback: fb("because + 절 → because of + 명사구.", "Because of the poor weather, the event was cancelled.", "절 → 구 전환.", "due to the rain", "비 때문에"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:paraphrasing-structures"], prompt: "Which change is NOT a good paraphrasing technique?",
          options: [
            { text: "Keeping the same sentence and changing one word", why: "정답. 이것은 '패치라이팅'으로 표절에 가깝습니다." },
            { text: "Changing the word class (e.g. verb → noun)", why: "품사를 바꾸면 문장 구조도 함께 바뀌므로 좋은 방법입니다. NOT이 있으니 나쁜 방법을 골라야 합니다." },
            { text: "Changing the sentence structure and order", why: "구조와 순서를 바꾸는 것은 좋은 방법입니다. NOT이 있으니 나쁜 방법을 골라야 합니다." },
          ],
          answer: 0,
          feedback: fb("단어 하나 바꾸기 = patchwriting.", "Combine several techniques.", "구조까지 바꾸기.", "in your own words", "자신의 말로"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:paraphrasing-structures"], ko: "인구 증가가 주택 수요 증가로 이어졌다.",
          words: ["Population", "growth", "led", "to", "an", "increase", "in", "demand", "for", "housing"], answers: ["Population growth led to an increase in demand for housing"],
          feedback: fb("명사구 + led to + 명사구.", "Population growth led to an increase in demand for housing.", "원인-결과 명사화.", "result in", "~을 낳다"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:paraphrasing-structures"], source: "(바꿔 쓰기) 'Many people use smartphones.' → 스마트폰 사용이 널리 퍼져 있다.",
          answers: ["Smartphone use is widespread", "The use of smartphones is widespread", "Smartphone use is very widespread", "The use of smartphones has become widespread", "Smartphone use has become widespread"],
          feedback: fb("주어를 명사구로.", "Smartphone use is widespread.", "many people use → use is widespread.", "widespread concern", "광범위한 우려"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: academic word stress", titleKo: "발음: 학술 어휘 강세",
      objective: "-ic, -ical, -ity, -tion, -ology로 끝나는 학술 어휘의 강세 규칙을 익혀 발표와 토론에서 정확하게 발음합니다.",
      pronunciationId: "academic-word-stress",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:academic-word-stress"], prompt: "Words ending in -ic usually have stress on ___.",
          options: [
            { text: "the syllable just before -ic (acaDEMic, scienTIFic)", why: "정답. -ic 바로 앞 음절." },
            { text: "the first syllable always", why: "항상 그렇지는 않습니다." },
            { text: "-ic itself", why: "-ic에는 강세가 오지 않습니다." },
          ],
          answer: 0,
          feedback: fb("-ic / -ical → 바로 앞 음절.", "acaDEMic, scienTIFic, emPIRical", "academy → ACademy와 비교.", "ecoNOMic", "경제의"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:academic-word-stress", "speaking"],
          target: "The methodology was comprehensive and the analysis was coherent.",
          feedback: fb("methoDOLogy, compreHENsive, aNALysis, coHERent.", "the methoDOLogy was compreHENsive | and the aNALysis was coHERent", "-ology → 앞 음절.", "biOLogy", "생물학"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:academic-word-stress", "listening"],
          audio: "photograph, photography, photographic",
          options: ["PHOtograph, phoTOGraphy, photoGRAPHic", "phoTOgraph, PHOtography, PHOtographic", "photoGRAPH, photoGRAphy, PHOtographic"], answers: ["PHOtograph, phoTOGraphy, photoGRAPHic"],
          feedback: fb("접미사에 따라 강세 이동.", "PHOtograph → phoTOGraphy → photoGRAPHic", "-y, -ic가 강세를 당김.", "ANalyse → aNALysis", "분석하다 → 분석"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:academic-word-stress"], prompt: "Where is the stress in 'hypothesis'?",
          options: [
            { text: "hyPOthesis", why: "정답. /haɪˈpɒθəsɪs/." },
            { text: "HYpothesis", why: "-thesis로 끝나는 이 단어는 둘째 음절이 강합니다: hyPOthesis." },
            { text: "hypoTHEsis", why: "세 번째 음절이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("hyPOthesis /haɪˈpɒθəsɪs/.", "hyPOthesis, hypoTHETical", "형용사는 강세 이동.", "hypoTHETical", "가설의"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:academic-word-stress", "speaking"],
          target: "Subsequent research questioned the reliability of the original findings.",
          feedback: fb("SUBsequent, reSEARCH, reliaBILity, oRIGinal.", "SUBsequent reSEARCH | QUEStioned the reliaBILity | of the oRIGinal FINDings", "-ity → 바로 앞 음절.", "possiBILity", "가능성"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:academic-word-stress", "listening"],
          audio: "There is little empirical evidence for this theory.",
          answers: ["There is little empirical evidence for this theory.", "There is little empirical evidence for this theory"],
          feedback: fb("emPIRical, EVidence, THEory.", "there is LITtle emPIRical EVidence for this THEory", "theory → theoRETical.", "theoRETical", "이론적인"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Explain a study", titleKo: "말하기: 연구 설명",
      objective: "한 연구의 목적, 방법, 결과, 한계를 자신의 말로 바꿔 설명하고, 출처를 밝히는 표현(According to …, X found that …)을 사용합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:attribute"],
          target: "According to Rauscher and her colleagues, the effect lasted only about fifteen minutes.",
          feedback: fb("According to + 출처.", "acCORDing to RAUscher | the efFECT lasted ONly about fifTEEN MINutes", "출처 먼저.", "According to the report, …", "보고서에 따르면, …"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:avoiding-plagiarism"],
          target: "Tutor: What did the 1993 study actually find?", promptKo: "연구자를 주어로 하는 전달 동사(found / showed / reported that …)로 결과를 자신의 말로 설명하세요.",
          requirements: [
            { pattern: "\\b(found|showed|reported|demonstrated|observed|suggested|concluded) that\\b", label: "전달 동사 + that" },
          ],
          feedback: fb("연구자 + 전달 동사 + that.", "The researchers found that students did slightly better on spatial tasks after listening to Mozart, but only for a short time.", "자신의 말로 요약.", "They reported that…", "그들은 ~라고 보고했다."),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:subsequent"],
          target: "Tutor: And what happened in later research?", promptKo: "subsequent / later studies와 결과를 연결해 말하세요.",
          requirements: [
            { pattern: "\\b(subsequent|later|follow-up|further) (studies|research|work|analyses|experiments)\\b", label: "후속 연구" },
          ],
          feedback: fb("후속 연구 소개.", "Subsequent studies mostly failed to replicate the result, and a 2010 meta-analysis found little evidence for it.", "replicate = 재현하다.", "fail to replicate", "재현에 실패하다"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:impersonal-academic-style"],
          target: "Tutor: How would you summarise the main lesson, in an academic style?", promptKo: "비인칭 학술 문체(It can be argued that … / It is clear that … / This suggests that …)로 결론을 말하세요.",
          requirements: [
            { pattern: "\\b(it (can|could|may) be (argued|concluded|said)|it is (clear|evident|apparent|important)|this (suggests|indicates|shows|demonstrates))\\b", label: "비인칭 학술 표현" },
          ],
          feedback: fb("비인칭 구조.", "It can be argued that the media exaggerated a modest finding.", "I think 대신.", "It is clear that…", "~임이 분명하다."),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:empirical"],
          target: "Tutor: Is there any good reason to play music before an exam?", promptKo: "empirical / evidence를 써서 근거를 바탕으로 신중하게 답하세요.",
          requirements: [
            { pattern: "\\b(empirical|evidence|research|studies)\\b", label: "근거 언급" },
          ],
          feedback: fb("근거 기반 답변.", "There's little empirical evidence that it makes you smarter, but if it helps you relax, it might help a little.", "완곡 + 근거.", "little evidence", "근거가 거의 없음"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Citing sources", titleKo: "출처 인용 표현",
      objective: "출처를 밝히고 인용하는 데 필요한 어휘(paraphrase, plagiarism, attribute, quotation, bibliography, citation)를 익힙니다.",
      vocabIds: ["paraphrase", "plagiarism", "attribute", "quotation", "bibliography", "citation"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:plagiarism"], prompt: "Copying someone's words without saying where they come from is ___.",
          options: [
            { text: "plagiarism", why: "정답. 표절." },
            { text: "paraphrase", why: "paraphrase는 자기 말로 바꿔 쓰는 것입니다. 그대로 베끼고 출처를 숨기면 plagiarism(표절)입니다." },
            { text: "citation", why: "citation은 출처를 밝히는 것이라 반대입니다. 출처를 숨기면 plagiarism(표절)입니다." },
          ],
          answer: 0,
          feedback: fb("plagiarism = 표절.", "Copying without acknowledgement is plagiarism.", "동사 plagiarise.", "accused of plagiarism", "표절 혐의를 받는"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:attribute"], sentence: "The famous quotation is often ___ to Einstein, but there is no evidence that he said it.",
          answers: ["attributed", "credited"], traps: { contributed: "contribute는 기여하다입니다.", attribute: "수동 is attributed (p.p.)." },
          feedback: fb("be attributed to = ~의 것으로 여겨지다.", "The quotation is often attributed to Einstein.", "강세 동사 atTRIBute / 명사 ATtribute.", "misattributed", "잘못 인용된"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:bibliography"], prompt: "The list of all the sources at the end of an essay is the ___.",
          options: [
            { text: "bibliography", why: "정답. 참고문헌 목록." },
            { text: "biography", why: "biography는 한 사람의 '전기'입니다. biblio-는 책을 뜻하므로 참고 문헌 목록은 bibliography입니다." },
            { text: "abstract", why: "abstract는 논문 맨 앞의 요약입니다. 맨 끝의 출처 목록은 bibliography입니다." },
          ],
          answer: 0,
          feedback: fb("bibliography / reference list.", "List all sources in the bibliography.", "biography와 혼동 주의.", "reference list", "참고문헌 목록"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:quotation"], sentence: "I used a quote marks around the author's exact words.",
          answers: ["I used quotation marks around the author's exact words", "I used quote marks around the author's exact words", "I put quotation marks around the author's exact words"],
          feedback: fb("quotation marks (따옴표).", "I used quotation marks around the author's exact words.", "a quote는 비격식 명사.", "a direct quotation", "직접 인용"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:paraphrase"], sentence: "Instead of quoting the whole paragraph, try to ___ it in your own words.",
          answers: ["paraphrase", "rephrase", "summarise", "summarize"], traps: { paragraph: "paragraph는 단락입니다.", copy: "copy는 그대로 베끼는 것입니다." },
          feedback: fb("paraphrase = 자신의 말로 바꿔 쓰다.", "Try to paraphrase it in your own words.", "출처 표시는 여전히 필요.", "paraphrase a source", "출처를 바꿔 쓰다"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:citation"], ko: "모든 인용에는 저자와 연도가 포함되어야 한다.",
          words: ["Every", "citation", "should", "include", "the", "author", "and", "the", "year"], answers: ["Every citation should include the author and the year"],
          feedback: fb("citation = 출처 표기.", "Every citation should include the author and the year.", "동사 cite.", "in-text citation", "본문 내 인용"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:paraphrase", "vocab:plagiarism"], source: "바꿔 쓴 내용에도 출처를 밝히지 않으면 표절이 될 수 있다.",
          answers: ["Even a paraphrase can be plagiarism if you do not cite the source", "Paraphrasing without citing the source can still be plagiarism", "Even paraphrased material can be plagiarism if the source is not cited", "If you don't cite the source, even a paraphrase can be plagiarism", "Even a paraphrase can be plagiarism if you don't cite the source"],
          feedback: fb("paraphrase도 cite 필요.", "Even a paraphrase can be plagiarism if you do not cite the source.", "핵심 학술 원칙.", "cite your sources", "출처를 밝혀라"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Impersonal academic style", titleKo: "비인칭 학술 문체",
      objective: "I think, you, we 같은 개인적 표현 대신 It is argued that, There is, This suggests, 수동태, 명사화를 사용해 객관적인 학술 문체를 만듭니다.",
      grammarTopicId: "impersonal-academic-style",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:impersonal-academic-style"], prompt: "Which sentence is most appropriate for an academic essay?",
          options: [
            { text: "It could be argued that the policy has failed.", why: "정답. 비인칭 + 완곡." },
            { text: "I think the policy totally failed.", why: "I think와 totally는 말하듯 쓰는 표현입니다. 학술 글에서는 It could be argued that으로 거리를 둡니다." },
            { text: "You can see the policy failed.", why: "you는 학술적 글에서 피합니다." },
          ],
          answer: 0,
          feedback: fb("It could be argued that …", "It could be argued that the policy has failed.", "I think → It could be argued.", "It is evident that…", "~임이 명백하다."),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:impersonal-academic-style"], sentence: "___ is a growing body of evidence that air pollution affects mental health.",
          answers: ["There"], traps: { It: "명사 주어 존재 → There is.", This: "There is + 명사 구문." },
          feedback: fb("There is a growing body of evidence.", "There is a growing body of evidence that …", "학술 연어 a body of evidence.", "a large body of research", "방대한 연구"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:impersonal-academic-style"], sentence: "In this essay, you will see that I will discuss three causes.",
          answers: ["This essay will discuss three causes", "This essay discusses three causes", "Three causes will be discussed in this essay", "This essay examines three causes"],
          feedback: fb("you / I 대신 This essay.", "This essay will discuss three causes.", "글을 주어로.", "This paper argues that…", "이 논문은 ~라고 주장한다."),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:impersonal-academic-style"], instruction: "Make it impersonal using the passive.", source: "We collected data from 500 students.",
          answers: ["Data were collected from 500 students", "Data was collected from 500 students", "The data were collected from 500 students", "The data was collected from 500 students"],
          feedback: fb("We collected → Data were collected.", "Data were collected from 500 students.", "data는 복수 취급(격식).", "Samples were taken.", "표본이 채취되었다."),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:impersonal-academic-style"], prompt: "Which word is too informal for academic writing?",
          options: [
            { text: "a lot of", why: "정답. a considerable number of / substantial로." },
            { text: "substantial", why: "substantial은 '상당한'이라는 학술적인 단어입니다. 말하듯 쓰는 표현은 a lot of입니다." },
            { text: "consequently", why: "consequently는 '그 결과'라는 학술적인 연결어입니다. 말하듯 쓰는 표현은 a lot of입니다." },
          ],
          answer: 0,
          feedback: fb("a lot of → many / a considerable amount of.", "A considerable number of studies …", "비격식 피하기.", "numerous studies", "수많은 연구"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:impersonal-academic-style"], ko: "이것은 추가 연구가 필요함을 시사한다.",
          words: ["This", "suggests", "that", "further", "research", "is", "needed"], answers: ["This suggests that further research is needed"],
          feedback: fb("This + 동사 = 앞 내용 요약.", "This suggests that further research is needed.", "further research 연어.", "This indicates that…", "이는 ~을 나타낸다."),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:impersonal-academic-style"], source: "이 결과는 신중하게 해석되어야 한다는 점에 주목해야 한다.",
          answers: ["It should be noted that these results must be interpreted with caution", "It should be noted that these results should be interpreted with caution", "It should be noted that the results should be interpreted with caution", "It must be noted that these results should be interpreted with caution", "It should be noted that these findings should be interpreted with caution"],
          feedback: fb("It should be noted that …", "It should be noted that these results should be interpreted with caution.", "학술 정형 표현.", "It is worth noting that…", "~은 주목할 만하다."),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a journal article", titleKo: "읽기: 학술지 논문",
      objective: "1993년 '모차르트 효과' 연구와 후속 연구를 다룬 글을 읽고, 원래 연구의 실제 주장과 대중에게 알려진 내용의 차이를 분석합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: ARTICLE, question: "What did the 1993 study actually claim?",
          options: [
            { text: "Students' spatial reasoning improved briefly after listening to Mozart.", why: "정답." },
            { text: "Classical music makes babies more intelligent.", why: "이것은 대중적 오해입니다." },
            { text: "Mozart permanently raises IQ.", why: "효과는 일시적이었습니다." },
          ],
          answer: 0,
          feedback: fb("원 연구의 범위.", "the improvement was temporary, lasting only around ten to fifteen minutes", "Crucially = 결정적으로.", "a temporary effect", "일시적 효과"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: ARTICLE, question: "How many participants were in the original experiment?",
          options: [
            { text: "36 college students", why: "정답." },
            { text: "More than 3,000", why: "2010 메타 분석의 참가자 수입니다." },
            { text: "About 40", why: "메타 분석의 연구 수입니다." },
          ],
          answer: 0,
          feedback: fb("숫자 구별.", "In their experiment, 36 college students completed spatial reasoning tasks", "participants = 참가자.", "a small sample", "작은 표본"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:subsequent"], passage: ARTICLE, question: "What does 'Subsequent research has been far less encouraging' mean?",
          options: [
            { text: "Later studies mostly did not support the original result.", why: "정답." },
            { text: "Later studies were more positive.", why: "far less encouraging은 '훨씬 덜 고무적'입니다. 뒤에 재현 시도가 많이 실패했다고 나옵니다." },
            { text: "No later research was done.", why: "많은 연구가 있었습니다." },
          ],
          answer: 0,
          feedback: fb("subsequent = 그 이후의.", "Subsequent research has been far less encouraging.", "far + 비교급 = 훨씬.", "far more effective", "훨씬 효과적인"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: ARTICLE, question: "What alternative explanation have some researchers suggested?",
          options: [
            { text: "Any benefit comes from arousal and enjoyment, not Mozart specifically.", why: "정답." },
            { text: "Only Mozart's music has the effect.", why: "모차르트만의 효과라는 증거는 거의 없었습니다. better explained by 뒤의 arousal and enjoyment가 답입니다." },
            { text: "Silence is better than any music.", why: "조용히 앉아 있는 것은 실험의 비교 조건일 뿐입니다. better explained by 뒤가 다른 설명입니다." },
          ],
          answer: 0,
          feedback: fb("대안적 설명.", "any short-term benefit is better explained by increased arousal and enjoyment", "arousal = 각성 상태.", "better explained by", "~으로 더 잘 설명되는"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:paraphrasing-structures"], passage: ARTICLE, question: "Which is the best paraphrase of 'Many attempts to replicate the original result failed'?",
          options: [
            { text: "Researchers were often unable to reproduce the first study's findings.", why: "정답. 구조와 단어를 모두 바꿈." },
            { text: "Many attempts to replicate the original result were failures.", why: "거의 그대로 베꼈습니다." },
            { text: "The original result was replicated many times.", why: "failed를 빠뜨리고 읽었습니다. 여러 번 시도했지만(attempts) 같은 결과가 나오지 않았다는 뜻입니다." },
          ],
          answer: 0,
          feedback: fb("좋은 바꿔 쓰기 = 뜻 유지 + 구조 변경.", "Researchers were often unable to reproduce the first study's findings.", "replicate → reproduce.", "be unable to", "~할 수 없다"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading"], passage: ARTICLE, question: "What is the main point of the final paragraph?",
          options: [
            { text: "The media exaggerated a study that was modest in its claims.", why: "정답." },
            { text: "The original researchers lied.", why: "원 연구는 신중했다고 말합니다." },
            { text: "Journals should not publish small studies.", why: "작은 연구를 싣지 말라는 말은 없습니다. 과장된 것은 the popular version이라고 했습니다." },
          ],
          answer: 0,
          feedback: fb("It-cleft로 결론 강조.", "it was the popular version that was not", "modest = (주장이) 신중한.", "modest claims", "조심스러운 주장"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: a seminar", titleKo: "듣기: 세미나",
      objective: "연습용 가상 대학 세미나에서 교수가 학생들에게 출처 사용과 바꿔 쓰기에 대해 조언하는 것을 듣고 핵심 지침을 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "vocab:paraphrase"],
          audio: "Lecturer: A good paraphrase changes both the words and the structure, but keeps the original meaning.",
          options: ["Change words and structure, keep the meaning.", "Change the meaning but keep the words.", "Only change a few words."], answers: ["Change words and structure, keep the meaning."],
          feedback: fb("바꿔 쓰기의 기준.", "changes both the words and the structure, but keeps the original meaning", "both A and B.", "keep the meaning", "의미를 유지하다"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "vocab:citation"],
          audio: "Even when you paraphrase, you must still include a citation.",
          answers: ["Even when you paraphrase, you must still include a citation.", "Even when you paraphrase, you must still include a citation", "Even when you paraphrase you must still include a citation"],
          feedback: fb("paraphrase에도 citation.", "Even when you paraphrase, you must still include a citation.", "must still = 여전히 해야.", "include a reference", "출처를 포함하다"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:impersonal-academic-style"],
          audio: "Student: So should we avoid 'I' completely? Lecturer: Not necessarily. In some fields it's acceptable, but avoid phrases like 'I feel' or 'I believe' without evidence.",
          options: ["'I' is sometimes acceptable, but opinions need evidence.", "'I' is never allowed.", "Students should use 'I feel' often."], answers: ["'I' is sometimes acceptable, but opinions need evidence."],
          feedback: fb("Not necessarily = 꼭 그렇지는 않다.", "In some fields it's acceptable, but avoid … 'I believe' without evidence", "분야별 차이.", "It depends on the field.", "분야에 따라 다르다."),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:quotation"],
          audio: "Use direct quotations sparingly, only when the exact words really matter.",
          answers: ["Use direct quotations sparingly, only when the exact words really matter.", "Use direct quotations sparingly, only when the exact words really matter", "Use direct quotations sparingly only when the exact words really matter"],
          feedback: fb("sparingly = 아껴서, 드물게.", "Use direct quotations sparingly", "인용은 꼭 필요할 때만.", "use sparingly", "조금만 사용하다"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:plagiarism"],
          audio: "Lecturer: Most plagiarism isn't deliberate. It usually happens when students take notes carelessly and forget which words were their own.",
          options: ["Most plagiarism comes from careless note-taking.", "Most plagiarism is deliberate cheating.", "Taking notes causes no problems."], answers: ["Most plagiarism comes from careless note-taking."],
          feedback: fb("deliberate = 의도적인.", "It usually happens when students take notes carelessly", "노트 작성 시 출처 표시.", "by accident", "실수로"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "vocab:paraphrase"],
          target: "Lecturer: What will you do differently in your next essay?", promptKo: "paraphrase, cite, quotation, citation, reference 중 두 단어 이상을 써서 계획을 말하세요.",
          requirements: [
            { pattern: "\\b(paraphrase|paraphrasing|cite|citing|citation|citations|quotation|quotations|reference|references|bibliography)\\b[^.]*\\b(paraphrase|paraphrasing|cite|citing|citation|citations|quotation|quotations|reference|references|bibliography|source|sources)\\b", label: "인용 어휘 두 개" },
          ],
          feedback: fb("구체적 계획.", "I'll paraphrase more instead of quoting, and I'll note the source of every idea so that I can cite it properly.", "so that = ~하도록.", "cite it properly", "제대로 출처를 밝히다"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a literature summary", titleKo: "쓰기: 문헌 요약",
      objective: "한 주제에 대한 여러 연구를 요약하는 문헌 요약 단락을 씁니다. 전달 동사(found, argued, reported), 바꿔 쓰기, 비인칭 학술 문체, 출처 표시(저자, 연도)를 사용합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:avoiding-plagiarism"], prompt: "Which sentence correctly reports a source?",
          options: [
            { text: "Chabris (1999) concluded that any effect was small.", why: "정답. 저자 (연도) + 전달 동사." },
            { text: "Any effect was small.", why: "누구의 결론인지 밝히지 않아 자기 주장처럼 보입니다. Chabris (1999) concluded that을 붙이세요." },
            { text: "Chabris says in 1999 any effect small.", why: "문법과 형식이 틀립니다." },
          ],
          answer: 0,
          feedback: fb("저자 (연도) + reporting verb.", "Chabris (1999) concluded that any effect was small.", "과거 연구는 과거형 또는 현재형.", "Smith (2020) argues that…", "스미스(2020)는 ~라고 주장한다."),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:paraphrasing-structures"], instruction: "Paraphrase using a noun phrase as the subject.", source: "Researchers have increasingly questioned whether the effect exists.",
          answers: ["The existence of the effect has been increasingly questioned", "The existence of the effect has increasingly been questioned", "The existence of the effect has been increasingly questioned by researchers"],
          feedback: fb("whether the effect exists → the existence of the effect.", "The existence of the effect has been increasingly questioned.", "명사화 + 수동.", "the existence of", "~의 존재"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:paraphrasing-structures", "grammar:impersonal-academic-style", "grammar:avoiding-plagiarism"],
          prompt: "Write a literature summary paragraph (110–150 words) about research on the 'Mozart effect', using the reading text as your source.",
          promptKo: "읽기 지문을 출처로 삼아 '모차르트 효과' 연구에 대한 문헌 요약 단락을 110~150단어로 쓰세요. 저자(연도) 형식의 출처 표시 2회 이상, 전달 동사(found / reported / concluded / argued), 비인칭 표현(It has been / There is / This suggests), 대조 연결어(However / In contrast)를 넣고, 지문의 문장을 그대로 베끼지 마세요.",
          minWords: 110,
          requirements: [
            { pattern: "\\(\\d{4}\\)|\\b(in|et al\\.?,?) \\d{4}\\b|, \\d{4}\\)", label: "저자(연도) 출처" },
            { pattern: "\\b(found|reported|concluded|argued|showed|demonstrated|suggested|observed)\\b", label: "전달 동사" },
            { pattern: "\\b(it has been|there (is|are|has been)|this (suggests|indicates|implies|shows)|it (is|was) (found|argued|suggested|claimed))\\b", label: "비인칭 표현" },
            { pattern: "\\b(however|in contrast|by contrast|nevertheless|on the other hand)\\b", label: "대조 연결어" },
          ],
          sample: "Research on the so-called Mozart effect began with a small experiment by Rauscher, Shaw and Ky (1993), who reported that 36 students performed better on spatial reasoning tasks after listening to a Mozart sonata. Importantly, the improvement disappeared within about fifteen minutes, and the authors did not suggest that music raises general intelligence. However, later attempts to reproduce the result were largely unsuccessful. Chabris (1999) combined the findings of many studies and concluded that the effect was small, and a larger meta-analysis by Pietschnig, Voracek and Formann (2010) found little support for a specific effect of Mozart's music. It has also been argued that any short-term benefit may reflect improved mood and alertness rather than the music itself. This suggests that the popular belief in a lasting Mozart effect is not supported by the available evidence.",
          feedback: fb("출처 → 결과 → 대조 → 종합.", "Rauscher, Shaw and Ky (1993) … reported that …", "바꿔 쓰기 + 출처.", "Taken together, these studies suggest…", "종합하면 이 연구들은 ~을 시사한다."),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Avoiding plagiarism", titleKo: "표절 피하기",
      objective: "출처를 보고하는 문법 구조(According to X, X (2020) argues that, As X points out, 직접 인용과 간접 인용의 시제)를 정확히 사용하여 다른 사람의 생각을 자신의 생각과 구분합니다.",
      grammarTopicId: "avoiding-plagiarism",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:avoiding-plagiarism"], prompt: "Which reporting verb shows the writer AGREES with the source?",
          options: [
            { text: "As Smith rightly points out, …", why: "정답. rightly points out = 동의." },
            { text: "Smith claims that …", why: "claim은 거리를 두는 중립·의심의 동사입니다." },
            { text: "Smith alleges that …", why: "allege는 증거 없는 주장이라는 뉘앙스입니다." },
          ],
          answer: 0,
          feedback: fb("전달 동사 = 필자의 태도.", "As Smith rightly points out, …", "claim / allege = 거리 두기.", "As X notes, …", "X가 지적하듯, …"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:avoiding-plagiarism"], sentence: "___ to Watts et al. (2018), the association was much weaker than originally reported.",
          answers: ["According"], traps: { Accordingly: "Accordingly는 '그에 따라'라는 연결어입니다.", Due: "Due to는 원인입니다." },
          feedback: fb("According to + 출처.", "According to Watts et al. (2018), …", "et al. = 외 (3인 이상).", "according to the data", "데이터에 따르면"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:avoiding-plagiarism"], sentence: "According to Chabris (1999) argues that the effect is small.",
          answers: ["According to Chabris (1999), the effect is small", "Chabris (1999) argues that the effect is small", "According to Chabris (1999), the effect was small", "Chabris (1999) argued that the effect was small"],
          feedback: fb("According to X + 절 / X argues that.", "Chabris (1999) argues that the effect is small.", "두 구조 혼합 ✗.", "According to X, …", "X에 따르면, …"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:avoiding-plagiarism"], instruction: "Change the direct quotation into reported speech.", source: "Smith (2020) wrote: \"The results are not conclusive.\"",
          answers: ["Smith (2020) wrote that the results were not conclusive", "Smith (2020) argued that the results were not conclusive", "Smith (2020) stated that the results were not conclusive", "Smith (2020) noted that the results were not conclusive", "Smith (2020) wrote that the results are not conclusive", "Smith (2020) states that the results are not conclusive"],
          feedback: fb("직접 → 간접 인용 (따옴표 제거, that절).", "Smith (2020) wrote that the results were not conclusive.", "학술 글에서는 현재형 states도 흔함.", "X states that…", "X는 ~라고 진술한다."),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:avoiding-plagiarism"], prompt: "When must you use quotation marks?",
          options: [
            { text: "When you use the author's exact words", why: "정답." },
            { text: "When you paraphrase", why: "바꿔 쓰기에는 따옴표 대신 출처 표시." },
            { text: "Never in academic writing", why: "직접 인용 시 필요합니다." },
          ],
          answer: 0,
          feedback: fb("정확한 문구 = 따옴표 + 출처.", "As Smith notes, 'the evidence is weak' (2020, p. 4).", "페이지 번호도.", "p. = page", "쪽"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:avoiding-plagiarism"], ko: "로버츠(2021)가 지적하듯이, 표본이 너무 작았다.",
          words: ["As", "Roberts", "(2021)", "points", "out,", "the", "sample", "was", "too", "small"], answers: ["As Roberts (2021) points out, the sample was too small"],
          feedback: fb("As X points out, … = 동의하며 인용.", "As Roberts (2021) points out, the sample was too small.", "as = ~하듯이.", "As noted above, …", "위에서 언급했듯이, …"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:avoiding-plagiarism"], source: "일부 연구자들은 그 효과가 음악 자체보다 기분 때문이라고 주장해 왔다.",
          answers: ["Some researchers have argued that the effect is due to mood rather than the music itself", "Some researchers have argued that the effect is caused by mood rather than the music itself", "Some researchers have argued that the effect results from mood rather than the music itself", "Some researchers have claimed that the effect is due to mood rather than the music itself", "Some researchers have argued that the effect comes from mood rather than the music itself", "Some researchers have suggested that the effect is due to mood rather than the music itself"],
          feedback: fb("have argued that + rather than.", "Some researchers have argued that the effect is due to mood rather than the music itself.", "현재완료 = 연구 흐름.", "rather than = ~보다는", "대조"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 5 exam", titleKo: "5단원 시험",
      objective: "C1 5단원의 학술 어휘, 출처 인용 어휘, 바꿔 쓰기 구조, 비인칭 학술 문체, 표절 피하기, 학술 어휘 강세, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:impersonal-academic-style"], prompt: "Choose the most academic sentence.",
          options: [
            { text: "A considerable number of participants withdrew from the study.", why: "정답." },
            { text: "Loads of people quit the study.", why: "loads of와 quit은 말하듯 쓰는 표현입니다. 학술 글에서는 a considerable number of와 withdrew를 씁니다." },
            { text: "You'll see lots of people left.", why: "비격식이고 you를 씁니다." },
          ],
          answer: 0,
          feedback: fb("학술 어휘 + 비인칭.", "A considerable number of participants withdrew from the study.", "withdraw = 중도 탈락하다.", "drop out", "탈락하다 (비격식)"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:attribute"], sentence: "The rise in obesity has been ___ to changes in diet and lifestyle.",
          answers: ["attributed", "linked"], traps: { contributed: "contribute to는 능동으로 '기여하다'.", attribute: "수동 has been attributed." },
          feedback: fb("be attributed to = ~탓으로 여겨지다.", "The rise in obesity has been attributed to changes in diet.", "원인 귀속.", "attributed to stress", "스트레스 탓으로 여겨지는"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["vocab:comprehensive"], sentence: "The instructions were comprehensive, so everyone understood them easily.",
          answers: ["The instructions were comprehensible, so everyone understood them easily", "The instructions were clear, so everyone understood them easily"],
          feedback: fb("이해하기 쉬운 = comprehensible.", "The instructions were comprehensible.", "comprehensive = 포괄적인.", "a comprehensive guide", "종합 안내서"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["grammar:paraphrasing-structures"], prompt: "Original: 'Unemployment fell because the economy grew.' Best paraphrase?",
          options: [
            { text: "Economic growth led to a fall in unemployment.", why: "정답. 명사화 + 원인-결과 동사." },
            { text: "Unemployment fell because the economy got bigger.", why: "단어 하나만 바꿨습니다." },
            { text: "The economy fell because unemployment grew.", why: "원인과 결과는 물론 오르고 내린 것도 뒤바뀌었습니다. 경제가 성장해서 실업률이 떨어졌습니다." },
          ],
          answer: 0,
          feedback: fb("절 → 명사구 + led to.", "Economic growth led to a fall in unemployment.", "구조 변경.", "result in", "~을 초래하다"),
        },
        {
          id: `${U}-ex-e5`, type: "fill", tags: ["vocab:subsequent"], sentence: "The drug was approved in 2015, but ___ studies raised concerns about its safety.",
          answers: ["subsequent", "later", "further"], traps: { previous: "2015년 이후의 연구 → subsequent.", consequent: "consequent는 결과로 생긴입니다." },
          feedback: fb("subsequent = 그 이후의.", "subsequent studies raised concerns", "raise concerns 연어.", "subsequently", "그 후에"),
        },
        {
          id: `${U}-ex-e6`, type: "transform", tags: ["grammar:avoiding-plagiarism"], instruction: "Rewrite using 'According to …'.", source: "Pietschnig et al. (2010) found little evidence for the effect.",
          answers: ["According to Pietschnig et al. (2010), there is little evidence for the effect", "According to Pietschnig et al. (2010), there was little evidence for the effect"],
          feedback: fb("X found → According to X, there is …", "According to Pietschnig et al. (2010), there is little evidence for the effect.", "전달 동사 없이.", "According to recent studies, …", "최근 연구에 따르면, …"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:academic-word-stress"],
          audio: "analyse, analysis, analytical",
          options: ["ANalyse, aNALysis, anaLYTical", "aNAlyse, ANalysis, ANalytical", "anaLYSE, analySIS, analytiCAL"], answers: ["ANalyse, aNALysis, anaLYTical"],
          feedback: fb("파생어 강세 이동.", "ANalyse → aNALysis → anaLYTical", "-sis, -ical.", "ECOnomy → ecoNOMic", "경제 → 경제의"),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: ARTICLE, question: "Which piece of music was used in the 1993 study?",
          options: [
            { text: "Mozart's Sonata for Two Pianos in D major", why: "정답." },
            { text: "A Mozart symphony", why: "교향곡(symphony)이 아니라 피아노 두 대로 연주하는 소나타(Sonata for Two Pianos)였습니다." },
            { text: "Relaxation music", why: "비교 조건 중 하나는 휴식 안내문이었습니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "Mozart's Sonata for Two Pianos in D major", "조건 비교: sonata / relaxation / silence.", "a control condition", "통제 조건"),
        },
        {
          id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:academic-word-stress", "speaking"],
          target: "The hypothesis was not supported by the empirical evidence.",
          feedback: fb("hyPOthesis, supPORTed, emPIRical, EVidence.", "the hyPOthesis was NOT supPORTed by the emPIRical EVidence", "학술 어휘 강세.", "hypoTHETical", "가설적인"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:impersonal-academic-style", "vocab:empirical"], source: "이 주장을 뒷받침하는 실증적 증거는 거의 없다는 점에 유의해야 한다.",
          answers: ["It should be noted that there is little empirical evidence to support this claim", "It should be noted that there is little empirical evidence supporting this claim", "It should be noted that little empirical evidence supports this claim", "It must be noted that there is little empirical evidence to support this claim", "It should be noted that there is little empirical evidence for this claim"],
          feedback: fb("It should be noted that + there is little evidence.", "It should be noted that there is little empirical evidence to support this claim.", "학술 정형 표현.", "evidence to support", "뒷받침하는 증거"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "paraphrasing-structures",
      level: "C1",
      title: "Paraphrasing structures",
      titleKo: "바꿔 쓰기 구조 (품사·태·절 전환)",
      concept:
        "좋은 바꿔 쓰기(paraphrase)는 원문의 의미를 유지하면서 단어와 문장 구조를 모두 자신의 것으로 바꾸는 것입니다. 단어 몇 개만 동의어로 바꾸는 것(patchwriting)은 표절로 간주될 수 있습니다. C1 수준에서는 품사 바꾸기, 능동↔수동, 절↔구 전환, 주어 바꾸기, 문장 순서 바꾸기 같은 기법을 조합해 자연스럽게 다시 써야 합니다.",
      structure: {
        formulas: [
          "동사 → 명사: decide → make a decision / The decision to …",
          "형용사 → 명사: important → the importance of …",
          "능동 ↔ 수동: Researchers found … → It was found that …",
          "절 → 구: because prices rose → because of the rise in prices",
          "주어 바꾸기: Prices rose in 2022. → 2022 saw a rise in prices.",
        ],
        parts: [
          { label: "word class", ko: "품사 전환 (명사화)" },
          { label: "voice", ko: "능동태 ↔ 수동태" },
          { label: "clause ↔ phrase", ko: "절 ↔ 명사구·전치사구" },
          { label: "synonyms", ko: "동의어는 보조 수단, 단독 사용 ✗" },
        ],
        wordOrder: "바꿔 쓴 문장도 출처를 표시해야 합니다: 'Prices rose sharply (OECD, 2023).' 원문의 전문 용어나 고유 명사(spatial reasoning, meta-analysis)는 억지로 바꾸지 않고 그대로 쓰는 것이 정확합니다. 원인-결과는 led to, resulted in, was caused by, was due to 등으로 다양하게 표현할 수 있습니다.",
      },
      explanation: [
        {
          heading: "왜 구조까지 바꿔야 하는가",
          body:
            "원문 'The number of students studying abroad has increased dramatically.'를 'The number of students studying overseas has risen dramatically.'로 바꾸면 단어 두 개만 달라졌을 뿐 문장 구조는 그대로입니다. 대학과 학술지에서는 이것을 patchwriting이라 부르며, 출처를 밝혀도 부적절한 바꿔 쓰기로 봅니다. 좋은 바꿔 쓰기는 'There has been a dramatic rise in the number of students going overseas to study.'처럼 주어, 품사, 구조를 함께 바꿉니다. 이렇게 하면 원문을 제대로 이해했다는 것을 보여 주고, 자신의 글 흐름에 맞게 정보를 배치할 수 있습니다. 실제로 원문을 보지 않고 내용을 떠올려 쓴 뒤 원문과 비교하는 방법이 효과적입니다.",
        },
        {
          heading: "주요 기법",
          body:
            "첫째, 품사 전환입니다. 동사를 명사로 바꾸면 문장이 더 학술적으로 됩니다: 'The government decided to …' → 'The government's decision to …'. 둘째, 태 전환입니다: 'Scientists discovered the virus in 1983.' → 'The virus was discovered in 1983.' 셋째, 절과 구의 전환입니다: 'Because the weather was poor, …' → 'Because of the poor weather, …' / 'Owing to poor weather, …'. 넷째, 주어 바꾸기입니다. 시간이나 장소를 주어로 삼는 'The 1990s saw …', 'Seoul has experienced …' 같은 구조가 유용합니다. 다섯째, 원인-결과 표현 바꾸기입니다: 'A caused B' → 'B was the result of A' / 'A led to B'. 이 기법들을 두세 개 조합하면 원문과 확실히 다른 문장이 됩니다.",
        },
        {
          heading: "주의할 점",
          body:
            "바꿔 쓰기에서 가장 중요한 것은 의미를 바꾸지 않는 것입니다. 'Some studies suggest that …'을 'Studies prove that …'으로 바꾸면 원문보다 강한 주장이 되어 왜곡이 생깁니다. 완곡 표현(may, some, suggest)과 수량 표현(most, a few)은 원문의 강도를 그대로 유지해야 합니다. 또 동의어 사전에서 찾은 단어를 무작정 넣으면 연어가 어색해지거나 뜻이 미묘하게 바뀝니다: 'a big increase'를 'a huge increase'로 바꾸면 강도가 커집니다. 전문 용어나 고유 명사는 그대로 두는 것이 정확합니다. 마지막으로, 바꿔 썼더라도 생각의 출처는 원저자이므로 반드시 출처를 표시해야 합니다. 이것을 빠뜨리면 표절이 됩니다.",
        },
      ],
      examples: [
        { en: "Original: Prices rose sharply in 2022. → 2022 saw a sharp rise in prices.", ko: "2022년에 물가가 급등했다.", note: "주어 바꾸기 + 명사화" },
        { en: "Original: The council decided to close the library. → The council's decision to close the library …", ko: "도서관을 폐쇄하기로 한 의회의 결정 …", note: "동사 → 명사" },
        { en: "Original: Researchers found that sleep improves memory. → It was found that memory benefits from sleep.", ko: "수면이 기억에 도움이 된다는 것이 밝혀졌다.", note: "비인칭 수동" },
        { en: "Original: Because the economy grew, unemployment fell. → Economic growth led to a fall in unemployment.", ko: "경제 성장이 실업률 하락으로 이어졌다.", note: "절 → 명사구" },
        { en: "Original: It is important to sleep well. → The importance of good sleep cannot be overstated.", ko: "좋은 수면의 중요성은 아무리 강조해도 지나치지 않다.", note: "형용사 → 명사" },
        { en: "Original: Many people use smartphones. → Smartphone use is widespread.", ko: "스마트폰 사용이 널리 퍼져 있다.", note: "주어 명사화" },
      ],
      mistakes: [
        { wrong: "Prices increased sharply in 2022. (원문: Prices rose sharply in 2022.)", right: "2022 saw a sharp increase in prices.", why: "단어 하나만 바꾸면 patchwriting." },
        { wrong: "Studies prove that coffee is harmful. (원문: Some studies suggest …)", right: "Some research indicates that coffee may be harmful.", why: "원문의 강도를 바꾸지 않습니다." },
        { wrong: "The government decision of close the factory …", right: "The government's decision to close the factory …", why: "decision + to부정사." },
      ],
      comparison: {
        title: "나쁜 바꿔 쓰기 vs 좋은 바꿔 쓰기",
        headers: ["나쁜 예 (patchwriting)", "좋은 예"],
        rows: [
          { a: "단어 몇 개만 동의어로 교체", b: "품사·태·구조를 함께 변경" },
          { a: "원문 순서 그대로", b: "정보 순서를 자신의 글에 맞게" },
          { a: "강도 변화 (suggest → prove)", b: "원문의 강도 유지" },
          { a: "출처 생략", b: "항상 출처 표시" },
        ],
        summary: "의미는 그대로, 구조는 새롭게, 출처는 반드시.",
      },
    },
    {
      id: "impersonal-academic-style",
      level: "C1",
      title: "Impersonal academic style",
      titleKo: "비인칭 학술 문체",
      concept:
        "학술적 글은 개인의 감정보다 근거와 논리를 중심으로 쓰기 때문에 I think, I feel, you 같은 개인적 표현을 줄이고, It is argued that, There is evidence that, This suggests, 수동태, 명사화 같은 비인칭 구조를 많이 씁니다. 이렇게 하면 글이 객관적이고 신뢰성 있게 보입니다.",
      structure: {
        formulas: [
          "It is / can be + argued / noted / suggested + that …",
          "There is / are + 명사 (There is a growing body of evidence …)",
          "This + suggests / indicates / shows + that … (앞 내용을 가리킴)",
          "수동태: Data were collected …, It was found that …",
          "글을 주어로: This essay / This study / The findings + 동사",
        ],
        parts: [
          { label: "It is argued that", ko: "주장의 출처를 일반화" },
          { label: "There is", ko: "존재·증거 제시" },
          { label: "This + 동사", ko: "앞 문장을 요약하며 연결" },
          { label: "수동태", ko: "행위자보다 행위·결과에 초점" },
        ],
        wordOrder: "'This'만 단독으로 쓰면 무엇을 가리키는지 모호할 수 있으므로 'This finding suggests', 'This trend indicates'처럼 명사를 붙이는 것이 좋습니다. 축약형(don't, it's)은 피하고 완전한 형태(do not, it is)를 씁니다. 구동사(find out, look into)는 단일 동사(discover, investigate)로 바꿉니다.",
      },
      explanation: [
        {
          heading: "개인 표현을 줄이는 이유",
          body:
            "'I think social media is bad for teenagers.'는 개인 의견처럼 들려서 독자가 쉽게 반박할 수 있습니다. 'There is growing evidence that heavy social media use may be associated with poorer sleep among teenagers.'는 같은 생각을 근거 중심으로 표현해 훨씬 설득력이 있습니다. 학술적 글의 독자는 필자가 '어떻게 느끼는가'보다 '무엇을 근거로 그렇게 말하는가'에 관심이 있습니다. 그래서 주장의 주어를 사람에서 근거, 연구, 데이터로 옮깁니다: 'The data suggest …', 'This study demonstrates …'. 다만 최근에는 분야에 따라 'In this paper, I argue that …'처럼 필자의 입장을 분명히 밝히는 것도 허용되므로, 해당 분야의 관례를 확인하는 것이 좋습니다.",
        },
        {
          heading: "주요 구조",
          body:
            "It 구조: 'It could be argued that …', 'It should be noted that …', 'It is widely accepted that …', 'It is clear that …'. There 구조: 'There is little evidence that …', 'There are several reasons for this.' This + 명사 + 동사: 'This finding suggests …', 'This approach has several limitations.' 수동태: 'Participants were asked to …', 'The data were analysed using …'. 명사화: 'The government responded slowly.' → 'The government's slow response …'. 이 구조들은 필자를 문장 뒤로 숨기는 동시에 정보를 압축해 학술적인 밀도를 높입니다. 또 어휘도 격식 있게 바꿉니다: a lot of → a considerable number of / substantial, get → obtain, show → demonstrate, look at → examine.",
        },
        {
          heading: "과용과 균형",
          body:
            "비인칭 구조를 지나치게 많이 쓰면 문장이 길고 딱딱해지며, 누가 무엇을 했는지 불분명해집니다. 'It was decided that changes would be made to the procedure that had been established.'는 'The committee changed the procedure.'보다 읽기 어렵습니다. 행위자가 중요하면 능동태를 쓰세요. 또 'This shows'처럼 this를 단독으로 쓰면 앞의 어떤 내용을 가리키는지 모호하므로 'This result shows', 'This difference shows'처럼 명사를 붙이세요. 축약형, 감탄사, 수사 의문문, 지나친 강조어(really, so, very)도 학술적 글에서는 피하는 것이 일반적입니다. 좋은 학술 문체는 객관적이되 명료한 문체입니다.",
        },
      ],
      examples: [
        { en: "It could be argued that the policy has had little effect.", ko: "그 정책은 효과가 거의 없었다고 주장할 수 있다.", note: "It 구조" },
        { en: "There is a growing body of evidence that exercise improves mood.", ko: "운동이 기분을 개선한다는 증거가 늘어나고 있다.", note: "There 구조" },
        { en: "This finding suggests that further research is needed.", ko: "이 결과는 추가 연구가 필요함을 시사한다.", note: "This + 명사" },
        { en: "Data were collected from 500 participants.", ko: "500명의 참가자에게서 데이터가 수집되었다.", note: "수동태" },
        { en: "This essay examines three causes of the crisis.", ko: "이 글은 위기의 세 가지 원인을 살펴본다.", note: "글을 주어로" },
        { en: "It should be noted that the sample was small.", ko: "표본이 작았다는 점에 유의해야 한다.", note: "한계 지적" },
      ],
      mistakes: [
        { wrong: "I think that it's a really big problem.", right: "This appears to be a significant problem.", why: "개인 표현·축약형·강조어 줄이기." },
        { wrong: "You can see that prices went up a lot.", right: "Prices rose substantially.", why: "you, 구동사, a lot 피하기." },
        { wrong: "This shows the problem. (무엇이 this인지 불분명)", right: "This increase shows the scale of the problem.", why: "this + 명사로 명확하게." },
      ],
      comparison: {
        title: "개인적 문체 vs 비인칭 학술 문체",
        headers: ["개인적 / 비격식", "비인칭 / 학술"],
        rows: [
          { a: "I think …", b: "It could be argued that …" },
          { a: "We collected data …", b: "Data were collected …" },
          { a: "a lot of research", b: "a considerable body of research" },
          { a: "find out", b: "discover / determine" },
          { a: "It's not clear.", b: "It is not clear." },
        ],
        summary: "근거를 주어로, 개인 표현·축약형·구동사를 줄이되, 명료함을 잃지 않게.",
      },
    },
    {
      id: "avoiding-plagiarism",
      level: "C1",
      title: "Avoiding plagiarism: reporting sources",
      titleKo: "표절 피하기 (출처 보고 구조)",
      concept:
        "다른 사람의 생각을 사용할 때는 그것이 누구의 생각인지 분명히 밝혀야 합니다. 영어 학술적 글에서는 According to X, X (연도) argues that, As X points out, X's study found that 같은 출처 보고 구조와 직접 인용(따옴표), 간접 인용(바꿔 쓰기)을 사용합니다. 전달 동사의 선택은 필자가 출처에 동의하는지, 거리를 두는지도 보여 줍니다.",
      structure: {
        formulas: [
          "According to X (연도), + 절",
          "X (연도) + argues / claims / found / suggests + that + 절",
          "As X (연도) points out / notes, + 절 (필자가 동의)",
          "… + (X, 연도). → 문장 끝 괄호 인용",
          "X states that '직접 인용' (연도, p. 쪽).",
        ],
        parts: [
          { label: "neutral verbs", ko: "states, reports, notes, describes" },
          { label: "agreeing verbs", ko: "points out, rightly argues, demonstrates" },
          { label: "distancing verbs", ko: "claims, alleges, asserts" },
          { label: "et al.", ko: "저자가 3명 이상일 때 (외)" },
        ],
        wordOrder: "According to X 뒤에는 절이 바로 옵니다. 'According to X argues'처럼 두 구조를 섞지 않습니다. 전달 동사의 시제는 분야와 스타일에 따라 현재형(Smith argues)과 과거형(Smith found)을 씁니다. 일반적으로 연구의 결과는 과거형(found, reported), 저자의 주장이나 이론은 현재형(argues, suggests)이 흔합니다.",
      },
      explanation: [
        {
          heading: "표절이란 무엇인가",
          body:
            "표절은 다른 사람의 말, 아이디어, 데이터를 자신의 것처럼 제시하는 것입니다. 문장을 그대로 복사하는 것뿐 아니라, 출처 없이 바꿔 쓰는 것, 단어 몇 개만 바꾸는 patchwriting, 다른 사람의 독창적 아이디어를 출처 없이 요약하는 것도 모두 표절에 해당합니다. 대부분의 표절은 의도적이라기보다 노트를 부주의하게 작성해 어떤 문장이 자신의 것이고 어떤 문장이 원문인지 잊어버리면서 생깁니다. 그래서 자료를 읽을 때부터 직접 인용은 따옴표로, 바꿔 쓴 내용은 출처와 함께 기록하는 습관이 중요합니다. 다만 '지구는 태양 주위를 돈다'처럼 널리 알려진 상식(common knowledge)에는 출처가 필요하지 않습니다.",
        },
        {
          heading: "출처 보고 구조",
          body:
            "출처를 밝히는 방식은 크게 두 가지입니다. 저자 중심 인용은 저자를 문장의 주어로 삼습니다: 'Chabris (1999) concluded that the effect was small.' 정보 중심 인용은 내용을 먼저 쓰고 끝에 괄호로 출처를 둡니다: 'The effect appears to be small (Chabris, 1999).' 전자는 저자의 관점을 강조할 때, 후자는 사실이나 결과 자체를 강조할 때 씁니다. According to X는 출처의 내용을 중립적으로 전달합니다. 직접 인용은 원문의 정확한 표현이 중요할 때만 따옴표와 쪽 번호를 함께 써서 사용하고, 대부분은 바꿔 써서 간접 인용합니다. 저자가 3명 이상이면 첫 저자 이름 뒤에 et al.을 씁니다.",
        },
        {
          heading: "전달 동사와 필자의 태도",
          body:
            "전달 동사는 단순히 '말했다'가 아니라 필자의 평가를 담습니다. states, reports, notes, describes는 중립적입니다. points out, shows, demonstrates, rightly argues는 필자가 그 내용을 사실이나 타당한 주장으로 받아들인다는 신호입니다. claims, asserts, alleges는 필자가 거리를 두거나 의심한다는 신호입니다: 'The company claims that the product is safe.'라고 쓰면 독자는 필자가 그 말을 완전히 믿지 않는다고 느낍니다. suggests와 argues는 근거에 기반한 주장으로 중립적·긍정적입니다. 따라서 문헌 검토를 쓸 때는 각 출처에 대한 자신의 평가에 맞는 동사를 신중히 골라야 합니다. 같은 동사만 반복하지 말고 다양하게 쓰는 것도 좋은 글의 조건입니다.",
        },
      ],
      examples: [
        { en: "According to Watts et al. (2018), the association was weaker than expected.", ko: "와츠 외(2018)에 따르면, 그 연관성은 예상보다 약했다.", note: "According to" },
        { en: "Chabris (1999) concluded that any effect was small.", ko: "차브리스(1999)는 어떤 효과든 작다고 결론지었다.", note: "저자 중심" },
        { en: "The effect appears to be temporary (Rauscher et al., 1993).", ko: "그 효과는 일시적인 것으로 보인다(라우셔 외, 1993).", note: "정보 중심" },
        { en: "As Roberts (2021) points out, the sample was very small.", ko: "로버츠(2021)가 지적하듯, 표본이 매우 작았다.", note: "동의" },
        { en: "The manufacturer claims that the product is completely safe.", ko: "제조사는 그 제품이 완전히 안전하다고 주장한다.", note: "거리 두기" },
        { en: "Smith describes the results as 'promising but inconclusive' (2020, p. 12).", ko: "스미스는 그 결과를 '유망하지만 결정적이지 않다'고 묘사한다.", note: "직접 인용" },
      ],
      mistakes: [
        { wrong: "According to Smith (2020) argues that …", right: "Smith (2020) argues that … / According to Smith (2020), …", why: "두 구조를 섞지 않습니다." },
        { wrong: "(출처 없이 바꿔 씀) Music improves mood before exams.", right: "Music may improve mood before exams (Lee, 2019).", why: "바꿔 써도 출처 필요." },
        { wrong: "Smith (2020) said 'the evidence is weak'.", right: "Smith (2020) notes that 'the evidence is weak' (p. 4).", why: "직접 인용에는 쪽 번호, said는 학술적이지 않음." },
      ],
      comparison: {
        title: "전달 동사의 뉘앙스",
        headers: ["동사", "필자의 태도"],
        rows: [
          { a: "states, reports, notes", b: "중립" },
          { a: "argues, suggests", b: "근거 있는 주장 (중립~긍정)" },
          { a: "points out, demonstrates, shows", b: "동의, 사실로 수용" },
          { a: "claims, asserts, alleges", b: "거리 두기, 의심" },
        ],
        summary: "모든 빌린 생각에 출처를 밝히고, 전달 동사로 자신의 평가를 정확히 드러냅니다.",
      },
    },
  ],
  pron: [
    {
      id: "academic-word-stress",
      level: "C1",
      title: "Stress in academic words",
      titleKo: "학술 어휘 강세 (접미사 규칙)",
      sounds: [
        { symbol: "-ic / -ical", label: "바로 앞 음절에 강세: acaDEMic, emPIRical" },
        { symbol: "-ity / -tion / -sion", label: "바로 앞 음절에 강세: reliaBILity, conCLUsion" },
        { symbol: "-ology / -graphy", label: "-ol-, -og- 음절에 강세: methoDOLogy, phoTOGraphy" },
        { symbol: "/ə/", label: "강세 없는 음절은 약모음" },
      ],
      mouth:
        "강세 음절에서는 입을 크게 벌리고 모음을 길고 분명하게 냅니다. 강세 없는 음절은 입을 거의 움직이지 않고 /ə/로 약하게 처리합니다. 예를 들어 methodology /ˌmeθəˈdɒlədʒi/에서 DOL만 크게 벌리고, 나머지 -tho-, -o-, -gy는 짧고 약하게 냅니다.",
      voicing:
        "강세 음절은 더 크고, 더 길고, 음높이가 높습니다. 학술 어휘는 음절이 많아서 강세를 잘못 두면 단어를 알아듣기 어려워집니다. 특히 발표에서는 핵심 학술 어휘의 강세를 정확히 지켜야 청중이 내용을 따라올 수 있습니다.",
      koreanDifficulty:
        "한국어 화자는 긴 단어의 모든 음절을 같은 세기로 발음하는 경향이 있어 hypothesis를 [하이포테시스]처럼 평평하게 읽습니다. 또 파생어에서 강세가 이동하는 것(PHOtograph → phoTOGraphy)을 놓쳐 원래 단어의 강세를 그대로 유지하기 쉽습니다. 접미사 규칙을 알면 처음 보는 학술 어휘도 강세를 예측할 수 있습니다.",
      stress:
        "-ic, -ical, -ity, -tion, -sion, -ial, -ian은 바로 앞 음절에 강세: ecoNOMic, poLITical, possiBILity, deciSION, esSENtial. -ology, -ography, -onomy는 o 음절에: biOLogy, geOGraphy, eCONomy. -ate로 끝나는 3음절 이상 동사는 끝에서 세 번째: DEMonstrate, ILlustrate. 명사·동사 쌍은 강세가 다를 수 있습니다: an ATtribute / to atTRIBute.",
      linking:
        "empirical_evidence → [엠피리컬레비던스], academic_integrity → [아카데미킨테그리티], a_comprehensive_analysis → [어컴프리헨시버낼러시스]처럼 연결합니다.",
      intonation:
        "발표에서 새로운 학술 용어를 처음 소개할 때는 그 단어에서 음높이를 크게 떨어뜨리고 짧게 쉬어 청중이 인식할 시간을 줍니다(This is called a META-analysis ↘ | which means …).",
      examples: [
        { word: "academic", ipa: "/ˌækəˈdemɪk/", ko: "학문의" },
        { word: "academy", ipa: "/əˈkædəmi/", ko: "학원, 아카데미" },
        { word: "empirical", ipa: "/ɪmˈpɪrɪkl/", ko: "실증적인" },
        { word: "hypothesis", ipa: "/haɪˈpɒθəsɪs/", ko: "가설" },
        { word: "methodology", ipa: "/ˌmeθəˈdɒlədʒi/", ko: "방법론" },
        { word: "analysis", ipa: "/əˈnæləsɪs/", ko: "분석" },
        { word: "analytical", ipa: "/ˌænəˈlɪtɪkl/", ko: "분석적인" },
        { word: "reliability", ipa: "/rɪˌlaɪəˈbɪləti/", ko: "신뢰성" },
        { word: "comprehensive", ipa: "/ˌkɒmprɪˈhensɪv/", ko: "포괄적인" },
        { word: "bibliography", ipa: "/ˌbɪbliˈɒɡrəfi/", ko: "참고문헌" },
        { word: "attribute (v.)", ipa: "/əˈtrɪbjuːt/", ko: "~의 탓으로 돌리다" },
      ],
    },
  ],
  vocab: [
    {
      id: "empirical", word: "empirical", ko: "경험적인, 실증적인", ipa: "/ɪmˈpɪrɪkl/", pos: "adjective", level: "C1",
      examples: [
        { en: "There is little empirical evidence for the theory.", ko: "그 이론에 대한 실증적 증거는 거의 없다." },
        { en: "The book combines theory with empirical research.", ko: "그 책은 이론과 실증 연구를 결합한다." },
      ],
      synonyms: ["observed", "experimental", "evidence-based"], antonyms: ["theoretical", "speculative"], collocations: ["empirical evidence", "empirical research", "empirical data", "empirical study"],
      mistake: "강세 em-PIR-i-cal.",
      usage: "관찰이나 실험에 근거한.", register: "학술",
    },
    {
      id: "coherent", word: "coherent", ko: "일관성 있는, 논리 정연한", ipa: "/kəʊˈhɪərənt/", pos: "adjective", level: "C1",
      examples: [
        { en: "The essay presents a clear and coherent argument.", ko: "그 에세이는 명확하고 논리 정연한 주장을 제시한다." },
        { en: "The government lacks a coherent strategy.", ko: "정부는 일관된 전략이 부족하다." },
      ],
      synonyms: ["logical", "consistent", "well-organised"], antonyms: ["incoherent", "confused"], collocations: ["a coherent argument", "a coherent strategy", "a coherent whole"],
      mistake: "명사 coherence. cohesive(결속력 있는)와 구별.",
      usage: "생각이나 글의 각 부분이 논리적으로 연결된.",
    },
    {
      id: "comprehensive", word: "comprehensive", ko: "포괄적인, 종합적인", ipa: "/ˌkɒmprɪˈhensɪv/", pos: "adjective", level: "C1",
      examples: [
        { en: "The report provides a comprehensive review of the evidence.", ko: "그 보고서는 증거에 대한 포괄적인 검토를 제공한다." },
        { en: "We offer comprehensive insurance.", ko: "저희는 종합 보험을 제공합니다." },
      ],
      synonyms: ["thorough", "complete", "extensive"], antonyms: ["limited", "partial"], collocations: ["a comprehensive review", "a comprehensive guide", "comprehensive coverage"],
      mistake: "comprehensible(이해할 수 있는)과 구별.",
      usage: "모든 또는 거의 모든 요소를 포함하는.",
    },
    {
      id: "inherent", word: "inherent", ko: "내재된, 고유한", ipa: "/ɪnˈhɪərənt/", pos: "adjective", level: "C1",
      examples: [
        { en: "There are risks inherent in any investment.", ko: "모든 투자에는 위험이 내재되어 있다." },
        { en: "The system has an inherent weakness.", ko: "그 시스템에는 고유한 약점이 있다." },
      ],
      synonyms: ["intrinsic", "built-in", "innate"], antonyms: ["external", "extrinsic"], collocations: ["inherent in", "an inherent risk", "inherently"],
      mistake: "inherit(물려받다)과 혼동 주의.",
      usage: "어떤 것의 본질적인 일부로 존재하는.", register: "학술",
    },
    {
      id: "subsequent", word: "subsequent", ko: "그 이후의, 다음의", ipa: "/ˈsʌbsɪkwənt/", pos: "adjective", level: "C1",
      examples: [
        { en: "Subsequent studies failed to confirm the result.", ko: "이후의 연구들은 그 결과를 확인하지 못했다." },
        { en: "The problem was fixed in subsequent versions.", ko: "그 문제는 이후 버전에서 수정되었다." },
      ],
      synonyms: ["later", "following", "succeeding"], antonyms: ["previous", "prior", "preceding"], collocations: ["subsequent studies", "subsequent years", "subsequent to (= after)", "subsequently"],
      mistake: "강세 SUB-se-quent. consequent(결과로 생긴)와 구별.",
      usage: "어떤 일 다음에 일어나는.", register: "격식",
    },
    {
      id: "paradigm", word: "paradigm", ko: "패러다임, 전형", ipa: "/ˈpærədaɪm/", pos: "noun", level: "C1",
      examples: [
        { en: "The internet created a new paradigm for communication.", ko: "인터넷은 소통의 새로운 패러다임을 만들었다." },
        { en: "Einstein's theory led to a paradigm shift in physics.", ko: "아인슈타인의 이론은 물리학의 패러다임 전환을 이끌었다." },
      ],
      synonyms: ["model", "framework", "pattern"], antonyms: [], collocations: ["a paradigm shift", "a new paradigm", "the dominant paradigm"],
      mistake: "발음 /ˈpærədaɪm/ (g 묵음).",
      usage: "한 시대나 분야의 사고방식의 틀.", register: "학술",
    },
    {
      id: "paraphrase", word: "paraphrase", ko: "바꿔 쓰다; 바꿔 쓴 글", ipa: "/ˈpærəfreɪz/", pos: "verb / noun", level: "C1",
      examples: [
        { en: "Try to paraphrase the passage in your own words.", ko: "그 구절을 자신의 말로 바꿔 써 보세요." },
        { en: "A good paraphrase keeps the original meaning.", ko: "좋은 바꿔 쓰기는 원래 의미를 유지한다." },
      ],
      synonyms: ["rephrase", "reword", "restate"], antonyms: ["quote directly"], collocations: ["paraphrase a source", "a close paraphrase", "in your own words"],
      mistake: "paraphrase해도 출처는 밝혀야 함.",
      usage: "원문의 의미를 유지하면서 다른 말로 표현하는 것.",
    },
    {
      id: "plagiarism", word: "plagiarism", ko: "표절", ipa: "/ˈpleɪdʒərɪzəm/", pos: "noun", level: "C1",
      examples: [
        { en: "The student was accused of plagiarism.", ko: "그 학생은 표절 혐의를 받았다." },
        { en: "Universities use software to detect plagiarism.", ko: "대학들은 표절을 적발하기 위해 소프트웨어를 사용한다." },
      ],
      synonyms: ["copying", "intellectual theft"], antonyms: ["originality"], collocations: ["accused of plagiarism", "detect plagiarism", "avoid plagiarism"],
      mistake: "동사 plagiarise (미 plagiarize). 발음 [플레이저리즘].",
      usage: "남의 말이나 생각을 출처 없이 자기 것처럼 쓰는 것.",
    },
    {
      id: "attribute", word: "attribute", ko: "(~의) 탓·덕으로 돌리다; 속성", ipa: "/əˈtrɪbjuːt/ (v.) · /ˈætrɪbjuːt/ (n.)", pos: "verb / noun", level: "C1",
      examples: [
        { en: "The quotation is often attributed to Einstein.", ko: "그 인용구는 흔히 아인슈타인의 말로 여겨진다." },
        { en: "Patience is an important attribute for a teacher.", ko: "인내심은 교사에게 중요한 자질이다." },
      ],
      synonyms: ["credit", "ascribe", "quality (n.)"], antonyms: [], collocations: ["be attributed to", "attribute sth to sth", "a key attribute"],
      mistake: "동사 at-TRIB-ute / 명사 AT-tri-bute 강세 구별.",
      usage: "원인이나 출처를 어떤 사람·것에 돌리는 것.",
    },
    {
      id: "quotation", word: "quotation", ko: "인용(구)", ipa: "/kwəʊˈteɪʃn/", pos: "noun", level: "C1",
      examples: [
        { en: "Use quotation marks for direct quotations.", ko: "직접 인용에는 따옴표를 사용하세요." },
        { en: "The essay begins with a quotation from Shakespeare.", ko: "그 에세이는 셰익스피어의 인용구로 시작한다." },
      ],
      synonyms: ["quote (비격식)", "citation", "excerpt"], antonyms: ["paraphrase"], collocations: ["a direct quotation", "quotation marks", "a famous quotation"],
      mistake: "동사 quote, 명사는 격식에서 quotation.",
      usage: "다른 사람의 말이나 글을 그대로 옮긴 것.",
    },
    {
      id: "bibliography", word: "bibliography", ko: "참고문헌 목록", ipa: "/ˌbɪbliˈɒɡrəfi/", pos: "noun", level: "C1",
      examples: [
        { en: "Include all your sources in the bibliography.", ko: "모든 출처를 참고문헌 목록에 포함하세요." },
        { en: "The book has an extensive bibliography.", ko: "그 책에는 방대한 참고문헌 목록이 있다." },
      ],
      synonyms: ["reference list", "works cited"], antonyms: [], collocations: ["an annotated bibliography", "compile a bibliography"],
      mistake: "biography(전기)와 혼동 주의.",
      usage: "글에서 참고한 자료의 목록.", register: "학술",
    },
    {
      id: "citation", word: "citation", ko: "인용, 출처 표기", ipa: "/saɪˈteɪʃn/", pos: "noun", level: "C1",
      examples: [
        { en: "Every claim in your essay needs a citation.", ko: "에세이의 모든 주장에는 출처 표기가 필요하다." },
        { en: "The paper has received over 1,000 citations.", ko: "그 논문은 1,000회 이상 인용되었다." },
      ],
      synonyms: ["reference", "source"], antonyms: [], collocations: ["an in-text citation", "citation style", "need a citation"],
      mistake: "동사 cite /saɪt/ (site, sight와 동음).",
      usage: "출처를 밝히는 표기, 또는 다른 글에서 인용된 횟수.",
    },
  ],
};
