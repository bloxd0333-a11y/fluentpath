import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c1-u12";

const SCRIPT =
  "(연습용 가상 희곡) THE SPARE KEY\nA small kitchen. Late evening. NINA is searching through a drawer. Her brother DAN comes in.\nDAN: Lost something?\nNINA: The spare key. Have you seen it?\nDAN: The one with the red ribbon? I might have.\nNINA: Might have? Either you have or you haven't.\nDAN: All right, I have. I lent it to Joe.\nNINA: You did what? Without asking me?\nDAN: I was going to. I just forgot.\nNINA: Typical. And when's he giving it back?\nDAN: Tomorrow, I think. Or Friday.\nNINA: Tomorrow or Friday? Which?\nDAN: Look, I'll text him. Happy now?\nNINA: Not really. Mum's arriving at eight and she needs a key.\nDAN: She can have mine.\nNINA: And how are you getting in?\nDAN: I'm not. I'm staying at Joe's. (Beat.) Which is, as it happens, why he needed a key.\nNINA: (Pause.) You're unbelievable.\nDAN: So I've been told.\nLights fade.";

export const c1u12: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Conversation fillers", titleKo: "대화 채움말",
      objective: "말을 부드럽게 하고 생각할 시간을 버는 채움말(kind of, sort of, you see, let me think, or something, and stuff)의 기능과 적절한 사용 범위를 익힙니다.",
      vocabIds: ["kind-of", "sort-of", "you-see", "let-me-think", "or-something", "and-stuff"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:kind-of"], prompt: "'I'm kind of tired, actually.' What does 'kind of' do here?",
          options: [
            { text: "It softens the statement: 'a bit tired'.", why: "정답. 완화어." },
            { text: "It means 'a type of'.", why: "여기서는 종류의 뜻이 아닙니다." },
            { text: "It makes the statement stronger.", why: "오히려 약하게 만듭니다." },
          ],
          answer: 0,
          feedback: fb("kind of = 좀, 약간 (구어 완화).", "I'm kind of tired.", "구어에서 kinda /ˈkaɪndə/.", "kind of busy", "좀 바쁜"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:you-see"], sentence: "I couldn't come to the party. ___ see, my car broke down.",
          answers: ["You"], traps: { We: "고정 표현은 You see입니다.", I: "I see는 '알겠다'로 뜻이 다릅니다." },
          feedback: fb("you see = 있잖아, 그게 말이야 (이유 설명).", "You see, my car broke down.", "설명 도입.", "You see, the thing is …", "그게 말이야, 사실은 …"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:or-something"], prompt: "'Let's get a pizza or something.' 'Or something' means ___.",
          options: [
            { text: "or something similar; it doesn't have to be pizza", why: "정답. 막연한 대안." },
            { text: "the speaker wants exactly pizza", why: "다른 것도 괜찮다는 뜻입니다." },
            { text: "the speaker refuses to eat", why: "거절이 아니라 먹자는 제안입니다. or something은 꼭 피자가 아니어도 된다는 여지를 줍니다." },
          ],
          answer: 0,
          feedback: fb("or something = ~ 같은 거.", "Let's get a pizza or something.", "모호하게 끝내는 구어.", "or whatever", "아니면 뭐든"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:let-me-think"], sentence: "Let me thinking … I think it was in 2019.",
          answers: ["Let me think … I think it was in 2019", "Let me think. I think it was in 2019", "Let me think, I think it was in 2019"],
          feedback: fb("let + 목적어 + 동사원형.", "Let me think … I think it was in 2019.", "생각할 시간 벌기.", "Let me see …", "어디 보자 …"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:and-stuff"], sentence: "We just watched films, played games ___ stuff.",
          answers: ["and"], traps: { or: "and stuff가 고정 표현입니다 (or something과 구별).", with: "and stuff입니다." },
          feedback: fb("and stuff = 기타 등등 (비격식).", "We watched films, played games and stuff.", "격식 글에서는 etc. / and so on.", "and so on", "기타 등등"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:sort-of"], ko: "그건 일종의 실험 같은 거였어.",
          words: ["It", "was", "sort", "of", "an", "experiment,", "really"], answers: ["It was sort of an experiment, really"],
          feedback: fb("sort of = ~ 같은 것 (정확하지 않음).", "It was sort of an experiment, really.", "kind of와 거의 같음 (sort of가 영국식에 더 흔함).", "sort of", "약간, 일종의"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:kind-of", "vocab:or-something"], source: "좀 배고픈데, 샌드위치 같은 거 먹을까?",
          answers: ["I'm kind of hungry. Shall we get a sandwich or something?", "I'm kind of hungry. Shall we have a sandwich or something?", "I'm sort of hungry. Shall we get a sandwich or something?", "I'm kind of hungry. Do you want to get a sandwich or something?", "I'm kind of hungry, shall we get a sandwich or something?", "I'm a bit hungry. Shall we get a sandwich or something?"],
          feedback: fb("kind of + or something.", "I'm kind of hungry. Shall we get a sandwich or something?", "두 채움말로 자연스러운 구어.", "Shall we …?", "~할까?"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Substitution: so, not, one, do so", titleKo: "대용: so, not, one, do so",
      objective: "반복을 피하기 위해 절 대신 so/not(I think so, I hope not), 명사 대신 one/ones, 동사구 대신 do so/do that을 사용합니다.",
      grammarTopicId: "substitution-so-not-one",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:substitution-so-not-one"], prompt: "A: 'Will it rain tomorrow?' B: 'I hope ___.' (B doesn't want rain.)",
          options: [
            { text: "not", why: "정답. I hope not = 안 오길 바라." },
            { text: "don't", why: "hope 뒤에 don't만 쓸 수 없습니다." },
            { text: "no", why: "I hope no는 틀립니다." },
          ],
          answer: 0,
          feedback: fb("I hope not = I hope it won't rain.", "I hope not.", "I'm afraid not, I guess not도 같은 구조.", "I'm afraid not.", "유감이지만 아니야."),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:substitution-so-not-one"], sentence: "A: 'Is the shop still open?' B: 'I think ___.'",
          answers: ["so"], traps: { it: "I think it은 틀립니다. 절을 대신하는 so.", yes: "I think yes는 부자연스럽습니다." },
          feedback: fb("I think so = 그런 것 같아.", "I think so.", "부정: I don't think so.", "I suppose so.", "그런가 봐."),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:substitution-so-not-one"], sentence: "I don't like the blue shirt. I prefer the red.",
          answers: ["I don't like the blue shirt. I prefer the red one"],
          feedback: fb("형용사 + one (명사 반복 대신).", "I prefer the red one.", "가산 명사 대용.", "the ones on the left", "왼쪽에 있는 것들"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:substitution-so-not-one"], instruction: "Avoid repeating the verb phrase using 'do so'.", source: "Passengers may leave the aircraft. Passengers who leave the aircraft should take all their belongings.",
          answers: ["Passengers may leave the aircraft. Those who do so should take all their belongings", "Passengers may leave the aircraft. Passengers who do so should take all their belongings", "Passengers may leave the aircraft. Anyone who does so should take all their belongings"],
          feedback: fb("do so = 앞 동사구 대신 (격식).", "Those who do so should take all their belongings.", "구어는 do that / do it.", "If you wish to do so, …", "그렇게 하시려면, …"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:substitution-so-not-one"], prompt: "Which is correct for an uncountable noun? 'I need some milk. Have we got ___?'",
          options: [
            { text: "any", why: "정답. 불가산 명사는 one으로 대신하지 않습니다." },
            { text: "one", why: "one은 가산 명사에만 씁니다." },
            { text: "ones", why: "불가산에는 ones를 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("one/ones = 가산 명사만, 불가산은 some/any.", "Have we got any?", "milk → any/some.", "I'll get some.", "좀 사 올게."),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:substitution-so-not-one"], ko: "그가 늦을 것 같아? 그렇지 않을 것 같아.",
          words: ["Will", "he", "be", "late?", "I", "don't", "think", "so"], answers: ["Will he be late? I don't think so"],
          feedback: fb("I don't think so (부정은 think 쪽).", "I don't think so.", "I think not은 격식·드묾.", "I don't expect so.", "그럴 것 같지 않아."),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:substitution-so-not-one"], source: "이 신발은 너무 작아요. 더 큰 거 있나요?",
          answers: ["These shoes are too small. Do you have any bigger ones?", "These shoes are too small. Have you got any bigger ones?", "These shoes are too small. Do you have bigger ones?", "These shoes are too small. Do you have a bigger pair?", "These shoes are too small. Have you got a bigger pair?"],
          feedback: fb("복수 명사 → ones.", "Do you have any bigger ones?", "shoes = 복수.", "a bigger pair", "더 큰 한 켤레"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: reduced forms", titleKo: "발음: 축약된 구어 형태",
      objective: "빠른 구어에서 흔히 들리는 축약 형태(dunno, lemme, gimme, kinda, d'you, didja, whaddaya)를 알아듣고, 자연스러운 대화에서 적절히 사용합니다.",
      pronunciationId: "reduced-forms",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:reduced-forms"], prompt: "In fast speech, 'I don't know' often sounds like ___.",
          options: [
            { text: "I dunno /aɪ dəˈnəʊ/", why: "정답." },
            { text: "I do-n't-know, every sound clear", why: "빠른 구어에서는 거의 그렇게 들리지 않습니다." },
            { text: "I know", why: "don't가 약해져도 부정은 남습니다. dunno의 /də/가 don't이므로 '안다'와 반대입니다." },
          ],
          answer: 0,
          feedback: fb("don't know → dunno.", "I dunno /aɪ dəˈnəʊ/", "글에서는 문자·만화 외에 쓰지 않음.", "dunno", "몰라"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:reduced-forms", "speaking"],
          target: "Let me see. Do you want to come with us?",
          feedback: fb("let me → lemme, do you want to → d'you wanna.", "LEMme SEE | d'you WANna COME with us?", "자연스러운 속도로.", "Lemme see.", "어디 보자."),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:reduced-forms", "listening"],
          audio: "Did you see that? What are you doing tonight?",
          answers: ["Did you see that? What are you doing tonight?", "Did you see that? What are you doing tonight", "Did you see that. What are you doing tonight?"],
          feedback: fb("did you → didja, what are you → whaddaya.", "DIDja SEE that? | whaddaya DOing toNIGHT?", "받아 쓸 때는 정식 철자로.", "Whaddaya mean?", "무슨 뜻이야?"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:reduced-forms"], prompt: "'Gimme a minute' means ___.",
          options: [
            { text: "Give me a minute", why: "정답." },
            { text: "Get me a minute", why: "gimme = give me." },
            { text: "Gym in a minute", why: "발음이 비슷할 뿐입니다." },
          ],
          answer: 0,
          feedback: fb("give me → gimme /ˈɡɪmi/.", "Gimme a minute.", "아주 비격식.", "Gimme a break!", "좀 봐줘!"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:reduced-forms", "speaking"],
          target: "I don't know, it's kind of complicated.",
          feedback: fb("dunno, kinda.", "i DUNno | it's KINda COMplicated", "자연스러운 대화 리듬.", "kinda", "좀"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "choose", tags: ["pron:reduced-forms", "listening"],
          audio: "Whatcha gonna do about it?",
          options: ["What are you going to do about it?", "What can you do about it?", "Watch out, do it!"], answers: ["What are you going to do about it?"],
          feedback: fb("what are you → whatcha, going to → gonna.", "WHATcha GONna DO about it?", "두 축약 결합.", "Whatcha doing?", "뭐 해?"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Reply naturally", titleKo: "말하기: 자연스럽게 대답하기",
      objective: "짧은 대답(I think so, I hope not, I might, I'd love to)과 생략·대용을 사용해 원어민처럼 간결하고 자연스럽게 응답합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:ellipsis-auxiliaries"],
          target: "Are you coming tonight? I'd love to, but I can't.",
          feedback: fb("to만 남기고 생략 (I'd love to come).", "are you COMing toNIGHT? | i'd LOVE to | but i CAN'T", "can't 뒤 come 생략.", "I'd love to.", "정말 그러고 싶어."),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:substitution-so-not-one"],
          target: "Friend: Do you think the train will be on time?", promptKo: "I think so / I hope so / I doubt it / I don't think so 같은 짧은 대답으로 답하세요.",
          requirements: [
            { pattern: "\\b(i (think|hope|guess|suppose|expect) so|i (don't|do not) think so|i doubt it|i hope not|i'm afraid not)\\b", label: "so/not 짧은 대답" },
          ],
          feedback: fb("절 반복 없이 so/not.", "I hope so, but I doubt it.", "doubt it = 그럴 것 같지 않다.", "I doubt it.", "글쎄, 아닐걸."),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:ellipsis-auxiliaries"],
          target: "Friend: Have you finished the report yet?", promptKo: "조동사만 남긴 짧은 대답으로 답하세요 (Yes, I have. / Not yet, but I will. / I nearly have.).",
          requirements: [
            { pattern: "\\b(i have|i haven't|i will|i'll try|i nearly have|not yet)\\b", label: "조동사 생략 대답" },
          ],
          feedback: fb("동사구 생략, 조동사 남기기.", "Not yet, but I will by tonight.", "I will (finish it) 생략.", "I'm about to.", "막 하려던 참이야."),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:fair-enough"],
          target: "Friend: Sorry, I can't make it on Saturday. I've got to work.", promptKo: "반응 표현(Fair enough / No worries / That's a shame)으로 짧게 반응하세요.",
          requirements: [
            { pattern: "\\b(fair enough|no worries|that's a shame|what a shame|never mind|no problem)\\b", label: "짧은 반응" },
          ],
          feedback: fb("짧고 자연스러운 반응.", "Fair enough. Maybe next time.", "fair enough = 그럴 만하네.", "Maybe next time.", "다음에 하자."),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:substitution-so-not-one"],
          target: "Shop assistant: We have these jackets in black or green. Which would you like?", promptKo: "one/ones를 써서 고르세요 (The black one, please. / I'll take the green one.).",
          requirements: [
            { pattern: "\\b(the|that|this) (\\w+ )?(one|ones)\\b", label: "one 대용" },
          ],
          feedback: fb("명사 반복 대신 one.", "I'll take the black one, please.", "the + 형용사 + one.", "this one", "이거"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Reactions", titleKo: "반응 표현",
      objective: "대화에서 놀람, 공감, 수긍, 확신을 짧게 표현하는 반응(No way!, Fair enough, Tell me about it, Same here, No wonder, You bet)을 익힙니다.",
      vocabIds: ["no-way", "fair-enough", "tell-me-about-it", "same-here", "no-wonder", "you-bet"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:tell-me-about-it"], prompt: "A: 'This traffic is terrible!' B: 'Tell me about it!' B means ___.",
          options: [
            { text: "I completely agree; I know exactly what you mean.", why: "정답. 강한 공감." },
            { text: "Please explain the traffic to me.", why: "글자 그대로의 해석입니다." },
            { text: "I don't believe you.", why: "못 믿겠다는 말이 아닙니다. Tell me about it!은 '내 말이 그 말이야'라는 강한 공감입니다." },
          ],
          answer: 0,
          feedback: fb("Tell me about it! = 내 말이! (공감).", "Tell me about it!", "억양: TELL me aBOUT it ↘.", "You're telling me!", "누가 아니래!"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:no-wonder"], sentence: "You didn't sleep last night? No ___ you look tired.",
          answers: ["wonder"], traps: { wonderful: "고정 표현은 No wonder입니다.", way: "No way는 놀람·거절입니다." },
          feedback: fb("No wonder = 그러니까 ~하지 (당연함).", "No wonder you look tired.", "이유를 듣고 납득.", "Small wonder.", "당연하지."),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:no-way"], prompt: "A: 'I won the lottery!' B: 'No way!' B is ___.",
          options: [
            { text: "very surprised", why: "정답. 믿을 수 없다는 놀람." },
            { text: "refusing to help", why: "이 상황에서는 놀람입니다." },
            { text: "asking for directions", why: "way가 있지만 길을 묻는 말이 아닙니다. No way!는 '말도 안 돼!'라는 놀람입니다." },
          ],
          answer: 0,
          feedback: fb("No way! = 말도 안 돼! (놀람) / 절대 안 돼 (거절).", "No way! Really?", "문맥으로 구별.", "No way am I doing that.", "절대 그거 안 해."),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:same-here"], sentence: "A: 'I'm starving.' B: 'Same to here.'",
          answers: ["A: 'I'm starving.' B: 'Same here.'", "A: 'I'm starving.' B: 'Me too.'", "A: 'I'm starving.' B: 'So am I.'"],
          feedback: fb("Same here = 나도.", "Same here.", "Me too / So am I와 같은 뜻.", "Same here.", "나도 그래."),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:fair-enough"], sentence: "A: 'I'd rather not go – I've got an early start.' B: 'Fair ___.'",
          answers: ["enough"], traps: { enougth: "철자: enough.", play: "Fair play는 영국 구어로 '잘했네'라는 다른 뜻입니다." },
          feedback: fb("Fair enough = 그럴 만하네, 알겠어.", "Fair enough.", "상대 이유를 수긍.", "Fair enough.", "그래, 이해해."),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:you-bet"], ko: "A: 파티에 올 거야? B: 당연하지!",
          words: ["Are", "you", "coming", "to", "the", "party?", "You", "bet!"], answers: ["Are you coming to the party? You bet!"],
          feedback: fb("You bet! = 물론이지! (열정적 긍정).", "You bet!", "미국 구어에 흔함.", "Definitely!", "당연하지!"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:no-wonder", "vocab:tell-me-about-it"], source: "A: 오늘 정말 덥다! B: 내 말이! 그러니 다들 해변에 가지.",
          answers: ["A: It's so hot today! B: Tell me about it! No wonder everyone's at the beach", "A: It's really hot today! B: Tell me about it! No wonder everyone's going to the beach", "A: It's so hot today! B: Tell me about it! No wonder everyone is at the beach", "A: It's so hot today! B: Tell me about it! No wonder everyone's going to the beach"],
          feedback: fb("공감 + 당연함.", "Tell me about it! No wonder everyone's at the beach.", "두 반응 결합.", "It's boiling!", "엄청 더워!"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Ellipsis after auxiliaries", titleKo: "조동사 뒤 생략",
      objective: "앞에서 나온 동사구를 반복하지 않고 조동사(I have, she can't, they will), to(I'd love to), 비교 구문(than I did)만 남기는 생략을 정확히 사용합니다.",
      grammarTopicId: "ellipsis-auxiliaries",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:ellipsis-auxiliaries"], prompt: "A: 'Can you swim?' B: 'Yes, I ___.'",
          options: [
            { text: "can", why: "정답. 조동사만 남김." },
            { text: "can swim it", why: "it은 쓰지 않습니다." },
            { text: "do", why: "질문의 조동사 can을 그대로." },
          ],
          answer: 0,
          feedback: fb("질문의 조동사를 그대로 사용.", "Yes, I can.", "Yes, I can swim도 가능하지만 반복적.", "No, I can't.", "아니, 못 해."),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:ellipsis-auxiliaries"], sentence: "A: 'Would you like to join us?' B: 'I'd love ___!'",
          answers: ["to"], traps: { it: "I'd love it은 '그게 좋아'로 뜻이 다릅니다.", too: "철자: to (부정사)." },
          feedback: fb("to만 남기는 생략.", "I'd love to!", "I'd love to join you의 생략.", "I'd like to, but …", "그러고 싶지만 …"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:ellipsis-auxiliaries"], sentence: "She didn't finish the race, but her brother finished.",
          answers: ["She didn't finish the race, but her brother did"],
          feedback: fb("반복 동사 → did.", "She didn't finish the race, but her brother did.", "과거 시제는 did로 대신.", "…, but I did.", "…, 하지만 나는 했어."),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:ellipsis-auxiliaries"], instruction: "Shorten by using ellipsis after the auxiliary.", source: "I haven't been to Jeju, but my sister has been to Jeju.",
          answers: ["I haven't been to Jeju, but my sister has"],
          feedback: fb("has been to Jeju → has.", "I haven't been to Jeju, but my sister has.", "완료형은 have/has만 남김.", "…, but she has.", "…, 하지만 그녀는 가 봤어."),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:ellipsis-auxiliaries"], prompt: "Choose the natural comparison: 'He runs faster than ___.'",
          options: [
            { text: "I do", why: "정답. 비교 뒤 조동사 do." },
            { text: "I run fast", why: "run fast를 되풀이할 필요가 없습니다. than 뒤에서는 조동사 do로 줄입니다: than I do." },
            { text: "I am", why: "runs와 맞지 않습니다." },
          ],
          answer: 0,
          feedback: fb("than + 주어 + 조동사.", "He runs faster than I do.", "구어에서는 than me도 흔함.", "more than I expected", "예상보다 더"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:ellipsis-auxiliaries"], ko: "나는 가고 싶지 않았지만 가야 했어.",
          words: ["I", "didn't", "want", "to", "go,", "but", "I", "had", "to"], answers: ["I didn't want to go, but I had to"],
          feedback: fb("had to (go) 생략.", "I didn't want to go, but I had to.", "to에 약간의 강세 /tuː/.", "You don't have to if you don't want to.", "원하지 않으면 안 해도 돼."),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:ellipsis-auxiliaries"], source: "A: 숙제 끝냈어? B: 아직, 하지만 곧 끝낼 거야.",
          answers: ["A: Have you finished your homework? B: Not yet, but I will soon", "A: Have you finished your homework? B: Not yet, but I will", "A: Did you finish your homework? B: Not yet, but I will soon", "A: Have you done your homework? B: Not yet, but I will soon"],
          feedback: fb("I will (finish it) soon.", "Not yet, but I will soon.", "미래 조동사만 남김.", "I'm about to.", "막 하려던 참이야."),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a play script", titleKo: "읽기: 희곡 대본",
      objective: "남매의 짧은 말다툼을 담은 연습용 가상 희곡을 읽고, 생략과 대용이 대화를 어떻게 빠르고 자연스럽게 만드는지, 인물의 감정이 어떻게 드러나는지 분석합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:ellipsis-auxiliaries"], passage: SCRIPT, question: "In 'Lost something?', what has been left out?",
          options: [
            { text: "'Have you' (Have you lost something?)", why: "정답. 구어의 문두 생략." },
            { text: "'the key'", why: "목적어는 something으로 남아 있습니다." },
            { text: "Nothing: it is a complete sentence.", why: "주어와 조동사가 생략되었습니다." },
          ],
          answer: 0,
          feedback: fb("구어 문두 생략.", "(Have you) lost something?", "친한 사이의 짧은 질문.", "(Do you) want a coffee?", "커피 마실래?"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:ellipsis-auxiliaries"], passage: SCRIPT, question: "What does Nina mean by 'Either you have or you haven't'?",
          options: [
            { text: "Either you have seen it or you haven't seen it: give me a clear answer.", why: "정답. seen it 생략." },
            { text: "Either you have a key or you don't.", why: "질문은 열쇠를 봤는지입니다." },
            { text: "She is asking him to leave.", why: "나가라는 말이 아닙니다. 댄이 might have로 얼버무리자 봤는지 안 봤는지 분명히 하라는 말입니다." },
          ],
          answer: 0,
          feedback: fb("조동사 뒤 생략 + 짜증.", "Either you have (seen it) or you haven't (seen it).", "might have의 모호함에 대한 반발.", "Make up your mind.", "결정해."),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: SCRIPT, question: "Why is Nina annoyed?",
          options: [
            { text: "Dan lent the spare key to Joe without asking her.", why: "정답." },
            { text: "Dan lost his own key.", why: "그의 열쇠는 있습니다." },
            { text: "Their mother isn't coming.", why: "어머니는 8시에 옵니다." },
          ],
          answer: 0,
          feedback: fb("갈등의 원인.", "I lent it to Joe. / You did what? Without asking me?", "You did what? = 놀람·분노.", "Without asking me?", "나한테 묻지도 않고?"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:substitution-so-not-one"], passage: SCRIPT, question: "In 'The one with the red ribbon?', what does 'one' replace?",
          options: [
            { text: "key", why: "정답. 명사 반복 대신 one." },
            { text: "ribbon", why: "ribbon은 그대로 있습니다." },
            { text: "drawer", why: "서랍은 니나가 뒤지던 곳입니다. 바로 앞의 The spare key를 one이 받습니다." },
          ],
          answer: 0,
          feedback: fb("one = 앞의 가산 명사.", "The one (= the key) with the red ribbon?", "the one + 전치사구.", "the one on the left", "왼쪽에 있는 거"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: SCRIPT, question: "What is revealed at the end?",
          options: [
            { text: "Dan is staying at Joe's, which is why Joe needed a key.", why: "정답. 반전." },
            { text: "Joe has lost the key.", why: "조가 열쇠를 잃어버렸다는 말은 없습니다. I'm staying at Joe's 뒤에 이유가 나옵니다." },
            { text: "Their mother has a key already.", why: "열쇠가 필요하다고 했습니다." },
          ],
          answer: 0,
          feedback: fb("as it happens = 마침, 실은.", "I'm staying at Joe's. Which is, as it happens, why he needed a key.", "Which로 시작하는 구어 덧붙임.", "as it happens", "공교롭게도"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "vocab:same-here"], passage: SCRIPT, question: "What does Dan's final line 'So I've been told' suggest?",
          options: [
            { text: "People often call him unbelievable, and he doesn't seem to mind.", why: "정답. 생략(I've been told that I'm unbelievable) + 뻔뻔함." },
            { text: "He is apologising sincerely.", why: "미안하다는 말이 아닙니다. '그런 말 많이 들었어'라며 태연하게 넘깁니다." },
            { text: "He didn't hear what Nina said.", why: "못 들었다면 되물었을 것입니다. So가 You're unbelievable이라는 말을 받아 대답합니다." },
          ],
          answer: 0,
          feedback: fb("so = 앞 내용 대용.", "So I've been told. (= I've been told that I'm unbelievable.)", "유머러스한 맺음.", "So they say.", "그렇다더라."),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: quick exchanges", titleKo: "듣기: 빠른 짧은 대화",
      objective: "생략, 대용, 축약 형태가 많은 연습용 가상 짧은 대화를 듣고 생략된 부분을 복원해 의미를 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "grammar:ellipsis-auxiliaries"],
          audio: "(practice scenario) A: Coffee? B: Please. Milk, no sugar.",
          options: ["B would like a coffee with milk and no sugar.", "B doesn't want coffee.", "B wants sugar but no milk."], answers: ["B would like a coffee with milk and no sugar."],
          feedback: fb("극단적 생략 구어.", "(Would you like a) coffee? / (Yes,) please.", "명사만으로 질문.", "Tea?", "차 마실래?"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "pron:reduced-forms"],
          audio: "Do you want to grab some lunch?",
          answers: ["Do you want to grab some lunch?", "Do you want to grab some lunch", "Do you wanna grab some lunch?"],
          feedback: fb("d'you wanna.", "d'you WANna GRAB some LUNCH?", "grab lunch = 간단히 먹다.", "grab a coffee", "커피 한잔하다"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:substitution-so-not-one"],
          audio: "A: Is Sara coming? B: I doubt it. She said she might, but she's got an exam.",
          options: ["Sara probably isn't coming.", "Sara is definitely coming.", "Sara has no exam."], answers: ["Sara probably isn't coming."],
          feedback: fb("I doubt it + she might (come) 생략.", "I doubt it. She said she might.", "might 뒤 come 생략.", "I doubt it.", "아닐 것 같아."),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:no-wonder"],
          audio: "No wonder you're tired. You've been working all weekend.",
          answers: ["No wonder you're tired. You've been working all weekend.", "No wonder you're tired. You've been working all weekend", "No wonder you are tired. You have been working all weekend."],
          feedback: fb("이유 + No wonder.", "no WONder you're TIRED", "현재완료 진행.", "No wonder!", "그럴 만하지!"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:fair-enough"],
          audio: "A: I'm not lending you my car again. You brought it back with no petrol. B: Fair enough.",
          options: ["B accepts that A's decision is reasonable.", "B is angry with A.", "B didn't use the car."], answers: ["B accepts that A's decision is reasonable."],
          feedback: fb("Fair enough = 수긍.", "Fair enough.", "자신의 잘못 인정 뉘앙스.", "I deserved that.", "그럴 만해."),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:ellipsis-auxiliaries"],
          target: "Friend: I've never been skiing. Have you?", promptKo: "조동사만 남긴 짧은 대답으로 답하고 한 문장 덧붙이세요 (Yes, I have. / No, I haven't either.).",
          requirements: [
            { pattern: "\\b(i have|i haven't|neither have i|me neither|nor have i)\\b", label: "조동사 생략 대답" },
          ],
          feedback: fb("Have you? → I have / I haven't.", "Yes, I have, once. I was terrible at it!", "짧은 대답 + 덧붙임.", "Me neither.", "나도 안 해 봤어."),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: edit for conciseness", titleKo: "쓰기: 간결하게 다듬기",
      objective: "반복이 많은 글을 생략, 대용(one, do so, this), 불필요한 표현 삭제로 간결하게 고쳐 씁니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:ellipsis-writing"], prompt: "Which version is the most concise and still clear?",
          options: [
            { text: "Some students chose history; others, geography.", why: "정답. 동사 생략 (others chose geography)." },
            { text: "Some students chose history and some other students chose geography.", why: "students chose를 두 번 썼습니다. 반복되는 동사는 빼고 others, geography로 줄입니다." },
            { text: "Some students chose history, geography.", why: "others가 빠져 같은 학생이 두 과목을 고른 것처럼 읽힙니다. others, geography라고 해야 합니다." },
          ],
          answer: 0,
          feedback: fb("쉼표로 동사 생략 (격식 문어).", "Some students chose history; others, geography.", "gapping.", "Tom ordered fish; Jane, steak.", "톰은 생선을, 제인은 스테이크를 주문했다."),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:substitution-so-not-one"], instruction: "Replace the repeated phrase with 'this'.", source: "The company reduced its prices. The company reducing its prices attracted many new customers.",
          answers: ["The company reduced its prices. This attracted many new customers", "The company reduced its prices, and this attracted many new customers", "The company reduced its prices, which attracted many new customers"],
          feedback: fb("this = 앞 문장 전체.", "The company reduced its prices. This attracted many new customers.", "which로 연결도 가능.", "This led to …", "이것은 ~으로 이어졌다."),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:ellipsis-writing", "grammar:substitution-so-not-one", "grammar:ellipsis-auxiliaries"],
          prompt: "Rewrite this paragraph to make it concise (80–120 words): 'Our team wanted to finish the project in May. Our team did not finish the project in May because the supplier was late. The supplier said that the supplier would deliver the parts in April, but the supplier did not deliver the parts in April. The new parts are better than the old parts. We have learned that we should check suppliers carefully, and in future we will check suppliers carefully. Some team members want to change suppliers and some team members do not want to change suppliers.'",
          promptKo: "위 반복적인 단락을 80~120단어로 간결하게 고쳐 쓰세요. 대명사(it, they, this), 조동사 뒤 생략(did not / would / will), one/ones 대용, 'others' 등을 이용해 반복을 없애되 의미는 모두 유지하세요.",
          minWords: 60,
          requirements: [
            { pattern: "\\b(but (it|they) (did not|didn't)|but did not|but didn't|which (it|they) did not|but failed to)\\b", label: "조동사 뒤 생략" },
            { pattern: "\\b(ones|one)\\b", label: "one/ones 대용" },
            { pattern: "\\b(will in future|in future we will|and will|we will do so|we will)\\b", label: "미래 생략·대용" },
            { pattern: "\\b(others|some do not|some don't|others do not|others don't)\\b", label: "others 대용" },
          ],
          sample: "Our team wanted to finish the project in May but was unable to, because the supplier was late. They had promised to deliver the parts in April but did not. However, the new parts are better than the old ones, so the delay was not entirely negative.\nWe have learned that we should check suppliers carefully, and in future we will. Some team members would now like to change suppliers; others would prefer not to. We will discuss this at our next meeting and make a final decision then.",
          feedback: fb("반복 → 대명사·생략·대용.", "They had promised to deliver the parts in April but did not.", "의미는 유지, 길이는 절반.", "Less is more.", "적을수록 좋다."),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Ellipsis in writing", titleKo: "글에서의 생략",
      objective: "격식 문어에서 쓰는 생략(등위절의 주어·조동사 생략, 쉼표로 동사 생략, if necessary / where possible / when asked 같은 축약 부사절)을 익혀 간결하게 씁니다.",
      grammarTopicId: "ellipsis-writing",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:ellipsis-writing"], prompt: "Which is the correct shortened version of 'If it is necessary, we will extend the deadline'?",
          options: [
            { text: "If necessary, we will extend the deadline.", why: "정답. it is 생략." },
            { text: "If necessarily, we will extend the deadline.", why: "부사가 아니라 형용사입니다." },
            { text: "If is necessary, we will extend the deadline.", why: "주어만 빼면 안 됩니다." },
          ],
          answer: 0,
          feedback: fb("If necessary / If possible / Where possible.", "If necessary, we will extend the deadline.", "주어 + be 동시 생략.", "where possible", "가능한 경우"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:ellipsis-writing"], sentence: "When ___, staff should show their ID cards. (When they are asked)",
          answers: ["asked"], traps: { asking: "수동 의미이므로 과거분사 asked.", ask: "축약 부사절은 과거분사입니다." },
          feedback: fb("When (they are) asked → When asked.", "When asked, staff should show their ID cards.", "주절 주어와 같을 때만.", "unless instructed otherwise", "달리 지시가 없는 한"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:ellipsis-writing"], sentence: "While walking home, the rain started.",
          answers: ["While I was walking home, the rain started", "While walking home, I got caught in the rain", "While I was walking home, it started to rain"],
          feedback: fb("축약 부사절의 주어 = 주절의 주어.", "While walking home, I got caught in the rain.", "the rain이 걸은 것이 아님 (dangling).", "While waiting, …", "기다리는 동안, …"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:ellipsis-writing"], instruction: "Shorten by omitting the repeated subject and auxiliary.", source: "The documents were checked and the documents were signed.",
          answers: ["The documents were checked and signed"],
          feedback: fb("등위절 공통 주어 + 조동사 생략.", "The documents were checked and signed.", "and로 묶기.", "reviewed and approved", "검토 후 승인됨"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:ellipsis-writing"], prompt: "'Profits rose by 10% in 2023 and by 15% in 2024.' What has been omitted?",
          options: [
            { text: "'profits rose' before 'by 15%'", why: "정답." },
            { text: "'in 2023'", why: "2023은 남아 있습니다." },
            { text: "nothing", why: "두 번째 절의 주어와 동사가 생략되었습니다." },
          ],
          answer: 0,
          feedback: fb("반복되는 주어·동사 생략.", "… and (profits rose) by 15% in 2024.", "데이터 글에서 흔함.", "and by a further 5%", "그리고 추가로 5%"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:ellipsis-writing"], ko: "가능한 경우 대중교통을 이용해야 한다.",
          words: ["Where", "possible,", "public", "transport", "should", "be", "used"], answers: ["Where possible, public transport should be used"],
          feedback: fb("Where possible = 가능한 경우.", "Where possible, public transport should be used.", "공문서 정형.", "where appropriate", "적절한 경우"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:ellipsis-writing"], source: "필요한 경우, 지원자는 추가 서류를 제출하도록 요청받을 수 있다.",
          answers: ["If necessary, applicants may be asked to submit additional documents", "If necessary, applicants may be asked to provide additional documents", "Where necessary, applicants may be asked to submit additional documents", "If required, applicants may be asked to submit additional documents", "If necessary, applicants may be asked to submit further documents"],
          feedback: fb("If necessary + 수동.", "If necessary, applicants may be asked to submit additional documents.", "공문 간결체.", "if required", "필요한 경우"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 12 exam", titleKo: "12단원 시험",
      objective: "C1 12단원의 채움말, 반응 표현, so/not/one 대용, 조동사 뒤 생략, 글에서의 생략, 축약 구어 형태, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:substitution-so-not-one"], prompt: "A: 'Is it going to be expensive?' B: 'I'm afraid ___.' (Yes, it is.)",
          options: [
            { text: "so", why: "정답. I'm afraid so = 유감이지만 그래." },
            { text: "not", why: "I'm afraid not은 '유감이지만 아니야'." },
            { text: "it", why: "I'm afraid it은 틀립니다." },
          ],
          answer: 0,
          feedback: fb("I'm afraid so / I'm afraid not.", "I'm afraid so.", "나쁜 소식 긍정.", "I'm afraid not.", "유감이지만 아니에요."),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:ellipsis-auxiliaries"], sentence: "I don't eat meat, but my husband ___.",
          answers: ["does"], traps: { do: "주어 my husband는 3인칭 단수입니다.", eats: "조동사로 대신합니다." },
          feedback: fb("eats meat → does.", "I don't eat meat, but my husband does.", "주어 일치.", "…, but she does.", "…, 하지만 그녀는 해."),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:substitution-so-not-one"], sentence: "I need some bread. Can you buy one on your way home?",
          answers: ["I need some bread. Can you buy some on your way home?", "I need some bread. Can you buy a loaf on your way home?", "I need some bread. Can you get some on your way home?"],
          feedback: fb("불가산 bread → some.", "Can you buy some on your way home?", "a loaf는 가산 단위.", "a loaf of bread", "빵 한 덩어리"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["vocab:tell-me-about-it"], prompt: "A: 'Mondays are the worst.' Which reply shows strong agreement?",
          options: [
            { text: "Tell me about it!", why: "정답." },
            { text: "No wonder!", why: "이유를 듣고 납득할 때 씁니다." },
            { text: "You bet?", why: "질문 억양으로는 어색합니다." },
          ],
          answer: 0,
          feedback: fb("Tell me about it = 내 말이!", "Tell me about it!", "공감.", "You can say that again!", "그 말 백번 맞아!"),
        },
        {
          id: `${U}-ex-e5`, type: "fill", tags: ["grammar:ellipsis-writing"], sentence: "Where ___, please use the stairs instead of the lift.",
          answers: ["possible"], traps: { possibly: "형용사 possible입니다.", possibility: "명사는 이 자리에 맞지 않습니다." },
          feedback: fb("Where possible.", "Where possible, please use the stairs.", "it is 생략.", "if possible", "가능하면"),
        },
        {
          id: `${U}-ex-e6`, type: "read", tags: ["reading"], passage: SCRIPT, question: "How does Nina feel at the end of the scene?",
          options: [
            { text: "Exasperated with Dan", why: "정답. You're unbelievable." },
            { text: "Grateful to Dan", why: "Typical과 You're unbelievable은 고마움이 아니라 어이없음을 나타냅니다." },
            { text: "Worried about Joe", why: "조를 걱정하는 말은 없습니다. 니나의 감정은 댄에게 한 You're unbelievable에 있습니다." },
          ],
          answer: 0,
          feedback: fb("감정 추론.", "(Pause.) You're unbelievable.", "Pause = 말문이 막힘.", "exasperated", "몹시 짜증 난"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:reduced-forms"],
          audio: "Lemme know if you need anything.",
          options: ["Let me know if you need anything.", "Lend me anything you need.", "Leave me if you need anything."], answers: ["Let me know if you need anything."],
          feedback: fb("lemme = let me.", "LEMme KNOW if you NEED ANything", "축약 형태.", "Let me know.", "알려 줘."),
        },
        {
          id: `${U}-ex-e8`, type: "transform", tags: ["grammar:ellipsis-auxiliaries"], instruction: "Shorten using ellipsis after the auxiliary.", source: "I thought the film would be good, and it was good.",
          answers: ["I thought the film would be good, and it was"],
          feedback: fb("was good → was.", "I thought the film would be good, and it was.", "be 동사 뒤 생략.", "…, and it was!", "…, 정말 그랬어!"),
        },
        {
          id: `${U}-ex-e9`, type: "mcq", tags: ["vocab:or-something"], prompt: "Which filler is LEAST suitable in a formal written report?",
          options: [
            { text: "and stuff", why: "정답. 비격식 구어 표현." },
            { text: "and so on", why: "중립적으로 쓸 수 있습니다." },
            { text: "etc.", why: "격식 문서에서도 씁니다." },
          ],
          answer: 0,
          feedback: fb("구어 채움말 ↔ 격식 문어.", "and stuff (구어) / and so on, etc. (문어)", "레지스터 구별.", "among others", "그 밖에도"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:ellipsis-auxiliaries", "grammar:substitution-so-not-one"], source: "A: 그 사람 올까? B: 올 것 같아. 온다고 했거든.",
          answers: ["A: Will he come? B: I think so. He said he would", "A: Is he coming? B: I think so. He said he would", "A: Will he come? B: I think so. He said he would come", "A: Is he coming? B: I think so. He said he was", "A: Do you think he'll come? B: I think so. He said he would"],
          feedback: fb("I think so + he would (come) 생략.", "I think so. He said he would.", "대용과 생략 결합.", "He said he might.", "올 수도 있다고 했어."),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "substitution-so-not-one",
      level: "C1",
      title: "Substitution: so, not, one, do so",
      titleKo: "대용 (so, not, one, do so)",
      concept:
        "대용(substitution)은 앞에서 나온 말을 반복하지 않고 짧은 대용어로 바꾸는 것입니다. 영어는 반복을 매우 싫어하는 언어여서, 절 전체는 so/not으로(I think so, I hope not), 가산 명사는 one/ones로(the red one), 동사구는 do so/do that/do it으로 대신합니다. 이런 대용을 자연스럽게 쓰면 말과 글이 간결하고 원어민처럼 들립니다.",
      structure: {
        formulas: [
          "절 대용 (긍정): I think so / I hope so / I suppose so / I'm afraid so / I expect so",
          "절 대용 (부정): I hope not / I'm afraid not / I don't think so / I guess not",
          "명사 대용: a/the + 형용사 + one(s) / this one, the ones on the left",
          "동사구 대용: do so (격식) / do that, do it (구어)",
          "불가산 명사: some / any (one ✗)",
        ],
        parts: [
          { label: "so / not", ko: "that절 대신" },
          { label: "one / ones", ko: "가산 명사 대신" },
          { label: "do so", ko: "동사구 대신" },
        ],
        wordOrder: "think, believe, expect는 부정할 때 보통 동사 쪽을 부정합니다: 'I don't think so'(자연스러움) / 'I think not'(격식·드묾). 반면 hope, be afraid는 not을 씁니다: 'I hope not'(O) / 'I don't hope so'(X). one은 단독으로 쓰지 않고 관사·형용사·this/that과 함께 씁니다.",
      },
      explanation: [
        {
          heading: "so와 not으로 절 대신하기",
          body:
            "'Will it rain tomorrow?'라는 질문에 'I think it will rain tomorrow'라고 답하면 반복이 많아 부자연스럽습니다. 영어에서는 that절 전체를 so로 바꿔 'I think so'라고 합니다. 부정은 동사에 따라 다릅니다. think, believe, expect, suppose는 'I don't think so'처럼 동사를 부정하는 것이 일반적이고, hope, be afraid, guess는 'I hope not', 'I'm afraid not', 'I guess not'처럼 not을 씁니다. 'I don't hope so'는 틀린 표현입니다. 한국어 화자는 'I think yes', 'I hope no'라고 말하는 실수를 자주 하는데, 영어에서 yes/no는 이런 자리에 오지 않습니다. 'I'm afraid so'는 '유감이지만 그래', 'I'm afraid not'은 '유감이지만 아니야'로, 나쁜 소식을 부드럽게 전합니다.",
        },
        {
          heading: "one과 ones",
          body:
            "가산 명사를 반복하지 않으려면 one(단수)과 ones(복수)를 씁니다: 'I don't like the blue shirt. I prefer the red one.' 'These shoes are too small. Do you have any bigger ones?' one은 보통 관사나 형용사, this/that, which와 함께 쓰며 단독으로는 잘 쓰지 않습니다: 'Which one?', 'the one with the red ribbon'. 불가산 명사(milk, bread, information, advice)는 one으로 대신할 수 없고 some이나 any를 씁니다: 'I need some bread. Can you buy some?' 이 구별은 C1 학습자도 자주 틀리므로 명사의 가산성을 먼저 확인하세요.",
        },
        {
          heading: "do so, do that, do it",
          body:
            "동사구 전체를 반복하지 않으려면 do so, do that, do it을 씁니다. do so는 격식 있는 글이나 공식 안내에 쓰입니다: 'Passengers may leave the aircraft. Those who do so should take all their belongings.' 구어에서는 do that이나 do it이 더 자연스럽습니다: 'I'm going to ask for a pay rise.' 'Are you sure you want to do that?' 또 이 단원의 다음 문법에서 배우듯이, 조동사만 남기는 생략(I will, she can't)으로도 반복을 피할 수 있습니다. 대용과 생략 중 무엇을 쓸지는 레지스터와 리듬에 따라 고르면 됩니다.",
        },
      ],
      examples: [
        { en: "A: Is the shop still open? B: I think so.", ko: "A: 가게 아직 열었을까? B: 그런 것 같아.", note: "so = that절" },
        { en: "A: Will it rain tomorrow? B: I hope not.", ko: "A: 내일 비 올까? B: 안 오면 좋겠어.", note: "hope not" },
        { en: "A: Will he be late? B: I don't think so.", ko: "A: 그 사람 늦을까? B: 아닐 것 같아.", note: "don't think so" },
        { en: "I don't like the blue shirt. I prefer the red one.", ko: "파란 셔츠는 별로야. 빨간 게 좋아.", note: "one" },
        { en: "These shoes are too small. Do you have any bigger ones?", ko: "이 신발은 너무 작아요. 더 큰 거 있나요?", note: "ones" },
        { en: "You may leave early. If you do so, please inform reception.", ko: "일찍 가셔도 됩니다. 그렇게 하실 경우 안내 데스크에 알려 주세요.", note: "do so (격식)" },
      ],
      mistakes: [
        { wrong: "I think yes.", right: "I think so.", why: "절 대용은 so." },
        { wrong: "I don't hope so.", right: "I hope not.", why: "hope는 not으로 부정." },
        { wrong: "I need some milk. Can you buy one?", right: "I need some milk. Can you buy some?", why: "불가산 명사는 one으로 대신하지 않습니다." },
      ],
      comparison: {
        title: "대용어 정리",
        headers: ["대신하는 것", "대용어"],
        rows: [
          { a: "that절 (긍정)", b: "so: I think so, I hope so" },
          { a: "that절 (부정)", b: "not: I hope not / I don't think so" },
          { a: "가산 명사", b: "one / ones" },
          { a: "불가산 명사", b: "some / any" },
          { a: "동사구", b: "do so (격식) / do that, do it (구어)" },
        ],
        summary: "절은 so/not, 가산 명사는 one(s), 동사구는 do so: 반복 대신 대용어를 쓰세요.",
      },
    },
    {
      id: "ellipsis-auxiliaries",
      level: "C1",
      title: "Ellipsis after auxiliaries",
      titleKo: "조동사 뒤 생략",
      concept:
        "생략(ellipsis)은 앞에서 나온 내용을 아예 말하지 않는 것입니다. 영어 구어에서 가장 흔한 생략은 조동사(be, do, have, can, will, should 등)만 남기고 뒤의 동사구를 빼는 것입니다: 'Can you swim? Yes, I can.' 'She didn't finish, but her brother did.' to부정사 뒤의 동사도 to만 남기고 생략할 수 있습니다: 'I'd love to.' 'I didn't want to go, but I had to.' 이 생략은 원어민 대화의 기본 리듬을 이룹니다.",
      structure: {
        formulas: [
          "조동사 유지: Yes, I can. / No, she hasn't. / He said he would.",
          "do 대체: She didn't finish, but her brother did.",
          "to 유지: I'd love to. / I didn't want to, but I had to.",
          "비교: He runs faster than I do. / It was better than I expected (it to be).",
          "be 뒤: I thought it would be good, and it was.",
        ],
        parts: [
          { label: "modal / have / be", ko: "그대로 남김" },
          { label: "do / does / did", ko: "일반 동사 대신" },
          { label: "to", ko: "to부정사의 동사 생략" },
        ],
        wordOrder: "생략할 때 남기는 조동사는 앞 문장의 시제와 주어에 맞춥니다: 'I don't eat meat, but my husband does.' 남은 조동사는 강세를 받으며 축약하지 않습니다: 'Yes, I have.'(O) / 'Yes, I've.'(X). to로 끝나는 생략에서 to는 약형 /tə/가 아니라 /tuː/로 발음합니다.",
      },
      explanation: [
        {
          heading: "짧은 대답과 맞장구",
          body:
            "영어의 짧은 대답은 질문의 조동사를 그대로 받아 씁니다. 'Can you swim?' → 'Yes, I can.' 'Have you finished?' → 'Not yet, but I will.' 'Is she coming?' → 'She might.' 이렇게 하면 같은 동사구(swim, finish it, come)를 반복하지 않아도 의미가 분명합니다. 일반 동사 문장에서는 do/does/did가 조동사 역할을 합니다: 'She didn't finish the race, but her brother did.' 이때 남는 조동사는 생략된 내용을 대표하기 때문에 축약하지 않고 강세를 줍니다. 'Yes, I've'나 'Yes, I'm'은 틀린 형태입니다.",
        },
        {
          heading: "to만 남기는 생략",
          body:
            "want to, would love to, have to, need to, be going to 뒤의 동사가 앞에서 이미 나왔다면 to만 남기고 생략합니다. 'Would you like to join us?' → 'I'd love to!' 'Why did you go?' → 'I didn't want to, but I had to.' 'You don't have to if you don't want to.' 이때 to를 빼고 'I'd love!'나 'I had.'라고 하면 틀리고, 'I'd love it'은 '그게 좋아'로 뜻이 달라집니다. to는 문장 끝에 오므로 약형 /tə/가 아니라 강형 /tuː/로 분명히 발음해야 합니다.",
        },
        {
          heading: "비교와 대조 구문",
          body:
            "비교 구문에서도 반복되는 동사는 조동사로 대신합니다: 'He runs faster than I do', 'She's earned more this year than she did last year', 'The film was better than I expected.' 대조 구문에서는 but 뒤에서 자주 생략합니다: 'I haven't been to Jeju, but my sister has.' 'I thought the film would be good, and it was.' 구어에서는 'He runs faster than me'처럼 목적격 대명사도 흔히 쓰지만, 격식 글에서는 'than I do'가 더 정확한 형태로 여겨집니다. 이렇게 조동사 생략을 익히면 문장이 짧아지면서 리듬은 오히려 강해집니다.",
        },
      ],
      examples: [
        { en: "A: Can you swim? B: Yes, I can.", ko: "A: 수영할 줄 알아? B: 응, 할 줄 알아.", note: "조동사 유지" },
        { en: "She didn't finish the race, but her brother did.", ko: "그녀는 완주하지 못했지만 오빠는 했다.", note: "did 대체" },
        { en: "A: Would you like to join us? B: I'd love to!", ko: "A: 같이 갈래? B: 좋지!", note: "to 유지" },
        { en: "I didn't want to go, but I had to.", ko: "가고 싶지 않았지만 가야 했다.", note: "had to" },
        { en: "I haven't been to Jeju, but my sister has.", ko: "나는 제주도에 가 본 적 없지만 언니는 가 봤다.", note: "has" },
        { en: "He runs faster than I do.", ko: "그는 나보다 빨리 달린다.", note: "비교" },
      ],
      mistakes: [
        { wrong: "A: Have you finished? B: Yes, I've.", right: "Yes, I have.", why: "생략 뒤 조동사는 축약하지 않습니다." },
        { wrong: "I'd love!", right: "I'd love to!", why: "to를 남겨야 합니다." },
        { wrong: "I don't eat meat, but my husband do.", right: "I don't eat meat, but my husband does.", why: "주어에 맞는 조동사." },
      ],
      comparison: {
        title: "생략 전과 후",
        headers: ["반복", "생략"],
        rows: [
          { a: "Yes, I can swim.", b: "Yes, I can." },
          { a: "…, but her brother finished the race.", b: "…, but her brother did." },
          { a: "I'd love to join you.", b: "I'd love to." },
          { a: "…, but my sister has been to Jeju.", b: "…, but my sister has." },
        ],
        summary: "조동사와 to를 남기고 나머지는 지우세요. 남은 조동사는 축약하지 않고 강세를 줍니다.",
      },
    },
    {
      id: "ellipsis-writing",
      level: "C1",
      title: "Ellipsis in writing",
      titleKo: "글에서의 생략",
      concept:
        "격식 있는 글에서도 생략은 간결함을 위한 중요한 도구입니다. 등위절에서 반복되는 주어와 조동사를 생략하고(The documents were checked and signed), 쉼표로 반복 동사를 대신하며(Some chose history; others, geography), 부사절의 주어와 be동사를 생략한 축약형(if necessary, where possible, when asked)을 씁니다. 단, 축약 부사절은 주절의 주어와 생략된 주어가 같을 때만 쓸 수 있습니다.",
      structure: {
        formulas: [
          "공통 주어·조동사 생략: The documents were checked and (were) signed.",
          "공통 동사 생략 (gapping): Tom ordered fish; Jane, steak.",
          "축약 부사절: if (it is) necessary / where (it is) possible / when (they are) asked",
          "분사 부사절: While (I was) walking home, I …",
          "반복 수치 구문: Profits rose by 10% in 2023 and (by) 15% in 2024.",
        ],
        parts: [
          { label: "coordination", ko: "등위절 생략" },
          { label: "gapping", ko: "쉼표로 동사 생략" },
          { label: "reduced clauses", ko: "if/when/where + 형용사·분사" },
        ],
        wordOrder: "축약 부사절의 의미상 주어는 주절의 주어와 같아야 합니다. 'While walking home, the rain started'는 비가 걸어간 것이 되어 틀립니다(dangling). 'While walking home, I got caught in the rain'처럼 주절의 주어를 맞추세요. gapping에서는 생략된 동사 자리에 쉼표를 둡니다.",
      },
      explanation: [
        {
          heading: "등위절의 생략",
          body:
            "and, but, or로 연결된 두 절이 같은 주어나 조동사를 공유하면 두 번째 것을 생략합니다. 'The documents were checked and the documents were signed'는 'The documents were checked and signed'로 줄일 수 있습니다. 'Our team wanted to finish in May but was unable to'처럼 주어를 생략하고 동사만 이어 쓸 수도 있습니다. 데이터 글에서는 반복되는 주어와 동사를 생략해 수치만 나열하는 경우가 많습니다: 'Profits rose by 10% in 2023 and by 15% in 2024.' 이런 생략은 정보를 빠르게 전달하는 보고서, 요약문, 학술 글에서 특히 유용합니다.",
        },
        {
          heading: "쉼표로 동사 생략하기",
          body:
            "두 절이 같은 동사를 쓰면서 주어와 목적어만 다를 때, 두 번째 절의 동사를 생략하고 그 자리에 쉼표를 둘 수 있습니다. 이를 gapping이라고 합니다: 'Some students chose history; others, geography.' 'Tom ordered fish; Jane, steak.' 이 구조는 다소 격식 있고 문어적이어서 구어에서는 잘 쓰지 않습니다. 세미콜론으로 두 절을 나누고 두 번째 절의 동사 자리에 쉼표를 찍는 것이 일반적인 형태입니다. 생략된 동사가 무엇인지 독자가 쉽게 알 수 있을 때만 사용하세요.",
        },
        {
          heading: "축약 부사절",
          body:
            "공문서와 안내문은 'if it is necessary', 'where it is possible', 'when they are asked'를 'if necessary', 'where possible', 'when asked'로 줄여 씁니다. 'If necessary, we will extend the deadline.' 'Where possible, public transport should be used.' 'When asked, staff should show their ID cards.' 분사 부사절도 비슷합니다: 'While walking home, I got caught in the rain.' 'Once completed, the form should be returned to reception.' 이때 가장 흔한 실수는 생략된 주어와 주절의 주어가 다른 것입니다. 'Once completed, please return the form'은 완성되는 것이 form이므로 엄밀히는 'Once completed, the form should be returned'가 정확합니다. 다만 'If necessary', 'Where possible'처럼 고정된 표현은 주어와 관계없이 널리 쓰입니다.",
        },
      ],
      examples: [
        { en: "The documents were checked and signed.", ko: "서류는 확인 후 서명되었다.", note: "공통 주어·조동사 생략" },
        { en: "Some students chose history; others, geography.", ko: "일부 학생은 역사를, 다른 학생들은 지리를 택했다.", note: "gapping" },
        { en: "If necessary, we will extend the deadline.", ko: "필요하면 마감을 연장하겠다.", note: "축약 부사절" },
        { en: "Where possible, public transport should be used.", ko: "가능한 경우 대중교통을 이용해야 한다.", note: "공문 정형" },
        { en: "When asked, staff should show their ID cards.", ko: "요청받으면 직원은 신분증을 보여 주어야 한다.", note: "when + 과거분사" },
        { en: "Profits rose by 10% in 2023 and by 15% in 2024.", ko: "이익은 2023년에 10%, 2024년에 15% 늘었다.", note: "반복 주어·동사 생략" },
      ],
      mistakes: [
        { wrong: "While walking home, the rain started.", right: "While I was walking home, the rain started. / While walking home, I got caught in the rain.", why: "축약절 주어 = 주절 주어." },
        { wrong: "If necessarily, we will extend it.", right: "If necessary, we will extend it.", why: "it is necessary → necessary (형용사)." },
        { wrong: "When asking, staff should show their ID.", right: "When asked, staff should show their ID.", why: "수동 의미는 과거분사." },
      ],
      comparison: {
        title: "글에서의 생략 유형",
        headers: ["원래 문장", "생략"],
        rows: [
          { a: "were checked and were signed", b: "were checked and signed" },
          { a: "Tom ordered fish; Jane ordered steak.", b: "Tom ordered fish; Jane, steak." },
          { a: "If it is necessary, …", b: "If necessary, …" },
          { a: "When they are asked, …", b: "When asked, …" },
        ],
        summary: "공통 부분은 한 번만: 단, 축약 부사절은 주어 일치를 꼭 확인하세요.",
      },
    },
  ],
  pron: [
    {
      id: "reduced-forms",
      level: "C1",
      title: "Reduced forms in fast speech",
      titleKo: "빠른 구어의 축약 형태",
      sounds: [
        { symbol: "dunno", label: "don't know /dəˈnəʊ/" },
        { symbol: "lemme / gimme", label: "let me /ˈlemi/, give me /ˈɡɪmi/" },
        { symbol: "kinda / sorta", label: "kind of /ˈkaɪndə/, sort of /ˈsɔːtə/" },
        { symbol: "d'you / didja / whatcha", label: "do you /djə/, did you /ˈdɪdʒə/, what are you /ˈwɒtʃə/" },
      ],
      mouth:
        "축약 형태에서는 기능어의 자음이 앞뒤 소리와 합쳐집니다. did you의 /d/ + /j/는 /dʒ/가 되어 'didja', what are you의 /t/ + /j/는 /tʃ/가 되어 'whatcha'가 됩니다. let me의 /t/는 거의 사라지고 /m/과 합쳐져 'lemme'가 됩니다. 입을 크게 움직이지 않고 빠르게 이어 말하는 것이 특징입니다.",
      voicing:
        "축약은 강세 없는 기능어에서 일어나므로, 문장의 리듬은 내용어 강세가 이끕니다: 'd'you WANna COME?', 'i DUNno'. 축약된 부분은 짧고 약하게, 강세 받는 내용어는 분명하게 말합니다.",
      koreanDifficulty:
        "한국어 화자는 교과서식으로 모든 단어를 또박또박 배워서 'didja', 'whaddaya' 같은 소리를 들으면 전혀 다른 단어로 착각하기 쉽습니다. 듣기에서는 이런 형태를 인식하는 것이 매우 중요합니다. 반면 말할 때는 무리하게 쓸 필요가 없고, 격식 상황이나 글에서는 쓰지 않아야 합니다(문자 메시지나 만화 대사는 예외).",
      stress:
        "축약 형태 자체는 약하게, 주변 내용어는 강하게: 'LEMme SEE', 'GIMme a MINute', 'i DUNno WHAT to DO', 'it's KINda HARD'. dunno는 예외적으로 -no에 강세가 옵니다: /dəˈnəʊ/.",
      linking:
        "자음 + /j/ 동화: did you → /dɪdʒə/, would you → /wʊdʒə/, what you → /wɒtʃə/, don't you → /dəʊntʃə/. 이 동화는 축약 형태 외에도 빠른 영어 전반에서 들립니다.",
      intonation:
        "축약 형태가 들어간 질문도 일반 질문과 같은 억양을 따릅니다: 'D'you wanna come? ↗' (Yes/No 상승), 'Whaddaya think? ↘' (Wh- 하강).",
      examples: [
        { word: "dunno (don't know)", ipa: "/dəˈnəʊ/", ko: "몰라" },
        { word: "lemme (let me)", ipa: "/ˈlemi/", ko: "~하게 해 줘" },
        { word: "gimme (give me)", ipa: "/ˈɡɪmi/", ko: "줘" },
        { word: "kinda (kind of)", ipa: "/ˈkaɪndə/", ko: "좀" },
        { word: "sorta (sort of)", ipa: "/ˈsɔːtə/", ko: "약간" },
        { word: "d'you (do you)", ipa: "/djə/", ko: "너 ~하니" },
        { word: "didja (did you)", ipa: "/ˈdɪdʒə/", ko: "너 ~했니" },
        { word: "whatcha (what are you)", ipa: "/ˈwɒtʃə/", ko: "너 뭐 ~하니" },
        { word: "gotcha (got you)", ipa: "/ˈɡɒtʃə/", ko: "알겠어 / 잡았다" },
        { word: "wouldja (would you)", ipa: "/ˈwʊdʒə/", ko: "~해 줄래" },
        { word: "outta (out of)", ipa: "/ˈaʊtə/", ko: "~ 밖으로" },
      ],
    },
  ],
  vocab: [
    {
      id: "kind-of", word: "kind of", ko: "좀, 약간; 일종의", ipa: "/ˈkaɪnd əv/", pos: "adverb / filler", level: "B2",
      examples: [
        { en: "I'm kind of tired, actually.", ko: "사실 좀 피곤해." },
        { en: "It's kind of hard to explain.", ko: "설명하기가 좀 어려워." },
      ],
      synonyms: ["sort of", "a bit", "rather"], antonyms: ["very", "extremely"], collocations: ["kind of tired", "kind of like", "kind of weird"],
      mistake: "격식 글에서는 somewhat, rather를 씁니다.",
      usage: "말을 완화하거나 정확하지 않음을 나타냄.", register: "구어",
    },
    {
      id: "sort-of", word: "sort of", ko: "약간, 좀; 일종의", ipa: "/ˈsɔːt əv/", pos: "adverb / filler", level: "B2",
      examples: [
        { en: "It was sort of an experiment, really.", ko: "사실 일종의 실험 같은 거였어." },
        { en: "I sort of agree with you.", ko: "어느 정도 네 말에 동의해." },
      ],
      synonyms: ["kind of", "somewhat"], antonyms: [], collocations: ["sort of agree", "sort of like"],
      mistake: "영국 구어에서 kind of보다 흔함.",
      usage: "단정을 피하고 말을 부드럽게 함.", register: "구어",
    },
    {
      id: "you-see", word: "you see", ko: "있잖아, 그게 말이야", ipa: "/juː ˈsiː/", pos: "discourse marker", level: "B2",
      examples: [
        { en: "I couldn't come. You see, my car broke down.", ko: "못 갔어. 그게, 차가 고장 났거든." },
        { en: "You see, the thing is, I've never done this before.", ko: "있잖아, 사실 이거 처음 해 봐." },
      ],
      synonyms: ["the thing is", "you know"], antonyms: [], collocations: ["you see, …"],
      mistake: "I see(알겠어)와 구별.",
      usage: "이유나 배경을 설명하기 시작할 때.", register: "구어",
    },
    {
      id: "let-me-think", word: "let me think", ko: "생각 좀 해 볼게, 어디 보자", ipa: "/ˌlet mi ˈθɪŋk/", pos: "phrase", level: "B1",
      examples: [
        { en: "Let me think … I think it was in 2019.", ko: "어디 보자 … 2019년이었던 것 같아." },
        { en: "Let me think about it and get back to you.", ko: "생각해 보고 다시 연락할게." },
      ],
      synonyms: ["let me see", "hang on"], antonyms: [], collocations: ["let me think about it", "let me see"],
      mistake: "let me + 동사원형 (thinking ✗).",
      usage: "대답 전에 생각할 시간을 벌 때.",
    },
    {
      id: "or-something", word: "or something", ko: "~ 같은 거", ipa: "/ɔː ˈsʌmθɪŋ/", pos: "phrase", level: "B2",
      examples: [
        { en: "Let's get a pizza or something.", ko: "피자 같은 거 먹자." },
        { en: "He's a lawyer or something.", ko: "그 사람 변호사인가 뭐 그래." },
      ],
      synonyms: ["or whatever", "or something like that"], antonyms: [], collocations: ["… or something", "or something like that"],
      mistake: "격식 글에는 쓰지 않습니다.",
      usage: "정확하지 않은 대안이나 비슷한 것을 나타냄.", register: "구어",
    },
    {
      id: "and-stuff", word: "and stuff", ko: "기타 등등, 그런 것들", ipa: "/ənd ˈstʌf/", pos: "phrase", level: "B2",
      examples: [
        { en: "We watched films, played games and stuff.", ko: "영화 보고 게임하고 그런 거 했어." },
        { en: "I need to buy shampoo and stuff.", ko: "샴푸랑 이것저것 사야 해." },
      ],
      synonyms: ["and so on", "and things like that", "etc."], antonyms: [], collocations: ["… and stuff", "and stuff like that"],
      mistake: "격식 글에서는 and so on / etc.",
      usage: "목록을 막연하게 끝낼 때.", register: "비격식",
    },
    {
      id: "no-way", word: "No way!", ko: "말도 안 돼! / 절대 안 돼", ipa: "/ˌnəʊ ˈweɪ/", pos: "exclamation", level: "B1",
      examples: [
        { en: "A: I won the lottery! B: No way!", ko: "A: 나 복권 당첨됐어! B: 말도 안 돼!" },
        { en: "No way am I paying that much.", ko: "그렇게 많이는 절대 안 내." },
      ],
      synonyms: ["You're joking!", "Really?"], antonyms: ["Of course"], collocations: ["No way!", "no way am I …"],
      mistake: "No way + 도치 = 강한 거절.",
      usage: "놀람이나 강한 거절.", register: "구어",
    },
    {
      id: "fair-enough", word: "Fair enough.", ko: "그럴 만하네, 알겠어", ipa: "/ˌfeər ɪˈnʌf/", pos: "phrase", level: "B2",
      examples: [
        { en: "A: I'd rather not go – I've got an early start. B: Fair enough.", ko: "A: 안 갈래, 내일 일찍 일어나야 해. B: 그래, 이해해." },
        { en: "Fair enough, but we still need a decision.", ko: "그건 그렇지만 그래도 결정은 해야 해." },
      ],
      synonyms: ["That's reasonable", "OK"], antonyms: [], collocations: ["Fair enough."],
      mistake: "Fair play(영국 구어: 잘했네)와 구별.",
      usage: "상대의 이유를 합리적이라고 수긍할 때.", register: "구어",
    },
    {
      id: "tell-me-about-it", word: "Tell me about it!", ko: "내 말이!", ipa: "/ˌtel mi əˈbaʊt ɪt/", pos: "phrase", level: "B2",
      examples: [
        { en: "A: This traffic is terrible! B: Tell me about it!", ko: "A: 교통 체증 최악이다! B: 내 말이!" },
        { en: "A: Exams are so stressful. B: Tell me about it.", ko: "A: 시험 너무 스트레스야. B: 그러게 말이야." },
      ],
      synonyms: ["You're telling me!", "I know!"], antonyms: [], collocations: ["Tell me about it!"],
      mistake: "실제로 설명해 달라는 뜻이 아님.",
      usage: "상대의 불평에 강하게 공감할 때.", register: "구어",
    },
    {
      id: "same-here", word: "Same here.", ko: "나도 그래", ipa: "/ˌseɪm ˈhɪə/", pos: "phrase", level: "B1",
      examples: [
        { en: "A: I'm starving. B: Same here.", ko: "A: 배고파 죽겠어. B: 나도." },
        { en: "A: I've never been to Europe. B: Same here.", ko: "A: 유럽에 가 본 적 없어. B: 나도." },
      ],
      synonyms: ["Me too", "So am I", "Me neither"], antonyms: [], collocations: ["Same here."],
      mistake: "긍정·부정 모두에 쓸 수 있음.",
      usage: "상대와 같은 상황임을 짧게 말할 때.", register: "구어",
    },
    {
      id: "no-wonder", word: "No wonder …", ko: "그러니까 ~하지, ~한 게 당연해", ipa: "/ˌnəʊ ˈwʌndə/", pos: "phrase", level: "B2",
      examples: [
        { en: "You didn't sleep? No wonder you look tired.", ko: "잠을 못 잤어? 그러니까 피곤해 보이지." },
        { en: "No wonder the shop is empty – it's closed!", ko: "가게가 텅 빈 게 당연하지, 문 닫았잖아!" },
      ],
      synonyms: ["That explains it", "Small wonder"], antonyms: [], collocations: ["No wonder (that) …", "It's no wonder …"],
      mistake: "wonderful과 혼동 주의.",
      usage: "이유를 알고 나서 결과가 당연하다고 느낄 때.",
    },
    {
      id: "you-bet", word: "You bet!", ko: "물론이지!", ipa: "/ˌjuː ˈbet/", pos: "phrase", level: "B2",
      examples: [
        { en: "A: Are you coming to the party? B: You bet!", ko: "A: 파티 올 거야? B: 당연하지!" },
        { en: "A: Thanks for your help. B: You bet.", ko: "A: 도와줘서 고마워. B: 천만에. (미국)" },
      ],
      synonyms: ["Definitely", "Of course", "Absolutely"], antonyms: ["No way"], collocations: ["You bet!", "you bet your life"],
      mistake: "미국 구어에 더 흔함.",
      usage: "열정적인 긍정 또는 (미국) 감사에 대한 응답.", register: "구어",
    },
  ],
};
