import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c2-u11";

const NEW_WORDS =
  "How new words are born\nEnglish gains new words all the time, but very few are created completely from nothing. Most new words are built from old material in a handful of predictable ways.\nThe most common method is derivation: adding prefixes and suffixes to existing words. From 'friend' we get 'unfriend', 'friendly' and 'friendship'. Compounding, joining two words together, is almost as productive: 'smartphone', 'screenshot' and 'website' all began as two separate words.\nA third method is conversion, where a word simply changes its word class without changing its form. Nouns become verbs all the time: we 'text' a friend, 'email' a colleague and 'google' a question. In 2006, the Oxford English Dictionary added 'google' as a verb, recognising how quickly a company name had become ordinary vocabulary.\nBlending combines parts of two words. 'Brunch' (breakfast + lunch) appeared in Britain in the 1890s, and 'smog' (smoke + fog) in the early twentieth century. The writer Lewis Carroll was fond of such words; in Through the Looking-Glass (1871) he invented 'chortle', usually explained as a mix of 'chuckle' and 'snort', and he even described such words as 'portmanteaus', after a suitcase with two compartments.\nClipping shortens a longer word: 'influenza' became 'flu', 'examination' became 'exam', and 'weblog' became 'blog'.\nNot every new word survives. Dictionary editors usually wait until a word has been used widely, by many different people and over a period of time, before including it. When the Oxford dictionaries chose 'selfie' as their Word of the Year in 2013, they did so because its use had grown dramatically. Many other coinages, however, disappear almost as quickly as they arrive.";

export const c2u11: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Prefixes in action", titleKo: "접두사로 만든 어휘",
      objective: "의미를 바꾸는 접두사(counter-, mis-, over-, under-, inter-, pseudo-)로 만든 C2 어휘를 익히고, 접두사로 뜻을 추론합니다.",
      vocabIds: ["counterproductive", "misinterpret", "overestimate", "underrate", "interdependent", "pseudoscience"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:counterproductive"], prompt: "Shouting at children to make them calm down is often ___: it makes them more upset.",
          options: [
            { text: "counterproductive", why: "정답. 원하는 것과 반대 결과를 낳는." },
            { text: "productive", why: "productive는 '효과적인'입니다. 더 화나게 하니 '역효과를 내는' counterproductive입니다." },
            { text: "reproductive", why: "reproductive는 '생식의'입니다. 더 화나게 하니 '역효과를 내는' counterproductive입니다." },
          ],
          answer: 0,
          feedback: fb("counter- = 반대.", "Shouting is often counterproductive.", "counterattack, counterargument.", "counterproductive", "역효과를 낳는"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:misinterpret"], sentence: "Please don't ___ my silence as agreement; I just need time to think.",
          answers: ["misinterpret", "misread", "misunderstand"], traps: { interpret: "mis-를 붙여야 '잘못 해석하다'.", disinterpret: "dis-가 아니라 mis-입니다." },
          feedback: fb("mis- = 잘못.", "Don't misinterpret my silence as agreement.", "misinterpret A as B.", "misinterpret", "오해하다"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:underrate"], prompt: "'She's a seriously underrated writer.' This means she is…",
          options: [
            { text: "better than most people think", why: "정답. under- = 덜, 낮게." },
            { text: "very famous and popular", why: "underrated는 저평가된 것입니다." },
            { text: "a bad writer", why: "실력보다 평가가 낮다는 뜻입니다." },
          ],
          answer: 0,
          feedback: fb("underrate ↔ overrate.", "She's a seriously underrated writer.", "under- = 아래, 부족.", "underrated", "저평가된"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:overestimate"], sentence: "We over-estimated how much time we had, so we missed the train.",
          answers: ["We overestimated how much time we had, so we missed the train"],
          feedback: fb("overestimate는 한 단어.", "We overestimated how much time we had.", "over- 접두사는 보통 붙여 씀.", "overestimate", "과대평가하다"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:interdependent"], sentence: "The world's economies are now deeply ___: a crisis in one country quickly affects others.",
          answers: ["interdependent", "interconnected", "intertwined"], traps: { independent: "independent는 독립적인, 반대 의미입니다.", dependent: "inter-(서로)가 필요합니다." },
          feedback: fb("inter- = 서로, 사이.", "The world's economies are deeply interdependent.", "international, interact.", "interdependent", "상호 의존적인"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:pseudoscience"], ko: "점성술은 흔히 사이비 과학으로 여겨진다.",
          words: ["Astrology", "is", "widely", "regarded", "as", "a", "pseudoscience"], answers: ["Astrology is widely regarded as a pseudoscience"],
          feedback: fb("pseudo- = 가짜의.", "Astrology is widely regarded as a pseudoscience.", "p 묵음 /ˈsjuːdəʊ/.", "pseudoscience", "사이비 과학"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:overestimate", "vocab:underrate"], source: "우리는 종종 단기적 변화는 과대평가하고 장기적 변화는 과소평가한다.",
          answers: ["We often overestimate short-term change and underestimate long-term change", "We often overestimate change in the short term and underestimate it in the long term", "We tend to overestimate short-term change and underestimate long-term change", "We often overestimate short-term changes and underestimate long-term ones", "We frequently overestimate short-term change and underestimate long-term change"],
          feedback: fb("over- / under- 대조.", "We often overestimate short-term change and underestimate long-term change.", "underestimate(과소평가)도 under-.", "short-term / long-term", "단기 / 장기"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Suffixes and word class", titleKo: "접미사와 품사",
      objective: "접미사가 품사를 바꾸는 방식(-ise/-ify → 동사, -ness/-ity/-ment → 명사, -able/-ous/-ive → 형용사, -ly → 부사)을 익히고, 문장 안에서 알맞은 품사를 만듭니다.",
      grammarTopicId: "suffixes-word-class",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:suffixes-word-class"], prompt: "Which suffix turns the adjective 'modern' into a verb?",
          options: [
            { text: "-ise (modernise)", why: "정답. -ise/-ize = ~화하다." },
            { text: "-ness (modernness)", why: "-ness는 명사를 만듭니다." },
            { text: "-ly (modernly)", why: "-ly는 부사를 만듭니다." },
          ],
          answer: 0,
          feedback: fb("-ise / -ize = 동사.", "modern → modernise", "미국식 -ize.", "modernise", "현대화하다"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:suffixes-word-class"], sentence: "The ___ (rely) of the data is questionable.",
          answers: ["reliability"], traps: { reliable: "주어 자리에는 명사가 필요합니다.", reliance: "reliance는 의존이고, 신뢰성은 reliability." },
          feedback: fb("rely → reliable → reliability.", "The reliability of the data is questionable.", "-able → -ability.", "reliability", "신뢰성"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:suffixes-word-class"], sentence: "Her explain was very clearly.",
          answers: ["Her explanation was very clear"],
          feedback: fb("명사 explanation + 형용사 clear.", "Her explanation was very clear.", "be 뒤에는 형용사.", "explanation", "설명"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:suffixes-word-class"], instruction: "Rewrite using the noun form of 'aware'.", source: "People are not aware enough of the problem.",
          answers: ["There is not enough awareness of the problem", "There isn't enough awareness of the problem", "Awareness of the problem is low", "There is a lack of awareness of the problem", "People lack awareness of the problem"],
          feedback: fb("aware → awareness.", "There isn't enough awareness of the problem.", "-ness = 상태 명사.", "raise awareness", "인식을 높이다"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:suffixes-word-class"], prompt: "Which word is an adjective?",
          options: [
            { text: "sustainable", why: "정답. -able = 형용사." },
            { text: "sustainability", why: "-ity로 끝나면 명사입니다. 형용사를 만드는 꼬리는 -able입니다." },
            { text: "sustain", why: "sustain은 '지속시키다'라는 동사입니다. 형용사는 -able을 붙인 sustainable입니다." },
          ],
          answer: 0,
          feedback: fb("sustain → sustainable → sustainability.", "sustainable development", "단어군 익히기.", "sustainable", "지속 가능한"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:suffixes-word-class"], ko: "우리는 절차를 단순화하고 그 효율성을 높여야 한다.",
          words: ["We", "need", "to", "simplify", "the", "process", "and", "improve", "its", "efficiency"], answers: ["We need to simplify the process and improve its efficiency"],
          feedback: fb("simple → simplify / efficient → efficiency.", "simplify the process and improve its efficiency", "-ify 동사, -cy 명사.", "simplify", "단순화하다"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:suffixes-word-class"], source: "그 정책의 효과성은 아직 증명되지 않았다.",
          answers: ["The effectiveness of the policy has not yet been proven", "The policy's effectiveness has not been proven yet", "The effectiveness of the policy has not been proved yet", "The effectiveness of the policy is not yet proven", "The policy's effectiveness has yet to be proven"],
          feedback: fb("effective → effectiveness.", "The effectiveness of the policy has not yet been proven.", "effect(결과)와 구별.", "effectiveness", "효과성"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: stress in derived words", titleKo: "발음: 파생어의 강세 이동",
      objective: "접미사가 붙으면서 강세가 이동하는 패턴(PHOtograph → phoTOgraphy → photoGRAPHic, ECOnomy → ecoNOMic)과 강세가 이동하지 않는 접미사(-ness, -ment, -ful)를 구별해 발음합니다.",
      pronunciationId: "derived-word-stress",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:derived-word-stress"], prompt: "Where is the stress in 'photography'?",
          options: [
            { text: "pho-TOG-ra-phy", why: "정답. -y 앞 세 번째 음절(-graphy)." },
            { text: "PHO-to-gra-phy", why: "photograph와 강세가 다릅니다." },
            { text: "pho-to-gra-PHY", why: "마지막 음절에 강세가 오지 않습니다." },
          ],
          answer: 0,
          feedback: fb("PHOtograph → phoTOgraphy → photoGRAPHic.", "phoTOgraphy", "단어군 강세 이동.", "photography", "사진술"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:derived-word-stress", "speaking"],
          target: "The economy is growing, but economic inequality remains.",
          feedback: fb("eCOnomy / ecoNOMic.", "the eCONomy is GROWing | but ecoNOMic inEQUality reMAINS", "-ic 앞 강세.", "economic", "경제의"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:derived-word-stress", "listening"],
          audio: "She is a politician, but she rarely talks about politics.",
          options: ["poliTIcian / POlitics", "POlitician / poLItics", "politiCIAN / poliTICS"], answers: ["poliTIcian / POlitics"],
          feedback: fb("-ian 앞 강세.", "she's a poliTIcian | but she RAREly talks about POlitics", "poLITical도 다름.", "politician", "정치인"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:derived-word-stress"], prompt: "Which suffix usually does NOT move the stress?",
          options: [
            { text: "-ness (HAPpy → HAPpiness)", why: "정답. 중립 접미사." },
            { text: "-ity (Able → aBIlity)", why: "-ity는 강세를 바로 앞으로 옮깁니다." },
            { text: "-ic (Atom → aTOMic)", why: "-ic는 강세를 이동시킵니다." },
          ],
          answer: 0,
          feedback: fb("중립: -ness, -ment, -ful, -less, -ly.", "HAPpy → HAPpiness, emPLOY → emPLOYment", "강세 이동: -ic, -ity, -ion, -ical.", "neutral suffix", "중립 접미사"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:derived-word-stress", "speaking"],
          target: "It is possible, but the possibility is small.",
          feedback: fb("POSsible → possiBIlity.", "it's POSsible | but the possiBILity is SMALL", "-ity 바로 앞 강세.", "possibility", "가능성"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:derived-word-stress", "listening"],
          audio: "Communication is the key to a good relationship.",
          answers: ["Communication is the key to a good relationship.", "Communication is the key to a good relationship", "communication is the key to a good relationship"],
          feedback: fb("comMUNicate → communiCAtion.", "communiCAtion is the KEY to a GOOD reLAtionship", "-ion 앞 강세.", "communication", "의사소통"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Guess the meaning", titleKo: "말하기: 뜻 추측하기",
      objective: "처음 보는 단어를 접두사·어근·접미사와 문맥으로 분석해 뜻을 추측하고, 추론 과정을 말로 설명합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:misinterpret"],
          target: "I've never seen this word before, but I can work it out from its parts.",
          feedback: fb("work out = 알아내다.", "i've NEVer SEEN this WORD beFORE | but i can WORK it OUT from its PARTS", "추론 시작 표현.", "work out", "알아내다"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:suffixes-word-class"],
          target: "Teacher: What do you think 'unaffordable' means?", promptKo: "접두사·어근·접미사로 나누어 설명하세요 (un- means / -able means / so it probably means).",
          requirements: [
            { pattern: "\\b(means|probably|so it|must mean|i think|i guess)\\b", label: "분석 + 추론" },
          ],
          feedback: fb("부분 → 전체.", "Un- means 'not', afford is 'pay for', and -able means 'can be', so it probably means too expensive to pay for.", "so it probably means.", "so it probably means", "그러니 아마 ~라는 뜻"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Teacher: Look at the context: 'The old bridge was deemed unsalvageable and demolished.' What does 'unsalvageable' mean?", promptKo: "문맥 단서를 언급하며 뜻을 추측하세요 (from the context / because it says).",
          requirements: [
            { pattern: "\\b(context|because|it says|since|demolished)\\b", label: "문맥 단서" },
          ],
          feedback: fb("문맥 + 형태 분석.", "From the context, it must mean it couldn't be saved, because they demolished it.", "must mean = 확신 추론.", "from the context", "문맥으로 보아"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Friend: How can you be sure you're right?", promptKo: "추측이 틀릴 수 있음을 인정하고 확인 방법을 말하세요.",
          requirements: [
            { pattern: "\\b(can't be sure|not sure|might be wrong|check|dictionary|look it up|confirm)\\b", label: "확인 방법" },
          ],
          feedback: fb("추측 + 확인.", "I can't be completely sure, so I'd check it in a dictionary.", "겸손한 추론.", "look it up", "찾아보다"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "What is the most reliable way to guess an unknown word in a text?",
          options: [
            { text: "Combine word parts with clues from the surrounding context", why: "정답. 형태 + 문맥." },
            { text: "Guess from the first letter only", why: "첫 글자가 같은 단어는 너무 많습니다. 접두사, 어근, 접미사와 앞뒤 문맥을 함께 보세요." },
            { text: "Skip every unknown word", why: "핵심 단어를 놓칠 수 있습니다." },
          ],
          answer: 0,
          feedback: fb("형태 분석 + 문맥.", "word parts + context", "가장 믿을 만한 전략.", "context clues", "문맥 단서"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Neologisms", titleKo: "신조어",
      objective: "최근 영어에 들어온 신조어(selfie, staycation, hangry, binge-watch, ghosting, doomscrolling)의 의미와 형성 방식을 익힙니다.",
      vocabIds: ["selfie", "staycation", "hangry", "binge-watch", "ghosting", "doomscrolling"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:staycation"], prompt: "A 'staycation' is…",
          options: [
            { text: "a holiday spent at home or near home", why: "정답. stay + vacation." },
            { text: "a very long holiday abroad", why: "stay(머물다)와 vacation을 합친 말이므로 멀리 떠나는 휴가와 반대입니다." },
            { text: "a business trip", why: "vacation이 들어 있으니 출장이 아니라 휴가입니다. stay는 집에 머문다는 뜻입니다." },
          ],
          answer: 0,
          feedback: fb("blend: stay + vacation.", "We had a staycation this year.", "혼성어.", "staycation", "집 근처 휴가"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:hangry"], sentence: "Don't talk to me before lunch; I get really ___. (hungry + angry)",
          answers: ["hangry"], traps: { hungry: "hungry + angry를 합친 혼성어 hangry.", angry: "배고파서 화난 = hangry." },
          feedback: fb("blend: hungry + angry.", "I get really hangry.", "비격식.", "hangry", "배고파서 화난"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:ghosting"], prompt: "'He ghosted me after three dates.' What happened?",
          options: [
            { text: "He suddenly stopped all contact without explanation", why: "정답." },
            { text: "He told scary stories", why: "귀신 이야기가 아닙니다. 유령처럼 갑자기 사라져 연락을 끊었다는 말입니다." },
            { text: "He became very friendly", why: "친해진 것과 반대입니다. 유령처럼 갑자기 사라져 연락을 끊었다는 말입니다." },
          ],
          answer: 0,
          feedback: fb("conversion: ghost(명사) → ghost(동사).", "He ghosted me.", "-ing 명사 ghosting.", "ghost someone", "갑자기 연락을 끊다"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:binge-watch"], sentence: "We binged-watched the whole series in one weekend.",
          answers: ["We binge-watched the whole series in one weekend"],
          feedback: fb("과거형은 뒤에만: binge-watched.", "We binge-watched the whole series.", "복합 동사의 시제.", "binge-watch", "몰아 보다"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:doomscrolling"], sentence: "I spent two hours ___ through bad news on my phone last night.",
          answers: ["doomscrolling", "doom-scrolling", "scrolling"], traps: { "doomscroll": "spend + 시간 + -ing.", "doomed": "doomed는 불운한입니다." },
          feedback: fb("compound: doom + scroll.", "I spent two hours doomscrolling.", "spend time -ing.", "doomscrolling", "나쁜 뉴스를 계속 스크롤하기"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:selfie"], ko: "'셀피'는 2013년 옥스퍼드 올해의 단어로 선정되었다.",
          words: ["'Selfie'", "was", "chosen", "as", "the", "Oxford", "Word", "of", "the", "Year", "in", "2013"], answers: ["'Selfie' was chosen as the Oxford Word of the Year in 2013"],
          feedback: fb("self + -ie (축소 접미사).", "'Selfie' was chosen as the Oxford Word of the Year in 2013.", "-ie: 호주 영어에서 흔한 애칭 접미사.", "word of the year", "올해의 단어"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:binge-watch", "vocab:staycation"], source: "올여름에는 집에서 휴가를 보내며 드라마를 몰아 봤다.",
          answers: ["This summer I had a staycation and binge-watched dramas", "I had a staycation this summer and binge-watched dramas", "This summer we had a staycation and binge-watched TV series", "I had a staycation this summer and binge-watched a TV series", "This summer, I had a staycation and binge-watched shows"],
          feedback: fb("신조어 두 개.", "This summer I had a staycation and binge-watched dramas.", "have a staycation.", "binge-watch", "몰아 보다"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Conversion", titleKo: "품사 전환 (zero derivation)",
      objective: "형태 변화 없이 품사가 바뀌는 전환(email → to email, a must, the haves and have-nots)을 이해하고, 전환된 동사의 시제·수 일치와 명사-동사 강세 차이(a REcord / to reCORD)를 익힙니다.",
      grammarTopicId: "conversion-zero-derivation",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:conversion-zero-derivation"], prompt: "In 'Can you text me the address?', 'text' is…",
          options: [
            { text: "a verb converted from a noun", why: "정답. 형태 변화 없는 전환." },
            { text: "a noun", why: "can you + 동사입니다." },
            { text: "an adjective", why: "text 뒤에 목적어 me가 오므로 '문자를 보내다'라는 동사입니다. 형용사가 아닙니다." },
          ],
          answer: 0,
          feedback: fb("noun → verb.", "Can you text me the address?", "email, google, message도 같음.", "text someone", "문자를 보내다"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:conversion-zero-derivation"], sentence: "She ___ (google) the restaurant before booking it yesterday.",
          answers: ["googled", "Googled"], traps: { google: "과거 시제 googled.", "did google": "일반 평서문은 googled." },
          feedback: fb("전환 동사도 규칙 활용.", "She googled the restaurant.", "googled, emailed, texted.", "google", "검색하다"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:conversion-zero-derivation"], sentence: "This book is an absolute musts for any traveller.",
          answers: ["This book is an absolute must for any traveller"],
          feedback: fb("명사로 전환된 must: a must (단수).", "This book is an absolute must.", "조동사 → 명사.", "a must", "필수품"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:conversion-zero-derivation"], instruction: "Rewrite using 'chair' as a verb.", source: "She was the chairperson of the meeting.",
          answers: ["She chaired the meeting", "She chaired the meeting."],
          feedback: fb("noun → verb: chair.", "She chaired the meeting.", "간결해짐.", "chair a meeting", "회의를 주재하다"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:conversion-zero-derivation"], prompt: "Which pair shows a stress difference between noun and verb?",
          options: [
            { text: "a REcord / to reCORD", why: "정답. 명사 앞, 동사 뒤 강세." },
            { text: "an email / to email", why: "email은 명사든 동사든 앞을 강하게 읽습니다. 강세가 옮겨 가는 짝은 REcord와 reCORD입니다." },
            { text: "a text / to text", why: "text는 한 음절이라 강세가 옮겨 갈 곳이 없습니다. REcord와 reCORD를 비교해 보세요." },
          ],
          answer: 0,
          feedback: fb("2음절 명사-동사 강세 차이.", "a REcord / to reCORD, a PREsent / to preSENT", "conversion + 강세.", "record", "기록 / 기록하다"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:conversion-zero-derivation"], ko: "가진 자와 못 가진 자 사이의 격차가 커지고 있다.",
          words: ["The", "gap", "between", "the", "haves", "and", "the", "have-nots", "is", "growing"], answers: ["The gap between the haves and the have-nots is growing"],
          feedback: fb("동사 → 명사 (복수).", "the haves and the have-nots", "전환의 창의적 예.", "the haves and the have-nots", "가진 자와 못 가진 자"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:conversion-zero-derivation"], source: "회의 후에 보고서를 이메일로 보내 줄게.",
          answers: ["I'll email you the report after the meeting", "I'll email the report to you after the meeting", "I will email you the report after the meeting", "After the meeting, I'll email you the report", "I'll email you the report after the meeting."],
          feedback: fb("email (동사) + 이중 목적어.", "I'll email you the report after the meeting.", "send by email보다 간결.", "email someone something", "~에게 …을 이메일로 보내다"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: how new words are born", titleKo: "읽기: 새 단어는 어떻게 태어나는가",
      objective: "영어 단어 형성 방식(파생, 합성, 전환, 혼성, 절단)과 사전에 새 단어가 실리는 과정을 설명하는 글을 읽고 이해합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: NEW_WORDS, question: "According to the text, what is the most common method of making new words?",
          options: [
            { text: "Derivation (adding prefixes and suffixes)", why: "정답." },
            { text: "Inventing words from nothing", why: "본문은 매우 드물다고 합니다." },
            { text: "Clipping", why: "여러 방법 중 하나일 뿐입니다." },
          ],
          answer: 0,
          feedback: fb("The most common method is derivation.", "unfriend, friendly, friendship", "최상급 문장 찾기.", "derivation", "파생"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:conversion-zero-derivation"], passage: NEW_WORDS, question: "Which example shows conversion?",
          options: [
            { text: "Using 'google' as a verb", why: "정답. 명사 → 동사." },
            { text: "'smartphone'", why: "smart와 phone을 이어 붙인 합성(compounding)입니다. 전환은 형태를 바꾸지 않고 품사만 바꿉니다." },
            { text: "'flu' from 'influenza'", why: "긴 단어를 잘라 낸 절단(clipping)입니다. 전환은 형태를 바꾸지 않고 품사만 바꿉니다." },
          ],
          answer: 0,
          feedback: fb("conversion = 형태 그대로 품사 변경.", "we 'google' a question", "OED 2006년 등재.", "conversion", "품사 전환"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:blends-clipping"], passage: NEW_WORDS, question: "What is 'smog' a blend of?",
          options: [
            { text: "Smoke and fog", why: "정답." },
            { text: "Small and fog", why: "small이 아닙니다. 괄호 안에 smoke + fog라고 나옵니다. sm은 smoke의 앞부분입니다." },
            { text: "Smog is not a blend", why: "본문은 blend의 예로 듭니다." },
          ],
          answer: 0,
          feedback: fb("blend.", "'smog' (smoke + fog)", "20세기 초.", "smog", "스모그"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:blends-clipping"], passage: NEW_WORDS, question: "Why did Lewis Carroll call blended words 'portmanteaus'?",
          options: [
            { text: "A portmanteau is a suitcase with two compartments, like two words packed into one", why: "정답." },
            { text: "Because he wrote them in a suitcase", why: "가방에 넣어 쓴 것이 아니라 비유입니다. 두 칸짜리 가방처럼 두 단어를 한 단어에 담았습니다." },
            { text: "Because they were French words", why: "프랑스어라서가 아닙니다. after a suitcase with two compartments가 이유입니다." },
          ],
          answer: 0,
          feedback: fb("비유적 명명.", "after a suitcase with two compartments", "portmanteau word = 혼성어.", "portmanteau", "혼성어"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: NEW_WORDS, question: "What do dictionary editors usually wait for before including a new word?",
          options: [
            { text: "Wide use by many people over a period of time", why: "정답." },
            { text: "A request from a famous writer", why: "작가의 요청은 나오지 않습니다. wait until 뒤의 used widely, over a period of time이 답입니다." },
            { text: "Approval from the government", why: "정부의 허가는 나오지 않습니다. wait until 뒤의 used widely, over a period of time이 답입니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "used widely, by many different people and over a period of time", "사전 등재 기준.", "over a period of time", "일정 기간에 걸쳐"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "vocab:selfie"], passage: NEW_WORDS, question: "Why was 'selfie' chosen as Word of the Year in 2013?",
          options: [
            { text: "Its use had grown dramatically", why: "정답." },
            { text: "It was the oldest word in English", why: "오래된 말이 아니라 새로 생긴 말입니다. because its use had grown dramatically가 이유입니다." },
            { text: "Lewis Carroll invented it", why: "캐럴이 만든 말은 chortle입니다. selfie는 쓰임이 크게 늘어서 뽑혔습니다." },
          ],
          answer: 0,
          feedback: fb("원인 찾기.", "because its use had grown dramatically", "because 뒤가 답.", "grow dramatically", "급격히 늘다"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: a linguist explains", titleKo: "듣기: 언어학자의 설명",
      objective: "연습용 가상 언어학자 인터뷰를 듣고, 신조어 형성 방식과 언어 변화에 대한 관점을 이해합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "grammar:blends-clipping"],
          audio: "(practice interview) 'Brunch' is a classic blend: you take the beginning of 'breakfast' and the end of 'lunch'.",
          options: ["A blend combines parts of two words.", "A blend is a type of drink.", "Brunch is a clipped form of 'breakfast'."], answers: ["A blend combines parts of two words."],
          feedback: fb("blend = 앞부분 + 뒷부분.", "BRUNCH is a CLASSic BLEND", "br(eakfast) + (l)unch.", "blend", "혼성어"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "vocab:hangry"],
          audio: "Language change is not decay; it is a sign of life.",
          answers: ["Language change is not decay; it is a sign of life.", "Language change is not decay; it is a sign of life", "Language change is not decay, it is a sign of life."],
          feedback: fb("not A; B 대조.", "LANguage CHANGE is NOT deCAY | it's a SIGN of LIFE", "언어학자의 관점.", "a sign of life", "살아 있다는 증거"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:conversion-zero-derivation"],
          audio: "(practice interview) Shakespeare turned nouns into verbs all the time. People who complain about 'to impact' or 'to action' are fighting a very old habit.",
          options: ["Turning nouns into verbs has a long history in English.", "Shakespeare never used conversion.", "Conversion is a new invention."], answers: ["Turning nouns into verbs has a long history in English."],
          feedback: fb("conversion의 역사.", "SHAKEspeare TURNED NOUNS into VERBS", "오래된 습관.", "a very old habit", "아주 오래된 습관"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:blends-clipping"],
          audio: "Most people have no idea that 'bus' was once 'omnibus'.",
          answers: ["Most people have no idea that 'bus' was once 'omnibus'.", "Most people have no idea that bus was once omnibus.", "Most people have no idea that 'bus' was once 'omnibus'"],
          feedback: fb("clipping: omnibus → bus.", "MOST PEOple have NO iDEa that BUS was ONCE OMnibus", "절단의 예.", "omnibus", "합승 마차, 버스"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:hangry"],
          audio: "(practice interview) Most new words die young. Only the useful ones survive long enough to reach the dictionary.",
          options: ["Most new words disappear quickly.", "Every new word goes into the dictionary.", "Dictionaries create new words."], answers: ["Most new words disappear quickly."],
          feedback: fb("die young = 일찍 사라지다.", "MOST NEW WORDS DIE YOUNG", "생존하는 건 유용한 것뿐.", "die young", "일찍 사라지다"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "vocab:hangry"],
          target: "Interviewer: Can you think of a new word you've started using recently?", promptKo: "최근 쓰기 시작한 신조어와 그 형성 방식을 말하세요.",
          requirements: [
            { pattern: "\\b(blend|combination|from|mix|short for|comes from|made from|means)\\b", label: "형성 방식 설명" },
          ],
          feedback: fb("단어 + 형성 + 의미.", "'Hangry'. It's a blend of 'hungry' and 'angry', and it's exactly how I feel before lunch.", "개인적 예시.", "a blend of", "~의 혼성어"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: define new words", titleKo: "쓰기: 신조어 정의하기",
      objective: "세 개의 신조어를 사전처럼 정의하는 짧은 글을 씁니다. 형성 방식, 품사, 정의, 예문을 포함하고 정의 문형(refers to / is used to describe / a blend of)을 사용합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which is the best dictionary-style definition of 'staycation'?",
          options: [
            { text: "a holiday that you spend at home or near where you live, instead of travelling far", why: "정답. 범주 + 구체적 특징." },
            { text: "a really nice thing people do", why: "무엇이 좋은지 알 수 없습니다. 정의는 어떤 종류(a holiday)인지와 다른 점을 밝혀야 합니다." },
            { text: "staycation means staycation", why: "같은 단어로 설명하면 모르는 사람은 여전히 모릅니다. a holiday that …처럼 다른 말로 푸세요." },
          ],
          answer: 0,
          feedback: fb("정의 = 상위 범주 + 구별 특징.", "a holiday that you spend at home…", "a/an + 명사 + 관계절.", "definition", "정의"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:blends-clipping"], instruction: "Write one sentence explaining how 'hangry' was formed, using 'a blend of'.", source: "hangry = hungry + angry",
          answers: ["'Hangry' is a blend of 'hungry' and 'angry'", "Hangry is a blend of hungry and angry", "The word 'hangry' is a blend of 'hungry' and 'angry'", "'Hangry' is a blend of the words 'hungry' and 'angry'"],
          feedback: fb("a blend of A and B.", "'Hangry' is a blend of 'hungry' and 'angry'.", "형성 방식 설명 문형.", "a blend of", "~의 혼성어"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:blends-clipping", "grammar:conversion-zero-derivation", "vocab:hangry"],
          prompt: "Write a short article (150–190 words) defining three new or recent English words for a learner's magazine. For each word, explain how it was formed, what it means and give an example.",
          promptKo: "학습자 잡지에 실을 짧은 글로, 최근 영어 신조어 세 개를 정의하세요(150~190단어). 각 단어의 형성 방식(a blend of / comes from / formed by), 정의(refers to / means / is used to describe), 예문(for example / as in)을 포함하세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\b(a blend of|comes from|formed by|formed from|a combination of|short for|a compound of)\\b", label: "형성 방식" },
            { pattern: "\\b(refers to|means|is used to describe|describes)\\b", label: "정의" },
            { pattern: "\\b(for example|for instance|as in|e\\.g\\.)\\b", label: "예문" },
          ],
          sample: "Three new words you might hear this year\nEnglish never stands still. Here are three recent words that have moved from social media into everyday conversation.\n1. Hangry (adjective)\n'Hangry' is a blend of 'hungry' and 'angry'. It refers to the bad mood that some people fall into when they have not eaten for too long. For example: 'Sorry I snapped at you. I was a bit hangry before lunch.'\n2. Doomscrolling (noun)\nThis word is a compound of 'doom' and 'scrolling'. It is used to describe the habit of reading one piece of bad news after another on a phone or computer, often late at night, even though it makes you feel worse. As in: 'I stayed up until two doomscrolling about the election.'\n3. Ghost (verb)\n'Ghost' comes from the noun, but here it is used as a verb, an example of conversion. To ghost someone means to end a relationship by suddenly stopping all communication without explanation. For instance: 'We'd been on three dates, and then he just ghosted me.'\nWill these words last? Only time will tell, but they are certainly useful.",
          feedback: fb("소개 → 단어별(형성·정의·예문) → 마무리.", "'Hangry' is a blend of 'hungry' and 'angry'.", "일관된 형식.", "only time will tell", "시간이 말해 줄 것이다"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Blends and clipping", titleKo: "혼성어와 절단어",
      objective: "두 단어의 일부를 합친 혼성어(brunch, smog, motel, Brexit)와 긴 단어를 줄인 절단어(flu, exam, phone, fridge)의 형성 방식, 격식 차이, 철자 변화(refrigerator → fridge)를 익힙니다.",
      grammarTopicId: "blends-clipping",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:blends-clipping"], prompt: "'Motel' is a blend of…",
          options: [
            { text: "motor + hotel", why: "정답." },
            { text: "mother + hotel", why: "mother가 아니라 자동차를 뜻하는 motor입니다. 운전자가 묵는 호텔에서 온 말입니다." },
            { text: "motel is a clipped word", why: "절단어가 아니라 혼성어입니다." },
          ],
          answer: 0,
          feedback: fb("mo(tor) + (h)otel.", "motel = motor + hotel", "자동차 여행자용 숙소.", "motel", "모텔"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:blends-clipping"], sentence: "'Fridge' is a clipped form of '___'.",
          answers: ["refrigerator"], traps: { freezer: "freezer는 다른 단어입니다.", frigerator: "원래 단어는 refrigerator입니다." },
          feedback: fb("절단 + 철자 변화(d 추가).", "refrigerator → fridge", "발음을 반영한 철자.", "fridge", "냉장고"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:blends-clipping"], sentence: "Please return the completed questionnaire to the lab by Friday. (formal letter from a university)",
          answers: ["Please return the completed questionnaire to the laboratory by Friday", "Please return the completed questionnaire to the laboratory by Friday."],
          feedback: fb("격식 글에서는 절단어 대신 원형.", "to the laboratory", "lab, exam, info는 비격식.", "laboratory", "실험실"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:blends-clipping"], instruction: "Rewrite in an informal style using clipped words.", source: "I have an examination in mathematics after my telephone call.",
          answers: ["I've got a maths exam after my phone call", "I have a maths exam after my phone call", "I've got a math exam after my phone call", "I have a math exam after my phone call"],
          feedback: fb("examination → exam, mathematics → maths, telephone → phone.", "I've got a maths exam after my phone call.", "영국 maths / 미국 math.", "maths", "수학"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:blends-clipping"], prompt: "Which word is formed by clipping the END of a word?",
          options: [
            { text: "ad (from advertisement)", why: "정답. 뒷부분 절단." },
            { text: "plane (from aeroplane)", why: "aeroplane의 앞부분 aero를 잘랐습니다. 뒤를 자른 것은 ad(vertisement)입니다." },
            { text: "flu (from influenza)", why: "앞뒤 모두 절단입니다." },
          ],
          answer: 0,
          feedback: fb("뒤 절단 / 앞 절단 / 앞뒤 절단.", "ad, phone(앞), flu(앞뒤)", "phone은 telephone의 앞 절단.", "clipping", "절단"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:blends-clipping"], ko: "'브렉시트'는 영국(Britain)과 탈퇴(exit)의 혼성어다.",
          words: ["'Brexit'", "is", "a", "blend", "of", "'Britain'", "and", "'exit'"], answers: ["'Brexit' is a blend of 'Britain' and 'exit'"],
          feedback: fb("Br(itain) + exit.", "'Brexit' is a blend of 'Britain' and 'exit'.", "정치 신조어.", "a blend of", "~의 혼성어"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:blends-clipping"], source: "'블로그'는 '웹로그'를 줄인 말이다.",
          answers: ["'Blog' is short for 'weblog'", "'Blog' is a shortened form of 'weblog'", "Blog is short for weblog", "'Blog' is a clipped form of 'weblog'", "The word 'blog' is short for 'weblog'"],
          feedback: fb("be short for = ~의 줄임말.", "'Blog' is short for 'weblog'.", "we(b)log → blog.", "be short for", "~의 줄임말이다"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 11 exam", titleKo: "11단원 시험",
      objective: "C2 11단원의 접두사·접미사, 파생어 강세, 품사 전환, 혼성어·절단어, 신조어, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["vocab:pseudoscience"], prompt: "The prefix 'pseudo-' means…",
          options: [
            { text: "false or pretended", why: "정답." },
            { text: "very large", why: "그것은 mega-입니다." },
            { text: "before", why: "그것은 pre-입니다." },
          ],
          answer: 0,
          feedback: fb("pseudo- = 가짜.", "pseudoscience, pseudonym", "p 묵음.", "pseudonym", "필명"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:suffixes-word-class"], sentence: "We need to raise public ___ (aware) of the issue.",
          answers: ["awareness"], traps: { aware: "raise + 명사 awareness." },
          feedback: fb("-ness 명사.", "raise public awareness", "고정 연어.", "raise awareness", "인식을 높이다"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:conversion-zero-derivation"], sentence: "I'll text to you when I arrive.",
          answers: ["I'll text you when I arrive"],
          feedback: fb("text + 사람 (to ✗).", "I'll text you when I arrive.", "전환 동사의 목적어.", "text someone", "문자하다"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["pron:derived-word-stress"], prompt: "Where is the stress in 'economic'?",
          options: [
            { text: "e-co-NOM-ic", why: "정답. -ic 앞." },
            { text: "E-co-nom-ic", why: "-ic 규칙에 맞지 않습니다." },
            { text: "e-CO-nom-ic", why: "economy의 강세입니다." },
          ],
          answer: 0,
          feedback: fb("-ic 앞 음절.", "ecoNOMic", "eCONomy와 다름.", "economic", "경제의"),
        },
        {
          id: `${U}-ex-e5`, type: "transform", tags: ["grammar:blends-clipping"], instruction: "Write the clipped form.", source: "influenza",
          answers: ["flu", "Flu", "the flu"],
          feedback: fb("앞뒤 절단.", "influenza → flu", "the flu로 흔히 씀.", "flu", "독감"),
        },
        {
          id: `${U}-ex-e6`, type: "listen", mode: "choose", tags: ["listening", "vocab:ghosting"],
          audio: "She didn't reply to any of my messages for a month. I think she ghosted me.",
          options: ["She stopped contact without explanation.", "She sent too many messages.", "She is afraid of ghosts."], answers: ["She stopped contact without explanation."],
          feedback: fb("ghost (동사).", "i THINK she GHOSTed me", "conversion 신조어.", "ghost", "잠수 타다"),
        },
        {
          id: `${U}-ex-e7`, type: "order", tags: ["vocab:counterproductive"], ko: "지나친 규제는 역효과를 낳을 수 있다.",
          words: ["Too", "much", "regulation", "can", "be", "counterproductive"], answers: ["Too much regulation can be counterproductive"],
          feedback: fb("counter- 형용사.", "Too much regulation can be counterproductive.", "can be = ~일 수 있다.", "regulation", "규제"),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: NEW_WORDS, question: "Which word did Lewis Carroll invent, according to the text?",
          options: [
            { text: "chortle", why: "정답." },
            { text: "brunch", why: "1890년대 영국에서 등장했다고만 합니다." },
            { text: "selfie", why: "2013년 올해의 단어입니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "he invented 'chortle'", "chuckle + snort.", "chortle", "깔깔 웃다"),
        },
        {
          id: `${U}-ex-e9`, type: "translate", direction: "ko-en", tags: ["vocab:misinterpret", "vocab:underrate"], source: "그의 침묵을 오해하지 마. 그는 저평가된 사람이야.",
          answers: ["Don't misinterpret his silence. He's underrated", "Don't misinterpret his silence; he's an underrated person", "Don't misinterpret his silence. He is underrated", "Don't misread his silence. He's underrated", "Don't misinterpret his silence - he's underrated"],
          feedback: fb("mis- + under-.", "Don't misinterpret his silence. He's underrated.", "접두사 의미 활용.", "underrated", "저평가된"),
        },
        {
          id: `${U}-ex-e10`, type: "speak", mode: "respond", tags: ["speaking", "grammar:suffixes-word-class"],
          target: "Teacher: Guess what 'irreplaceable' means.", promptKo: "접사를 분석해 뜻을 추측하세요.",
          requirements: [
            { pattern: "\\b(means|probably|so it|ir-|im-|un-|-able|not|can't be|cannot be)\\b", label: "접사 분석" },
          ],
          feedback: fb("ir- + replace + -able.", "Ir- means 'not', replace is 'put something new in its place', and -able means 'can be', so it means it can't be replaced.", "부분 → 의미.", "irreplaceable", "대체할 수 없는"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "suffixes-word-class",
      level: "C2",
      title: "Suffixes and word class",
      titleKo: "접미사와 품사 변화",
      concept:
        "영어에서는 접미사가 단어의 품사를 결정하는 경우가 많습니다. -ise/-ize, -ify, -en은 동사를, -ness, -ity, -ment, -tion, -ance/-ence, -cy는 명사를, -able/-ible, -ous, -ive, -al, -ful, -less는 형용사를, -ly는 주로 부사를 만듭니다. C2 수준에서는 단어군(rely → reliable → reliability → reliably)을 통째로 익히고, 문장 안에서 필요한 품사를 정확히 골라 쓸 수 있어야 합니다.",
      structure: {
        formulas: [
          "동사: -ise/-ize (modernise), -ify (simplify), -en (widen)",
          "명사: -ness (awareness), -ity (reliability), -ment (development), -tion (explanation), -ance/-ence (reliance), -cy (efficiency)",
          "형용사: -able/-ible (sustainable), -ous (dangerous), -ive (effective), -al (economical), -ful/-less",
          "부사: 형용사 + -ly (effectively)",
        ],
        parts: [
          { label: "verb suffix", ko: "~화하다, ~하게 만들다" },
          { label: "noun suffix", ko: "상태, 성질, 행위, 결과" },
          { label: "adjective suffix", ko: "~할 수 있는, ~한 성질의" },
        ],
        wordOrder: "철자 변화에 주의합니다: rely → reliable(y → i), explain → explanation(ai → a), simple → simplify(e 탈락), able → ability(le → il). 같은 어근에서 뜻이 다른 명사가 나오기도 합니다: reliance(의존) vs reliability(신뢰성).",
      },
      explanation: [
        {
          heading: "단어군으로 익히기",
          body:
            "하나의 어근에서 여러 품사가 파생됩니다. 'sustain'(지속시키다) → 'sustainable'(지속 가능한) → 'sustainability'(지속 가능성) → 'sustainably'(지속 가능하게)처럼 단어군 전체를 함께 익히면 쓰기와 말하기에서 문장 구조에 맞게 단어를 자유롭게 바꿀 수 있습니다. 한국인 학습자는 의미는 알지만 품사를 틀려 'Her explain was very clearly'처럼 쓰는 실수를 자주 합니다. 주어 자리에는 명사(explanation), be 동사 뒤에는 형용사(clear), 동사를 꾸밀 때는 부사(clearly)가 필요하다는 기본 원칙을 늘 확인하세요.",
        },
        {
          heading: "명사화와 학술 문체",
          body:
            "학술 글과 공식 문서에서는 동사나 형용사를 명사로 바꾼 표현이 많이 쓰입니다: 'People are not aware of the problem' → 'There is a lack of awareness of the problem'; 'The policy is effective' → 'the effectiveness of the policy'. 이렇게 하면 문장이 더 객관적이고 압축적으로 들립니다. 다만 일반 독자를 위한 글에서는 명사화가 지나치면 딱딱하고 어려워지므로, 독자와 목적에 따라 동사 중심 문장과 명사 중심 문장을 적절히 선택해야 합니다.",
        },
        {
          heading: "비슷하지만 다른 파생어",
          body:
            "같은 어근에서 나온 파생어가 뜻이 다른 경우가 많아 주의가 필요합니다. 'economic'(경제의)과 'economical'(절약하는), 'historic'(역사적으로 중요한)과 'historical'(역사에 관한), 'sensible'(분별 있는)과 'sensitive'(민감한), 'reliance'(의존)와 'reliability'(신뢰성), 'effect'(결과, 영향)와 'effectiveness'(효과성)가 대표적입니다. 사전에서 단어를 찾을 때 파생어와 그 뜻 차이를 함께 확인하고, 예문으로 쓰임을 익히는 습관이 정확성을 높입니다.",
        },
        {
          heading: "문장 속 자리로 품사 판단하기",
          body:
            "어떤 품사가 필요한지는 문장 속 자리를 보면 알 수 있습니다. 관사(the, a)나 소유격(her, its) 뒤, 전치사(of, in) 뒤, 주어 자리에는 명사가 옵니다: 'the reliability of', 'its efficiency'. be, seem, become 뒤의 보어 자리와 명사 앞에는 형용사가 옵니다: 'was clear', 'a sustainable plan'. 일반 동사나 형용사를 꾸밀 때는 부사가 옵니다: 'work effectively', 'remarkably simple'. 조동사(can, should, need to) 뒤에는 동사 원형이 옵니다: 'need to simplify'. 시험의 빈칸 문제뿐 아니라 자기 글을 교정할 때도 이 원칙으로 품사 오류를 빠르게 찾을 수 있습니다.",
        },
      ],
      examples: [
        { en: "The reliability of the data is questionable.", ko: "그 데이터의 신뢰성은 의심스럽다.", note: "rely → reliability" },
        { en: "Her explanation was very clear.", ko: "그녀의 설명은 매우 명확했다.", note: "explain → explanation" },
        { en: "We need to simplify the process.", ko: "절차를 단순화해야 한다.", note: "simple → simplify" },
        { en: "There isn't enough awareness of the problem.", ko: "그 문제에 대한 인식이 부족하다.", note: "aware → awareness" },
        { en: "The government plans to modernise the railways.", ko: "정부는 철도를 현대화할 계획이다.", note: "modern → modernise" },
        { en: "The effectiveness of the policy has not yet been proven.", ko: "그 정책의 효과성은 아직 증명되지 않았다.", note: "effective → effectiveness" },
      ],
      mistakes: [
        { wrong: "Her explain was very clearly.", right: "Her explanation was very clear.", why: "명사 주어 + 형용사 보어." },
        { wrong: "The reliable of the data is low.", right: "The reliability of the data is low.", why: "주어는 명사." },
        { wrong: "an economical crisis", right: "an economic crisis", why: "economic(경제의) vs economical(절약하는)." },
      ],
      comparison: {
        title: "단어군 예시",
        headers: ["동사 / 형용사", "명사 / 부사"],
        rows: [
          { a: "rely / reliable", b: "reliability / reliably" },
          { a: "sustain / sustainable", b: "sustainability / sustainably" },
          { a: "simplify / simple", b: "simplicity / simply" },
          { a: "effect / effective", b: "effectiveness / effectively" },
        ],
        summary: "문장 속 자리를 보고 품사를 고르세요. 단어군 전체를 함께 익히면 정확해집니다.",
      },
    },
    {
      id: "conversion-zero-derivation",
      level: "C2",
      title: "Conversion (zero derivation)",
      titleKo: "품사 전환 (zero derivation)",
      concept:
        "전환(conversion)은 형태를 바꾸지 않고 단어의 품사만 바꾸는 단어 형성 방식입니다. 명사가 동사로(email → to email, chair → to chair, google → to google), 동사가 명사로(a must, a read, a good laugh), 형용사가 동사로(empty → to empty)가 됩니다. 영어에서 매우 생산적인 방식이며, 전환된 단어도 일반 규칙에 따라 시제와 수가 변합니다. 2음절어에서는 명사와 동사의 강세가 다를 수 있습니다(a REcord / to reCORD).",
      structure: {
        formulas: [
          "명사 → 동사: text, email, google, chair, host, ghost",
          "동사 → 명사: a must, a read, a laugh, a walk, the haves and have-nots",
          "형용사 → 동사: empty, clean, dry, slow (down)",
          "전환 동사의 활용: texted, emailed, googled (규칙 활용)",
          "강세 차이: a REcord / to reCORD, a PREsent / to preSENT, an INcrease / to inCREASE",
        ],
        parts: [
          { label: "zero derivation", ko: "형태 변화 없는 품사 변화" },
          { label: "regular inflection", ko: "전환 후에도 규칙 활용" },
          { label: "stress shift", ko: "일부 2음절어는 강세로 구별" },
        ],
        wordOrder: "전환된 동사는 원래 동사처럼 목적어를 취합니다: 'text someone'(text to someone ✗), 'email someone something', 'chair a meeting'. 동사에서 전환된 명사는 관사와 함께 쓰입니다: 'It's a must', 'a good read'.",
      },
      explanation: [
        {
          heading: "명사가 동사가 될 때",
          body:
            "현대 영어에서 가장 흔한 전환은 명사가 동사로 바뀌는 것입니다. 새로운 기술이 등장하면 그 이름이 곧 동사가 됩니다: 'text me', 'email the client', 'google it', 'message the group'. 옥스퍼드 영어 사전은 2006년에 'google'을 동사로 등재했습니다. 이런 전환은 새로운 현상이 아니라 영어의 오래된 특징입니다. 셰익스피어도 명사를 동사로 자주 썼습니다. 전환은 표현을 짧고 생생하게 만들어 주지만, 'to action a request'나 'to impact the results' 같은 일부 비즈니스 용어는 아직도 딱딱하거나 유행어처럼 느껴진다는 비판을 받으므로 격식 글에서는 주의가 필요합니다.",
        },
        {
          heading: "동사와 형용사가 명사가 될 때",
          body:
            "동사도 명사로 전환됩니다: 'This book is a must'(꼭 필요한 것), 'It was a good read'(읽을 만한 책), 'We had a good laugh'(한바탕 웃었다), 'Let's go for a walk'. 구어에서 특히 자연스러우며, 동사 원형을 명사처럼 써서 'have/take/give + a + 명사' 구조를 만듭니다. 'the haves and the have-nots'(가진 자와 못 가진 자)처럼 창의적인 전환도 있습니다. 형용사는 동사로 전환되기도 합니다: 'empty the bin', 'clean the kitchen', 'dry your hair'. 이처럼 품사의 경계가 유연한 것이 영어의 큰 특징입니다.",
        },
        {
          heading: "형태는 같아도 발음은 다를 수 있다",
          body:
            "2음절 단어 중 일부는 명사와 동사의 철자가 같지만 강세 위치로 구별됩니다. 명사는 첫 음절, 동사는 둘째 음절에 강세가 옵니다: 'a REcord / to reCORD', 'a PREsent / to preSENT', 'an INcrease / to inCREASE', 'a CONtract / to conTRACT', 'an OBject / to obJECT'. 이 패턴을 알면 듣기에서 품사를 빠르게 파악할 수 있고, 말할 때도 더 자연스럽게 들립니다. 반면 email, text, google처럼 최근 전환된 단어는 강세가 바뀌지 않습니다.",
        },
      ],
      examples: [
        { en: "Can you text me the address?", ko: "주소를 문자로 보내 줄래?", note: "noun → verb" },
        { en: "She googled the restaurant before booking it.", ko: "그녀는 예약 전에 식당을 검색했다.", note: "noun → verb" },
        { en: "She chaired the meeting.", ko: "그녀가 회의를 주재했다.", note: "noun → verb" },
        { en: "This book is an absolute must for any traveller.", ko: "이 책은 여행자라면 꼭 필요한 책이다.", note: "verb → noun" },
        { en: "The gap between the haves and the have-nots is growing.", ko: "가진 자와 못 가진 자 사이의 격차가 커지고 있다.", note: "verb → noun" },
        { en: "Can you empty the bin, please?", ko: "쓰레기통 좀 비워 줄래?", note: "adjective → verb" },
      ],
      mistakes: [
        { wrong: "I'll text to you when I arrive.", right: "I'll text you when I arrive.", why: "text + 사람 목적어." },
        { wrong: "This book is an absolute musts.", right: "This book is an absolute must.", why: "a must (단수)." },
        { wrong: "She google the restaurant yesterday.", right: "She googled the restaurant yesterday.", why: "전환 동사도 규칙 활용." },
      ],
      comparison: {
        title: "명사·동사 강세 비교",
        headers: ["명사 (앞 강세)", "동사 (뒤 강세)"],
        rows: [
          { a: "a REcord", b: "to reCORD" },
          { a: "a PREsent", b: "to preSENT" },
          { a: "an INcrease", b: "to inCREASE" },
          { a: "an OBject", b: "to obJECT" },
        ],
        summary: "전환된 단어도 일반 문법을 따릅니다. 2음절어는 강세로 품사를 구별하세요.",
      },
    },
    {
      id: "blends-clipping",
      level: "C2",
      title: "Blends and clipping",
      titleKo: "혼성어(blends)와 절단어(clipping)",
      concept:
        "혼성어(blend, portmanteau word)는 두 단어의 일부를 합쳐 만든 단어입니다: brunch(breakfast + lunch), smog(smoke + fog), motel(motor + hotel), Brexit(Britain + exit), hangry(hungry + angry). 절단어(clipping)는 긴 단어의 일부를 잘라 낸 짧은 형태입니다: exam(examination), phone(telephone), flu(influenza), fridge(refrigerator). 둘 다 새 단어를 만드는 생산적 방식이며, 절단어는 대체로 원래 단어보다 비격식적입니다.",
      structure: {
        formulas: [
          "혼성: 단어1 앞부분 + 단어2 뒷부분 (br-eakfast + l-unch → brunch)",
          "혼성: 단어1 전체 + 단어2 일부 (stay + vacation → staycation)",
          "뒤 절단: advertisement → ad, examination → exam, laboratory → lab",
          "앞 절단: telephone → phone, aeroplane → plane, omnibus → bus",
          "앞뒤 절단: influenza → flu, refrigerator → fridge (철자 변화)",
        ],
        parts: [
          { label: "blend", ko: "두 단어 조각의 결합" },
          { label: "clipping", ko: "긴 단어의 축약" },
          { label: "register", ko: "절단어는 대체로 비격식" },
        ],
        wordOrder: "절단어 중 일부는 완전히 일반화되어 격식 차이가 사라졌습니다: bus, pub, taxi는 원형(omnibus, public house, taximeter cab)을 거의 쓰지 않습니다. 반면 exam, lab, info, uni는 격식 있는 글에서 examination, laboratory, information, university로 쓰는 것이 안전합니다.",
      },
      explanation: [
        {
          heading: "혼성어: 두 단어를 하나의 가방에",
          body:
            "루이스 캐럴은 『거울 나라의 앨리스』(1871)에서 두 칸으로 된 여행 가방 portmanteau에 빗대어 두 의미를 하나로 담은 단어를 portmanteau라고 불렀고, 'chortle'(chuckle + snort) 같은 단어를 만들었습니다. 오늘날 혼성어는 광고, 언론, 인터넷에서 끊임없이 생겨납니다. 'brunch'는 1890년대 영국에서, 'smog'는 20세기 초에 등장했고, 'Brexit', 'staycation', 'hangry'는 21세기의 예입니다. 혼성어는 새로운 개념을 짧고 재치 있게 표현하지만, 대부분은 유행이 지나면 사라지고 일부만 사전에 남습니다.",
        },
        {
          heading: "절단어: 긴 단어 줄이기",
          body:
            "자주 쓰는 긴 단어는 시간이 지나며 짧아집니다. 'examination'은 'exam', 'mathematics'는 'maths'(영국) 또는 'math'(미국), 'telephone'은 'phone', 'weblog'는 'blog'가 되었습니다. 잘리는 위치는 단어마다 다릅니다: 뒷부분이 잘리거나(ad, exam), 앞부분이 잘리거나(phone, plane), 앞뒤가 모두 잘리기도 합니다(flu). 'fridge'처럼 발음을 반영해 철자가 바뀌기도 합니다. 'bus'(omnibus)나 'pub'(public house)처럼 절단형이 완전히 일반화되어 원형을 거의 쓰지 않는 경우도 있습니다.",
        },
        {
          heading: "격식과 문체 선택",
          body:
            "절단어는 대체로 원래 단어보다 비격식적입니다. 친구와의 대화나 메시지에서는 'I've got a maths exam after my phone call'이 자연스럽지만, 대학 공식 서신이나 학술 논문에서는 'examination', 'laboratory', 'information'처럼 원형을 쓰는 것이 안전합니다. 한국어 화자에게 익숙한 영어 기원 줄임말 중에는 영어에서 쓰지 않는 것도 많으므로(예: '에어컨'은 영어로 air conditioner 또는 비격식 AC), 영어 절단어가 실제로 쓰이는지 사전과 코퍼스로 확인하는 습관이 필요합니다.",
        },
        {
          heading: "새 혼성어를 이해하는 요령",
          body:
            "뉴스와 인터넷에서는 매일 새로운 혼성어가 등장합니다. 처음 보는 혼성어를 만나면 단어를 앞부분과 뒷부분으로 나누어 익숙한 단어 두 개를 찾아보세요. 'infodemic'은 information과 epidemic, 'edutainment'는 education과 entertainment, 'workation'은 work와 vacation으로 분석할 수 있습니다. 대부분의 혼성어는 두 단어의 의미를 결합하며, 뒤쪽 단어가 중심 의미(무엇인가)를, 앞쪽 단어가 특징(어떤 종류인가)을 나타내는 경우가 많습니다. 예를 들어 staycation은 vacation의 한 종류이고, brunch는 식사(lunch)의 한 종류입니다. 이렇게 분석하면 사전에 아직 없는 신조어도 문맥과 함께 정확히 추론할 수 있습니다.",
        },
      ],
      examples: [
        { en: "We had brunch at eleven.", ko: "우리는 11시에 브런치를 먹었다.", note: "blend: breakfast + lunch" },
        { en: "The city is covered in smog.", ko: "도시가 스모그로 덮여 있다.", note: "blend: smoke + fog" },
        { en: "'Brexit' is a blend of 'Britain' and 'exit'.", ko: "'브렉시트'는 Britain과 exit의 혼성어다.", note: "blend" },
        { en: "I've got a maths exam after my phone call.", ko: "전화 통화 후에 수학 시험이 있어.", note: "clipping (informal)" },
        { en: "'Fridge' is a clipped form of 'refrigerator'.", ko: "'fridge'는 'refrigerator'의 절단어다.", note: "clipping + spelling" },
        { en: "Please return the questionnaire to the laboratory.", ko: "설문지를 실험실로 반송해 주세요.", note: "formal: no clipping" },
      ],
      mistakes: [
        { wrong: "Please return it to the lab by Friday. (formal university letter)", right: "Please return it to the laboratory by Friday.", why: "격식 글에서는 원형." },
        { wrong: "'Smog' is short for 'smoke'.", right: "'Smog' is a blend of 'smoke' and 'fog'.", why: "혼성어 vs 절단어." },
        { wrong: "a fridgerator", right: "a refrigerator / a fridge", why: "원형과 절단형을 섞지 않음." },
      ],
      comparison: {
        title: "혼성어 vs 절단어",
        headers: ["혼성어 (blend)", "절단어 (clipping)"],
        rows: [
          { a: "brunch = breakfast + lunch", b: "exam ← examination" },
          { a: "smog = smoke + fog", b: "phone ← telephone" },
          { a: "motel = motor + hotel", b: "flu ← influenza" },
          { a: "hangry = hungry + angry", b: "fridge ← refrigerator" },
        ],
        summary: "혼성어는 두 단어를 합치고, 절단어는 한 단어를 줄입니다. 격식 글에서는 절단어를 피하세요.",
      },
    },
  ],
  pron: [
    {
      id: "derived-word-stress",
      level: "C2",
      title: "Stress in derived words",
      titleKo: "파생어의 강세 이동",
      sounds: [
        { symbol: "-ic", label: "바로 앞 음절 강세: ecoNOMic, photoGRAPHic" },
        { symbol: "-ity", label: "바로 앞 음절 강세: possiBIlity, reliaBIlity" },
        { symbol: "-ion / -ian", label: "바로 앞 음절 강세: communiCAtion, poliTIcian" },
        { symbol: "-graphy / -logy", label: "세 번째 끝 음절: phoTOgraphy, biOlogy" },
        { symbol: "neutral", label: "-ness, -ment, -ful, -less, -ly: 강세 유지" },
      ],
      mouth:
        "강세가 이동하면 모음의 질도 바뀝니다. 'PHOtograph'의 첫 모음은 /əʊ/로 길고 분명하지만, 'phoTOgraphy'에서는 첫 음절이 약해져 /fə/가 되고 둘째 음절 /tɒ/가 강해집니다. 강세를 받지 않는 음절은 입을 거의 벌리지 않고 슈와 /ə/로 처리합니다.",
      voicing:
        "강세 음절은 더 길고, 크고, 높게 말합니다. 단어군을 연속으로 말하며(PHOtograph, phoTOgrapher, photoGRAPHic) 강세가 이동하는 리듬을 몸에 익히세요. 손뼉이나 손가락으로 강세 음절을 두드리며 연습하면 효과적입니다.",
      koreanDifficulty:
        "한국인 학습자는 어근 단어의 강세를 파생어에도 그대로 적용해 'ECOnomic', 'POSsibility'처럼 말하는 경우가 많습니다. 이렇게 말하면 원어민은 단어를 알아듣기 어려워합니다. 또 강세가 이동한 뒤 약해진 모음을 철자대로 강하게 발음해 리듬이 무너지기도 합니다. 접미사별 강세 규칙을 익히고, 단어군을 묶어 연습하세요.",
      stress:
        "-ic, -ical, -ity, -ion, -ian, -ious: 접미사 바로 앞 음절에 강세 (aTOMic, poLItical, aBIlity, deCIsion, muSIcian, amBItious). -graphy, -logy, -metry: 접미사 앞 음절(끝에서 셋째)에 강세 (phoTOgraphy, biOlogy, geOmetry). -ee, -eer, -ese: 접미사 자체에 강세 (emploYEE, engiNEER, JapaNESE). 중립 접미사 -ness, -ment, -ful, -less, -ly, -er: 강세 유지.",
      linking:
        "파생어 안에서는 음절이 매끄럽게 이어집니다. 'communication'은 /kəˌmjuːnɪˈkeɪʃn/으로, 강세 전 음절들은 빠르고 가볍게 연결해 강세 음절 'CA'에 도달합니다.",
      intonation:
        "문장 속에서는 파생어의 주강세가 억양의 핵이 되는 경우가 많습니다: 'It's POSsible ↗, but the possiBIlity is SMALL ↘.' 대조 시에는 바뀐 강세를 더 분명히 합니다.",
      examples: [
        { word: "photograph", ipa: "/ˈfəʊtəɡrɑːf/", ko: "사진" },
        { word: "photography", ipa: "/fəˈtɒɡrəfi/", ko: "사진술" },
        { word: "photographic", ipa: "/ˌfəʊtəˈɡræfɪk/", ko: "사진의" },
        { word: "economy", ipa: "/ɪˈkɒnəmi/", ko: "경제" },
        { word: "economic", ipa: "/ˌiːkəˈnɒmɪk/", ko: "경제의" },
        { word: "politics", ipa: "/ˈpɒlətɪks/", ko: "정치" },
        { word: "politician", ipa: "/ˌpɒləˈtɪʃn/", ko: "정치인" },
        { word: "political", ipa: "/pəˈlɪtɪkl/", ko: "정치의" },
        { word: "possible", ipa: "/ˈpɒsəbl/", ko: "가능한" },
        { word: "possibility", ipa: "/ˌpɒsəˈbɪləti/", ko: "가능성" },
        { word: "communication", ipa: "/kəˌmjuːnɪˈkeɪʃn/", ko: "의사소통" },
      ],
    },
  ],
  vocab: [
    {
      id: "counterproductive", word: "counterproductive", ko: "역효과를 낳는", ipa: "/ˌkaʊntəprəˈdʌktɪv/", pos: "adjective", level: "C2",
      examples: [
        { en: "Shouting at children is often counterproductive.", ko: "아이들에게 소리치는 것은 종종 역효과를 낳는다." },
        { en: "Too much regulation can be counterproductive.", ko: "지나친 규제는 역효과를 낳을 수 있다." },
      ],
      synonyms: ["self-defeating", "harmful"], antonyms: ["productive", "effective"], collocations: ["prove counterproductive", "be counterproductive"],
      mistake: "한 단어로 씀 (counter-productive도 가능).",
      usage: "원래 목적과 반대되는 결과를 낳는.",
    },
    {
      id: "misinterpret", word: "misinterpret", ko: "오해하다, 잘못 해석하다", ipa: "/ˌmɪsɪnˈtɜːprɪt/", pos: "verb", level: "C2",
      examples: [
        { en: "Don't misinterpret my silence as agreement.", ko: "내 침묵을 동의로 오해하지 마." },
        { en: "The data was misinterpreted by the media.", ko: "그 데이터는 언론에 의해 잘못 해석되었다." },
      ],
      synonyms: ["misread", "misunderstand", "misconstrue"], antonyms: ["understand correctly"], collocations: ["misinterpret A as B", "easily misinterpreted"],
      mistake: "mis- (dis- ✗).",
      usage: "의미를 잘못 이해하거나 해석하다.",
    },
    {
      id: "overestimate", word: "overestimate", ko: "과대평가하다", ipa: "/ˌəʊvərˈestɪmeɪt/", pos: "verb", level: "C2",
      examples: [
        { en: "We overestimated how much time we had.", ko: "우리는 시간이 얼마나 있는지 과대평가했다." },
        { en: "Don't overestimate your abilities.", ko: "네 능력을 과대평가하지 마." },
      ],
      synonyms: ["overrate", "exaggerate"], antonyms: ["underestimate"], collocations: ["greatly overestimate", "overestimate the cost"],
      mistake: "한 단어 (over-estimate ✗).",
      usage: "실제보다 크거나 많다고 판단하다.",
    },
    {
      id: "underrate", word: "underrate", ko: "과소평가하다, 저평가하다", ipa: "/ˌʌndəˈreɪt/", pos: "verb", level: "C2",
      examples: [
        { en: "She's a seriously underrated writer.", ko: "그녀는 심하게 저평가된 작가다." },
        { en: "Never underrate the importance of sleep.", ko: "잠의 중요성을 절대 과소평가하지 마라." },
      ],
      synonyms: ["underestimate", "undervalue"], antonyms: ["overrate"], collocations: ["underrated", "seriously underrated"],
      mistake: "주로 과거분사 underrated 형태로.",
      usage: "실제 가치보다 낮게 평가하다.",
    },
    {
      id: "interdependent", word: "interdependent", ko: "상호 의존적인", ipa: "/ˌɪntədɪˈpendənt/", pos: "adjective", level: "C2",
      examples: [
        { en: "The world's economies are deeply interdependent.", ko: "세계 경제는 깊이 상호 의존적이다." },
        { en: "Plants and insects are interdependent.", ko: "식물과 곤충은 서로 의존한다." },
      ],
      synonyms: ["interconnected", "mutually dependent"], antonyms: ["independent", "self-sufficient"], collocations: ["highly interdependent", "interdependence"],
      mistake: "independent(독립적인)와 반대 의미.",
      usage: "서로 의지하고 영향을 주고받는.",
    },
    {
      id: "pseudoscience", word: "pseudoscience", ko: "사이비 과학", ipa: "/ˌsjuːdəʊˈsaɪəns/", pos: "noun", level: "C2",
      examples: [
        { en: "Astrology is widely regarded as a pseudoscience.", ko: "점성술은 흔히 사이비 과학으로 여겨진다." },
        { en: "The article mixes real research with pseudoscience.", ko: "그 기사는 실제 연구와 사이비 과학을 섞는다." },
      ],
      synonyms: ["quackery", "junk science"], antonyms: ["science"], collocations: ["dismiss as pseudoscience", "pseudoscientific claims"],
      mistake: "p 묵음.",
      usage: "과학처럼 보이지만 과학적 방법을 따르지 않는 주장.",
    },
    {
      id: "selfie", word: "selfie", ko: "셀카", ipa: "/ˈselfi/", pos: "noun", level: "C2",
      examples: [
        { en: "We took a selfie in front of the castle.", ko: "우리는 성 앞에서 셀카를 찍었다." },
        { en: "'Selfie' was the Oxford Word of the Year in 2013.", ko: "'셀피'는 2013년 옥스퍼드 올해의 단어였다." },
      ],
      synonyms: ["self-portrait"], antonyms: [], collocations: ["take a selfie", "selfie stick"],
      mistake: "셀카는 한국식 표현; 영어는 selfie.",
      usage: "스마트폰 등으로 자기 자신을 찍은 사진.",
    },
    {
      id: "staycation", word: "staycation", ko: "집 근처에서 보내는 휴가", ipa: "/steɪˈkeɪʃn/", pos: "noun", level: "C2",
      examples: [
        { en: "We had a staycation this year to save money.", ko: "올해는 돈을 아끼려고 집 근처에서 휴가를 보냈다." },
        { en: "Staycations became popular during the pandemic.", ko: "팬데믹 동안 집 근처 휴가가 인기를 끌었다." },
      ],
      synonyms: ["holiday at home"], antonyms: ["trip abroad"], collocations: ["have a staycation", "go on a staycation"],
      mistake: "stay + vacation의 혼성어.",
      usage: "멀리 여행하지 않고 집이나 근처에서 보내는 휴가.",
    },
    {
      id: "hangry", word: "hangry", ko: "배고파서 화난", ipa: "/ˈhæŋɡri/", pos: "adjective", level: "C2",
      examples: [
        { en: "Don't talk to me before lunch; I get hangry.", ko: "점심 전엔 말 걸지 마. 배고파서 예민해." },
        { en: "Sorry I snapped. I was a bit hangry.", ko: "짜증 내서 미안. 좀 배고파서 그랬어." },
      ],
      synonyms: ["irritable", "grumpy"], antonyms: [], collocations: ["get hangry", "a bit hangry"],
      mistake: "비격식. hungry + angry 혼성어.",
      usage: "배가 고파서 짜증이 나거나 화가 난.",
    },
    {
      id: "binge-watch", word: "binge-watch", ko: "(드라마 등을) 몰아 보다", ipa: "/ˈbɪndʒ wɒtʃ/", pos: "verb", level: "C2",
      examples: [
        { en: "We binge-watched the whole series in one weekend.", ko: "우리는 주말 동안 시리즈 전체를 몰아 봤다." },
        { en: "Binge-watching late at night ruins my sleep.", ko: "밤늦게 몰아 보기는 내 잠을 망친다." },
      ],
      synonyms: ["marathon"], antonyms: [], collocations: ["binge-watch a series", "binge-watching"],
      mistake: "과거형 binge-watched (binged-watched ✗).",
      usage: "여러 회를 한꺼번에 연달아 시청하다.",
    },
    {
      id: "ghosting", word: "ghosting / ghost", ko: "잠수 이별, 갑자기 연락 끊기", ipa: "/ˈɡəʊstɪŋ/", pos: "noun", level: "C2",
      examples: [
        { en: "He ghosted me after three dates.", ko: "그는 세 번 데이트한 뒤 연락을 끊었다." },
        { en: "Ghosting is common in online dating.", ko: "잠수 이별은 온라인 데이트에서 흔하다." },
      ],
      synonyms: ["cut off contact", "disappear"], antonyms: [], collocations: ["ghost someone", "get ghosted"],
      mistake: "명사 ghost에서 전환된 동사.",
      usage: "설명 없이 갑자기 모든 연락을 끊는 것.",
    },
    {
      id: "doomscrolling", word: "doomscrolling", ko: "나쁜 뉴스를 끝없이 스크롤하기", ipa: "/ˈduːmskrəʊlɪŋ/", pos: "noun", level: "C2",
      examples: [
        { en: "I spent two hours doomscrolling last night.", ko: "어젯밤 나쁜 뉴스만 두 시간 넘게 봤다." },
        { en: "Doomscrolling can increase anxiety.", ko: "나쁜 뉴스를 계속 보는 것은 불안을 키울 수 있다." },
      ],
      synonyms: ["doomsurfing"], antonyms: [], collocations: ["stop doomscrolling", "doomscroll"],
      mistake: "doom + scroll 합성어.",
      usage: "기분이 나빠지는데도 부정적 뉴스를 계속 읽는 습관.",
    },
  ],
};
