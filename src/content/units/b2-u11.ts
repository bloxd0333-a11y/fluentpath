import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "b2-u11";

const CELESTE =
  "The ship that was found empty\nOn 4 December 1872, the crew of a British ship, the Dei Gratia, spotted another vessel moving strangely in the Atlantic Ocean between the Azores and Portugal. It was the Mary Celeste, an American ship that had left New York a month earlier with a cargo of 1,701 barrels of industrial alcohol. When the British sailors went on board, they found nobody there. The captain, Benjamin Briggs, his wife, their two-year-old daughter and seven crew members had all disappeared.\nThe ship was in reasonable condition. There was enough food and water for six months, and the crew's belongings were still in their cabins. The only lifeboat, however, was missing. The last entry in the ship's log had been written on 25 November, about ten days before the ship was found.\nWhat could have happened? Because nothing valuable had been taken, pirates are unlikely to have attacked the ship. One popular theory is based on a detail discovered later: when the cargo was unloaded in Genoa, nine of the barrels were found to be empty. Some historians think fumes from the leaking alcohol might have made the captain fear an explosion, so he may have ordered everyone into the lifeboat as a precaution. If so, the lifeboat must have become separated from the ship, and the people on it were never seen again. Others suggest that a problem with the pumps or bad weather may have convinced Briggs that the ship was sinking. Nobody knows for certain, and the mystery has never been solved.";

export const b2u11: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
      title: "Speculation", titleKo: "추측 어휘",
      objective: "확실하지 않은 일을 추측할 때 쓰는 단어(speculate, presumably, assumption, jump to conclusions, likelihood, plausible)를 익힙니다.",
      vocabIds: ["speculate", "presumably", "assumption", "jump-to-conclusions", "likelihood", "plausible"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:speculate"], prompt: "Journalists ___ about the reasons for the minister's sudden resignation.",
          options: [
            { text: "speculated", why: "정답. speculate about = ~에 대해 추측하다." },
            { text: "assumed about", why: "assume은 about 없이 목적어·that절을 씁니다." },
            { text: "presumed", why: "presume은 about과 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("speculate about/on = ~에 대해 (근거 없이) 추측하다.", "Journalists speculated about the reasons.", "명사 speculation.", "There's a lot of speculation about it.", "그것에 대해 추측이 무성하다."),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:presumably"], sentence: "The lights are off, so ___ they've gone to bed.",
          answers: ["presumably", "probably"], traps: { presume: "문장 부사 presumably가 필요합니다.", presumed: "부사 presumably가 필요합니다." },
          feedback: fb("presumably = 아마 (그렇게 추정된다).", "Presumably they've gone to bed.", "문장 앞·중간에 둡니다.", "You're presumably tired.", "너 아마 피곤하겠구나."),
        },
        {
          id: `${U}-l1-e3`, type: "correct", tags: ["vocab:assumption"], sentence: "Don't do assumptions about people you've never met.",
          answers: ["Don't make assumptions about people you've never met", "Do not make assumptions about people you have never met", "Don't make assumptions about people you have never met"],
          feedback: fb("make an assumption (do ✗).", "Don't make assumptions about people you've never met.", "on the assumption that = ~라고 가정하고.", "That's a big assumption.", "그건 지나친 가정이야."),
        },
        {
          id: `${U}-l1-e4`, type: "mcq", tags: ["vocab:jump-to-conclusions"], prompt: "Your friend sees one bad review and decides the restaurant is terrible. He is ___.",
          options: [
            { text: "jumping to conclusions", why: "정답. 성급하게 결론 내리기." },
            { text: "jumping a conclusion", why: "jump to conclusions가 고정 표현입니다." },
            { text: "making conclusion", why: "reach / come to a conclusion이 맞고, 뜻도 다릅니다." },
          ],
          answer: 0,
          feedback: fb("jump to conclusions = 성급하게 결론을 내리다.", "He is jumping to conclusions.", "conclusions는 복수.", "Let's not jump to conclusions.", "섣불리 단정하지 말자."),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:likelihood"], sentence: "In all ___, the meeting will be cancelled.",
          answers: ["likelihood", "probability"], traps: { likely: "in all 뒤에는 명사 likelihood.", likeliness: "in all likelihood가 고정 표현입니다." },
          feedback: fb("in all likelihood = 십중팔구.", "In all likelihood, the meeting will be cancelled.", "the likelihood of + 명사.", "The likelihood of rain is low.", "비 올 가능성은 낮다."),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:plausible"], ko: "그의 설명은 그럴듯하게 들렸지만 사실이 아니었다.",
          words: ["His", "explanation", "sounded", "plausible,", "but", "it", "wasn't", "true"], answers: ["His explanation sounded plausible, but it wasn't true"],
          feedback: fb("plausible = 그럴듯한.", "His explanation sounded plausible, but it wasn't true.", "sound + 형용사.", "a plausible excuse", "그럴듯한 핑계"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:speculate", "vocab:jump-to-conclusions"], source: "사실을 알기 전에는 추측하지 않는 게 좋겠어.",
          answers: ["We shouldn't speculate before we know the facts", "We shouldn't speculate until we know the facts", "We'd better not speculate before we know the facts", "It's better not to speculate before we know the facts", "I don't think we should speculate before we know the facts", "We shouldn't speculate before we know the facts", "Let's not speculate until we know the facts", "We shouldn't jump to conclusions before we know the facts", "Let's not jump to conclusions until we know the facts", "We shouldn't speculate before knowing the facts"],
          feedback: fb("speculate는 목적어 없이도 씁니다.", "We shouldn't speculate before we know the facts.", "until / before + 현재시제.", "It's too early to speculate.", "추측하기엔 너무 이르다."),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Past deduction: must have, can't have", titleKo: "과거 추측: must have, can't have",
      objective: "must have / can't have / might have + 과거분사로 과거의 일을 확신의 정도에 따라 추측하고, 진행형(must have been -ing)과 수동형(must have been + p.p.)도 씁니다.",
      grammarTopicId: "past-deduction",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:past-deduction"], prompt: "The ground is wet. It ___ in the night.",
          options: [
            { text: "must have rained", why: "정답. 증거에 근거한 강한 확신." },
            { text: "must rain", why: "must + 원형은 현재 추측/의무입니다." },
            { text: "can't have rained", why: "땅이 젖어 있으므로 반대입니다." },
          ],
          answer: 0,
          feedback: fb("must have + p.p. = ~했음이 틀림없다.", "It must have rained in the night.", "현재 증거 → 과거 추측.", "She must have left early.", "그녀는 일찍 떠났음이 틀림없다."),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:past-deduction"], sentence: "He ___ (can't / see) me. I was hiding behind the door.",
          answers: ["can't have seen", "couldn't have seen", "cannot have seen"], traps: { "mustn't have seen": "부정 확신은 can't have입니다.", "can't see": "과거 추측은 can't have + p.p." },
          feedback: fb("can't have + p.p. = ~했을 리가 없다.", "He can't have seen me.", "mustn't have ✗.", "You can't have finished already!", "벌써 끝냈을 리가 없어!"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:past-deduction"], sentence: "She mustn't have heard the phone, because she didn't answer.",
          answers: ["She can't have heard the phone, because she didn't answer", "She couldn't have heard the phone, because she didn't answer", "She can't have heard the phone because she didn't answer", "She must not have heard the phone, because she didn't answer"],
          feedback: fb("부정 추측은 can't / couldn't have.", "She can't have heard the phone.", "미국 영어에서는 must not have도 씀.", "They can't have known.", "그들은 알았을 리가 없다."),
        },
        {
          id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:past-deduction"], prompt: "You're not sure. Which sentence shows about 50% certainty?",
          options: [
            { text: "She might have missed the bus.", why: "정답. might have = ~했을지도 모른다." },
            { text: "She must have missed the bus.", why: "must have는 강한 확신입니다." },
            { text: "She can't have missed the bus.", why: "can't have는 강한 부정 확신입니다." },
          ],
          answer: 0,
          feedback: fb("might / may / could have = 반반의 추측.", "She might have missed the bus.", "확신 순서: must > might > can't.", "He may have forgotten.", "그가 잊었을지도 몰라."),
        },
        {
          id: `${U}-l2-e5`, type: "transform", tags: ["grammar:past-deduction"], instruction: "Rewrite with 'must have been' + -ing.", source: "I'm sure he was sleeping when you called.",
          answers: ["He must have been sleeping when you called", "He must've been sleeping when you called"],
          feedback: fb("진행 중이던 일 → must have been -ing.", "He must have been sleeping when you called.", "그때 하고 있던 동작.", "They must have been joking.", "그들은 농담하고 있었던 게 틀림없어."),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:past-deduction"], ko: "그 창문은 누군가에 의해 깨졌음이 틀림없다.",
          words: ["The", "window", "must", "have", "been", "broken", "by", "someone"], answers: ["The window must have been broken by someone"],
          feedback: fb("수동 추측 = must have been + p.p.", "The window must have been broken by someone.", "행위자 by.", "It must have been stolen.", "그것은 도난당했음이 틀림없다."),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:past-deduction"], source: "그들은 길을 잃었을지도 몰라.",
          answers: ["They might have got lost", "They might have gotten lost", "They may have got lost", "They may have gotten lost", "They could have got lost", "They could have gotten lost", "They might have lost their way", "They may have lost their way", "Maybe they got lost", "They might be lost"],
          feedback: fb("~했을지도 모른다 = might have + p.p.", "They might have got lost.", "got (영) / gotten (미).", "I may have left it at home.", "그걸 집에 두고 왔을지도 몰라."),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: weak have /əv/", titleKo: "발음: have 약형",
      objective: "must have, might have, can't have, should have에서 have가 /əv/로 약하게 줄어드는 소리를 듣고 따라 하며, 강세가 조동사와 과거분사에 오는 리듬을 익힙니다.",
      pronunciationId: "modal-have-weak",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:modal-have-weak"], prompt: "How is 'must have' usually pronounced in fast speech?",
          options: [
            { text: "/ˈmʌstəv/ (must've)", why: "정답. have가 /əv/로 약해집니다." },
            { text: "/mʌst hæv/ with a strong 'have'", why: "강조할 때만 이렇게 말합니다." },
            { text: "/mʌst ɒf/ (must of)", why: "발음은 비슷해도 철자 must of는 틀립니다." },
          ],
          answer: 0,
          feedback: fb("have → /əv/.", "must've /ˈmʌstəv/", "쓸 때는 must have / must've.", "might've /ˈmaɪtəv/", "~했을지도"),
        },
        {
          id: `${U}-l3-e2`, type: "mcq", tags: ["pron:modal-have-weak"], prompt: "Which word is NOT stressed in 'She can't have known'?",
          options: [
            { text: "have", why: "정답. have는 약형입니다." },
            { text: "can't", why: "부정 조동사는 강세를 받습니다." },
            { text: "known", why: "과거분사는 내용어로 강세를 받습니다." },
          ],
          answer: 0,
          feedback: fb("강세: CAN'T + KNOWN, have는 약하게.", "she CAN'T əv KNOWN", "부정 조동사는 강하게.", "You SHOULDN'T əv GONE.", "가지 말았어야 했어."),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["listening", "pron:modal-have-weak"],
          audio: "You should have told me.", options: ["You should have told me.", "You should tell me.", "You showed her to me."], answers: ["You should have told me."],
          feedback: fb("should've → /ˈʃʊdəv/.", "You SHOULD've TOLD me.", "약형 have를 놓치지 마세요.", "I should've known.", "알았어야 했는데."),
        },
        {
          id: `${U}-l3-e4`, type: "speak", mode: "repeat", tags: ["pron:modal-have-weak", "speaking"],
          target: "It must have been very difficult.",
          feedback: fb("must have been → /ˈmʌstəvbɪn/.", "it MUST've been VEry DIFficult", "been도 약하게 /bɪn/.", "It must've been hard.", "힘들었겠다."),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:modal-have-weak", "speaking"],
          target: "They might have missed the train.",
          feedback: fb("might have → /ˈmaɪtəv/.", "they MIGHT've MISSED the TRAIN", "t는 약하게 굴려도 됩니다.", "He might've forgotten.", "그가 잊었을지도 몰라."),
        },
        {
          id: `${U}-l3-e6`, type: "fill", tags: ["pron:modal-have-weak", "grammar:past-deduction"], sentence: "You hear /ˈkʊdntəv/. Write the two words: could ___ have (= couldn't have).",
          answers: ["n't", "not"], traps: { of: "of가 아니라 have의 약형입니다." },
          feedback: fb("couldn't have → /ˈkʊdntəv/.", "couldn't have = couldn't've", "약형은 have이지 of가 아닙니다.", "It couldn't have been him.", "그 사람이었을 리 없어."),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Explain what happened", titleKo: "말하기: 무슨 일이 있었을까",
      objective: "상황의 단서를 보고 must have / might have / can't have로 무슨 일이 있었는지 추측하고, 근거(because, judging by …)를 함께 말합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:past-deduction"],
          target: "Judging by the mess, they must have had a party.",
          feedback: fb("근거 + 추측.", "JUDGing by the MESS ↗ | they MUST've had a PARty ↘", "judging by = ~로 판단하건대.", "Judging by his face, …", "그의 얼굴로 보아 …"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:past-deduction"],
          target: "Friend: Our neighbour's car has a big dent and there's glass on the road. What do you think happened?", promptKo: "무슨 일이 있었는지 must have / might have + 과거분사로 추측하세요.",
          requirements: [
            { pattern: "\\b(must|might|may|could)( not)? have\\b|\\b(must|might|could)'ve\\b", label: "must / might have + p.p." },
          ],
          feedback: fb("증거 → 추측.", "Someone must have crashed into it. Or maybe he might have hit something while he was parking.", "확신 정도를 바꿔 가며.", "He must have hit a wall.", "그가 벽을 박았나 봐."),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:past-deduction"],
          target: "Friend: Do you think it was our neighbour's fault? He's a very careful driver.", promptKo: "can't have / couldn't have로 가능성을 부정하고 이유(because …)를 말하세요.",
          requirements: [
            { pattern: "\\b(can't|cannot|couldn't|could not) have\\b|\\b(can't|couldn't)'ve\\b", label: "can't / couldn't have" },
            { pattern: "\\b(because|since|as|so)\\b", label: "이유" },
          ],
          feedback: fb("부정 추측 + 이유.", "It can't have been his fault, because the car was parked when it happened.", "can't have = ~했을 리 없다.", "It can't have been him.", "그 사람이었을 리가 없어."),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:plausible"],
          target: "Friend: So what's the most plausible explanation, in your opinion?", promptKo: "가장 그럴듯한 설명을 말하세요. probably / most likely / I think 와 have + 과거분사를 쓰세요.",
          requirements: [
            { pattern: "\\b(probably|most likely|likely|i think|i guess|i suspect|presumably|plausible)\\b", label: "추측 표현" },
            { pattern: "\\bhave (been|[a-z]+ed|hit|done|seen|left|gone|come|taken|driven|run|made)\\b|'ve\\b", label: "have + 과거분사" },
          ],
          feedback: fb("가장 가능성 높은 설명.", "I think the most likely explanation is that a delivery truck might have hit it while it was reversing.", "most likely = 가장 그럴듯하게.", "That's the most plausible explanation.", "그게 가장 그럴듯한 설명이야."),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:past-criticism"],
          target: "Friend: What should he do now, and what could he have done to avoid this?", promptKo: "지금 할 일(should)과 과거에 했으면 좋았을 일(should have / could have)을 말하세요.",
          requirements: [
            { pattern: "\\b(should|ought to|needs to|has to|had better)\\b", label: "지금 할 일" },
            { pattern: "\\b(should|could|ought to) have\\b|\\b(should|could)'ve\\b", label: "should / could have" },
          ],
          feedback: fb("현재 조언 + 과거 가정.", "He should call his insurance company. He could have parked in the garage, but it's not really his fault.", "should have = 했어야 했는데.", "He should have checked.", "그는 확인했어야 했다."),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
      title: "Investigations", titleKo: "조사 어휘",
      objective: "사건 조사에 쓰는 단어(alibi, motive, investigate, forensic, culprit, cover-up)를 익힙니다.",
      vocabIds: ["alibi", "motive", "investigate", "forensic", "culprit", "cover-up"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:alibi"], prompt: "He has a strong ___: he was on a plane to Jeju when the crime happened.",
          options: [
            { text: "alibi", why: "정답. 범행 시각에 다른 곳에 있었다는 증명." },
            { text: "motive", why: "motive는 범행 동기입니다." },
            { text: "culprit", why: "culprit은 범인입니다." },
          ],
          answer: 0,
          feedback: fb("alibi = 알리바이.", "He has a strong alibi.", "have / provide an alibi.", "Her alibi was checked.", "그녀의 알리바이가 확인되었다."),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:motive"], sentence: "Police still don't know the ___ for the attack.",
          answers: ["motive", "reason"], traps: { motivation: "범행 동기는 motive.", motif: "motif는 예술의 주제·무늬입니다." },
          feedback: fb("motive for = ~의 동기.", "Police don't know the motive for the attack.", "motivation은 의욕.", "What was his motive?", "그의 동기는 무엇이었나?"),
        },
        {
          id: `${U}-l5-e3`, type: "correct", tags: ["vocab:investigate"], sentence: "The police are investigating about the fire.",
          answers: ["The police are investigating the fire", "Police are investigating the fire", "The police are investigating the cause of the fire"],
          feedback: fb("investigate + 목적어 (about ✗).", "The police are investigating the fire.", "명사 investigation into.", "an investigation into the fire", "화재에 대한 조사"),
        },
        {
          id: `${U}-l5-e4`, type: "fill", tags: ["vocab:forensic"], sentence: "___ experts found the suspect's DNA on the glass.",
          answers: ["Forensic", "forensic"], traps: { Forensics: "명사 앞 형용사 forensic.", Forensical: "철자 forensic." },
          feedback: fb("forensic = 법의학의, 과학 수사의.", "Forensic experts found DNA on the glass.", "forensic evidence.", "forensic science", "법과학"),
        },
        {
          id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:cover-up"], prompt: "The company hid the safety problem from the public for years. This was a ___.",
          options: [
            { text: "cover-up", why: "정답. 은폐." },
            { text: "set-up", why: "set-up은 함정·설정입니다." },
            { text: "break-up", why: "break-up은 결별입니다." },
          ],
          answer: 0,
          feedback: fb("cover-up (명사) / cover up (동사).", "This was a cover-up.", "하이픈 유무에 주의.", "They tried to cover it up.", "그들은 그것을 은폐하려 했다."),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:culprit"], ko: "경찰은 마침내 진범을 찾아냈다.",
          words: ["The", "police", "finally", "found", "the", "real", "culprit"], answers: ["The police finally found the real culprit"],
          feedback: fb("culprit = 범인, (문제의) 원인.", "The police finally found the real culprit.", "비유적으로도 씀.", "Sugar is the main culprit.", "설탕이 주범이다."),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:investigate", "vocab:motive"], source: "형사들은 그 남자의 동기를 조사하고 있다.",
          answers: ["Detectives are investigating the man's motive", "The detectives are investigating the man's motive", "Detectives are looking into the man's motive", "The detectives are looking into the man's motive", "Detectives are investigating the motive of the man", "Detectives are investigating his motive"],
          feedback: fb("investigate = look into.", "Detectives are investigating the man's motive.", "현재진행.", "We're looking into it.", "그 건은 조사 중입니다."),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "needn't have vs didn't need to", titleKo: "needn't have와 didn't need to",
      objective: "needn't have + 과거분사(했지만 필요 없었다)와 didn't need to(필요 없어서 아마 하지 않았다)의 차이를 구별해 씁니다.",
      grammarTopicId: "neednt-have",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:neednt-have"], prompt: "I took an umbrella, but it didn't rain. → I ___ an umbrella.",
          options: [
            { text: "needn't have taken", why: "정답. 했지만 필요 없었다." },
            { text: "didn't need to take", why: "이 표현은 보통 '가져가지 않았다'는 뜻으로 들립니다." },
            { text: "mustn't have taken", why: "must not have taken은 '안 가져간 것이 틀림없다'는 추측에 가깝습니다. 필요 없는 일을 했다는 뜻은 needn't have taken입니다." },
          ],
          answer: 0,
          feedback: fb("needn't have + p.p. = 괜히 했다.", "I needn't have taken an umbrella.", "실제로 했음.", "You needn't have bought me a gift.", "선물 안 사 와도 됐는데."),
        },
        {
          id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:neednt-have"], prompt: "'I didn't need to cook, so I watched a film.' Did the speaker cook?",
          options: [
            { text: "No.", why: "정답. 필요 없어서 하지 않았습니다." },
            { text: "Yes, but it was unnecessary.", why: "그건 needn't have cooked입니다." },
            { text: "We can't know anything.", why: "so I watched a film에서 하지 않았음을 알 수 있습니다." },
          ],
          answer: 0,
          feedback: fb("didn't need to = 필요가 없었다 (보통 안 함).", "I didn't need to cook, so I watched a film.", "문맥으로 판단.", "We didn't need to wait.", "기다릴 필요가 없었다."),
        },
        {
          id: `${U}-l6-e3`, type: "fill", tags: ["grammar:neednt-have"], sentence: "You ___ (needn't / wash) the dishes. We have a dishwasher!",
          answers: ["needn't have washed", "need not have washed"], traps: { "needn't wash": "이미 한 일이므로 needn't have + p.p.", "didn't need to wash": "이미 설거지를 했으므로 needn't have washed." },
          feedback: fb("이미 한 일 → needn't have.", "You needn't have washed the dishes.", "고마움 + 괜히 했다는 뉘앙스.", "You needn't have come.", "안 와도 됐는데."),
        },
        {
          id: `${U}-l6-e4`, type: "correct", tags: ["grammar:neednt-have"], sentence: "We needn't to have hurried, because the film started late.",
          answers: ["We needn't have hurried, because the film started late", "We need not have hurried, because the film started late", "We needn't have hurried because the film started late"],
          feedback: fb("needn't have + p.p. (to ✗).", "We needn't have hurried.", "needn't는 조동사.", "You needn't worry.", "걱정할 필요 없어."),
        },
        {
          id: `${U}-l6-e5`, type: "transform", tags: ["grammar:neednt-have"], instruction: "Rewrite with 'needn't have'.", source: "I bought milk, but it wasn't necessary because we had some.",
          answers: ["I needn't have bought milk", "I needn't have bought any milk", "I needn't have bought milk because we had some", "I need not have bought milk"],
          feedback: fb("했지만 불필요 → needn't have.", "I needn't have bought milk.", "이유는 because로 덧붙임.", "I needn't have worried.", "걱정할 필요가 없었는데."),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:neednt-have"], ko: "택시가 바로 와서 우리는 기다릴 필요가 없었다.",
          words: ["We", "didn't", "need", "to", "wait", "because", "a", "taxi", "came", "immediately"], answers: ["We didn't need to wait because a taxi came immediately"],
          feedback: fb("didn't need to + 원형.", "We didn't need to wait.", "필요 없음 → 하지 않음.", "I didn't have to pay.", "돈을 낼 필요가 없었다."),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:neednt-have"], source: "그렇게 일찍 일어날 필요가 없었는데. (실제로 일찍 일어남)",
          answers: ["I needn't have got up so early", "I needn't have gotten up so early", "I needn't have woken up so early", "I need not have got up so early", "I needn't have got up that early", "I needn't have gotten up that early"],
          feedback: fb("실제로 했음 → needn't have.", "I needn't have got up so early.", "get up – got – got/gotten.", "I needn't have rushed.", "서두를 필요가 없었는데."),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: an unsolved case", titleKo: "읽기: 미제 사건",
      objective: "1872년 대서양에서 선원 없이 발견된 메리 셀레스트호에 관한 글을 읽고, 사실과 추측(must have, may have, might have)을 구별합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: CELESTE, question: "What did the crew of the Dei Gratia find on the Mary Celeste?",
          options: [
            { text: "Nobody", why: "정답. 아무도 없었습니다." },
            { text: "The captain's body", why: "선장도 함께 사라졌습니다(had all disappeared). they found nobody there가 답입니다." },
            { text: "Pirates", why: "해적은 가능성이 낮은 설명으로만 나옵니다. 배에는 아무도 없었습니다." },
          ],
          answer: 0,
          feedback: fb("첫 문단의 사실.", "When the British sailors went on board, they found nobody there.", "go on board = 배에 오르다.", "We went on board.", "우리는 배에 올랐다."),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: CELESTE, question: "Which detail makes the pirate theory unlikely?",
          options: [
            { text: "Nothing valuable had been taken.", why: "정답." },
            { text: "The lifeboat was missing.", why: "이것은 다른 이론의 근거입니다." },
            { text: "The ship came from New York.", why: "해적 이론과 관계없습니다." },
          ],
          answer: 0,
          feedback: fb("Because ~, … unlikely.", "Because nothing valuable had been taken, pirates are unlikely to have attacked the ship.", "be unlikely to have + p.p.", "He is unlikely to have known.", "그가 알았을 가능성은 낮다."),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:past-deduction"], passage: CELESTE, question: "'He may have ordered everyone into the lifeboat.' How certain is the writer?",
          options: [
            { text: "Not certain: it is a possibility.", why: "정답. may have = 가능성." },
            { text: "Completely certain.", why: "확실하면 must have 또는 단정문을 씁니다." },
            { text: "Certain that it did not happen.", why: "그것은 can't have입니다." },
          ],
          answer: 0,
          feedback: fb("may have = ~했을지도.", "he may have ordered everyone into the lifeboat", "추측과 사실 구분.", "It may have been the weather.", "날씨 때문이었을지도 몰라."),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: CELESTE, question: "What was discovered when the cargo was unloaded in Genoa?",
          options: [
            { text: "Nine barrels were empty.", why: "정답." },
            { text: "All the barrels were full of water.", why: "물이 아니라 알코올 통이었고, 그중 아홉 개가 비어 있었습니다." },
            { text: "The crew were hiding inside.", why: "선원들은 끝내 발견되지 않았습니다. unloaded in Genoa 뒤의 nine … empty가 답입니다." },
          ],
          answer: 0,
          feedback: fb("세부 사실.", "nine of the barrels were found to be empty", "be found to be = ~인 것으로 밝혀지다.", "It was found to be false.", "그것은 거짓으로 밝혀졌다."),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: CELESTE, question: "Which statement is a FACT in the text, not a theory?",
          options: [
            { text: "The last log entry was written on 25 November.", why: "정답. 기록된 사실입니다." },
            { text: "The captain feared an explosion.", why: "might have로 쓴 추측입니다." },
            { text: "Bad weather convinced Briggs to leave.", why: "may have로 쓴 추측입니다." },
          ],
          answer: 0,
          feedback: fb("단정문 = 사실, 조동사 + have = 추측.", "The last entry in the ship's log had been written on 25 November.", "had been written = 과거완료 수동.", "The letter had been opened.", "편지는 이미 개봉되어 있었다."),
        },
        {
          id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:past-deduction"], source: "The lifeboat must have become separated from the ship.",
          answers: ["구명보트가 배에서 떨어져 나갔음이 틀림없다", "구명보트는 배와 분리되었음이 틀림없다", "구명정이 배에서 떨어져 나갔음이 틀림없다", "구명보트가 배와 떨어졌음이 틀림없다", "구명보트가 배에서 분리되었던 게 틀림없다", "구명보트가 배에서 떨어진 게 틀림없다"],
          feedback: fb("must have become = ~하게 되었음이 틀림없다.", "The lifeboat must have become separated from the ship.", "become separated = 떨어지게 되다.", "We became separated in the crowd.", "우리는 인파 속에서 헤어졌다."),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: detective interviews", titleKo: "듣기: 형사 신문",
      objective: "연습용 가상 장면에서 형사가 용의자와 목격자에게 질문하는 대화를 듣고, 알리바이와 추측 표현을 이해합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "vocab:alibi"],
          audio: "Where were you between eight and ten last night?",
          answers: ["Where were you between eight and ten last night?", "Where were you between eight and ten last night", "Where were you between 8 and 10 last night"],
          feedback: fb("알리바이 질문.", "Where were you between eight and ten last night?", "between A and B.", "I was at home all evening.", "저녁 내내 집에 있었어요."),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:past-deduction"],
          audio: "Your neighbour says your car wasn't there at nine, so you can't have been at home.",
          options: ["The detective doubts the suspect's alibi.", "The detective believes the suspect.", "The neighbour saw the suspect at home."], answers: ["The detective doubts the suspect's alibi."],
          feedback: fb("can't have been = ~였을 리가 없다.", "so you can't have been at home", "증거 + 부정 추측.", "You can't have been there.", "넌 거기 있었을 리가 없어."),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:past-deduction"],
          audio: "I heard a loud bang at about half past nine. It might have been a car door, but I'm not sure.",
          options: ["The witness isn't sure what the noise was.", "The witness saw a car door close.", "The witness heard nothing."], answers: ["The witness isn't sure what the noise was."],
          feedback: fb("might have been + I'm not sure.", "It might have been a car door, but I'm not sure.", "half past nine = 9시 30분.", "It might have been a cat.", "고양이였을지도 몰라."),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "pron:modal-have-weak"],
          audio: "Someone must have opened the window from the inside.",
          answers: ["Someone must have opened the window from the inside.", "Someone must have opened the window from the inside", "Someone must've opened the window from the inside", "Someone must have opened the window from inside"],
          feedback: fb("must've 약형 듣기.", "Someone must have opened the window from the inside.", "/ˈmʌstəv/.", "Someone must've seen it.", "누군가 그걸 봤을 거야."),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:past-criticism"],
          audio: "Detective Han, you should have checked the camera footage before you let him go.",
          options: ["Detective Han made a mistake by not checking the footage.", "Detective Han checked the footage carefully.", "The camera was broken."], answers: ["Detective Han made a mistake by not checking the footage."],
          feedback: fb("should have + p.p. = 비판.", "you should have checked the camera footage", "했어야 했는데 하지 않음.", "You should have asked me.", "나한테 물어봤어야지."),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:past-deduction"],
          target: "Detective: The window was open, but nothing was stolen. What do you think happened?", promptKo: "형사의 질문에 must have / might have / can't have 중 두 가지 이상을 써서 추측하세요.",
          requirements: [
            { pattern: "\\b(must|might|may|could|can't|cannot|couldn't)( not)? have\\b|'ve\\b", label: "조동사 + have" },
            { pattern: "\\b(because|so|since|as|but)\\b", label: "근거 연결" },
          ],
          feedback: fb("추측 두 개 + 근거.", "The burglar might have been scared away by a noise, because nothing was taken. He can't have been looking for money.", "확신 정도를 다르게.", "Someone must have disturbed him.", "누군가 그를 방해했을 거야."),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a speculative report", titleKo: "쓰기: 추론 보고서",
      objective: "단서를 바탕으로 무슨 일이 있었는지 추론하는 짧은 보고서를 씁니다. 사실과 추측을 구별하고, must have / might have / can't have를 근거와 함께 사용합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:past-deduction"], prompt: "Which sentence best separates fact from speculation?",
          options: [
            { text: "The door was unlocked, so the thief may have had a key.", why: "정답. 사실 + so + 추측." },
            { text: "The thief had a key.", why: "증거 없이 단정합니다." },
            { text: "The thief may have had a key, so the door was unlocked.", why: "사실과 추측의 순서가 뒤바뀌었습니다." },
          ],
          answer: 0,
          feedback: fb("증거(사실) → 추측.", "The door was unlocked, so the thief may have had a key.", "보고서의 기본 구조.", "The lights were on, so someone must have been home.", "불이 켜져 있었으니 누군가 집에 있었을 것이다."),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:past-deduction"], instruction: "Make it more cautious with 'It is possible that …'.", source: "The fire must have started in the kitchen.",
          answers: ["It is possible that the fire started in the kitchen", "It's possible that the fire started in the kitchen", "It is possible the fire started in the kitchen"],
          feedback: fb("보고서에서 확신을 낮추는 표현.", "It is possible that the fire started in the kitchen.", "It is likely / unlikely that …", "It is likely that he knew.", "그가 알았을 가능성이 높다."),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:past-deduction"],
          prompt: "A museum's most valuable painting disappeared overnight. Clues: no broken windows, the alarm was switched off, a cleaner's uniform was left in the toilet. Write a short report (80–120 words) explaining what probably happened.",
          promptKo: "박물관의 그림이 밤사이 사라졌습니다. 단서: 깨진 창문 없음, 경보기가 꺼져 있었음, 화장실에 청소부 유니폼이 남아 있었음. 무슨 일이 있었는지 80~120단어 보고서로 쓰세요. must have, might have / may have, can't have를 각각 한 번 이상, 근거 연결어(because / so / since)를 한 번 이상 쓰세요. (가상의 사건입니다.)",
          minWords: 80,
          requirements: [
            { pattern: "\\bmust have\\b|\\bmust've\\b", label: "must have" },
            { pattern: "\\b(might|may|could) have\\b|\\b(might|could)'ve\\b", label: "might / may have" },
            { pattern: "\\b(can't|cannot|couldn't|could not) have\\b", label: "can't have" },
            { pattern: "\\b(because|so|since|as)\\b", label: "근거 연결어" },
          ],
          sample: "The painting disappeared from the main gallery some time during the night. Since there were no broken windows, the thief can't have broken in from outside. The alarm had been switched off, so the person must have known the security code. This suggests that the thief was someone who worked at the museum, or someone who had help from inside. A cleaner's uniform was found in the toilet, so the thief may have dressed as a cleaner to avoid attracting attention. They might have changed their clothes before leaving through the staff entrance. We recommend checking the staff entrance camera and the list of people who knew the alarm code.",
          feedback: fb("단서 → 추측 → 권고.", "Since there were no broken windows, the thief can't have broken in from outside.", "사실은 과거시제, 추측은 조동사 + have.", "The thief must have known the code.", "도둑은 코드를 알았음이 틀림없다."),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Criticism: should have, ought to have", titleKo: "과거에 대한 비판: should have, ought to have",
      objective: "should have / ought to have / shouldn't have + 과거분사로 과거의 행동을 비판하거나 후회하고, could have로 '할 수 있었는데 안 했다'는 불만을 표현합니다.",
      grammarTopicId: "past-criticism",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:past-criticism"], prompt: "You failed the test because you didn't study. → I ___ harder.",
          options: [
            { text: "should have studied", why: "정답. 했어야 했는데 하지 않음." },
            { text: "should study", why: "과거의 후회는 should have + p.p." },
            { text: "must have studied", why: "must have는 추측입니다." },
          ],
          answer: 0,
          feedback: fb("should have + p.p. = 했어야 했다 (후회).", "I should have studied harder.", "과거 사실의 반대.", "I should have listened to you.", "네 말을 들었어야 했는데."),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:past-criticism"], sentence: "You ___ (shouldn't / tell) her the secret. Now everyone knows.",
          answers: ["shouldn't have told", "should not have told"], traps: { "shouldn't tell": "이미 말해 버렸으므로 shouldn't have told.", "mustn't have told": "비판은 shouldn't have입니다." },
          feedback: fb("shouldn't have + p.p. = 하지 말았어야 했다.", "You shouldn't have told her.", "실제로 했음.", "I shouldn't have eaten so much.", "그렇게 많이 먹지 말았어야 했어."),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:past-criticism"], sentence: "He ought have called the police immediately.",
          answers: ["He ought to have called the police immediately", "He should have called the police immediately"],
          feedback: fb("ought to have + p.p. (to 필수).", "He ought to have called the police immediately.", "should have보다 조금 격식.", "We ought to have checked.", "우리가 확인했어야 했다."),
        },
        {
          id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:past-criticism"], prompt: "'You could have told me you were going to be late!' The speaker is ___.",
          options: [
            { text: "annoyed", why: "정답. could have = 할 수 있었는데 안 했다는 불만." },
            { text: "grateful", why: "감사의 말이 아닙니다." },
            { text: "guessing", why: "여기서는 추측이 아니라 불만입니다." },
          ],
          answer: 0,
          feedback: fb("could have + p.p. = 비난·불만 (억양으로 강조).", "You could have told me!", "추측의 could have와 구별.", "You could have helped!", "좀 도와줄 수도 있었잖아!"),
        },
        {
          id: `${U}-l10-e5`, type: "transform", tags: ["grammar:past-criticism"], instruction: "Rewrite as criticism with 'should have'.", source: "It was a mistake that the company didn't test the product.",
          answers: ["The company should have tested the product", "The company ought to have tested the product"],
          feedback: fb("didn't do → should have done.", "The company should have tested the product.", "부정 과거 → 긍정 should have.", "They should have warned us.", "그들이 우리에게 경고했어야 했다."),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:past-criticism"], ko: "우리는 그 계약서에 서명하지 말았어야 했다.",
          words: ["We", "shouldn't", "have", "signed", "the", "contract"], answers: ["We shouldn't have signed the contract"],
          feedback: fb("shouldn't have + p.p.", "We shouldn't have signed the contract.", "후회.", "I shouldn't have said that.", "그 말은 하지 말았어야 했는데."),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:past-criticism"], source: "너는 나한테 먼저 물어봤어야 했어.",
          answers: ["You should have asked me first", "You ought to have asked me first", "You should've asked me first", "You should have asked me before"],
          feedback: fb("~했어야 했다 = should have + p.p.", "You should have asked me first.", "ought to have도 가능.", "You should have called.", "전화했어야지."),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 11 exam", titleKo: "11단원 시험",
      objective: "B2 11단원의 추측·조사 어휘, 과거 추측(must have, can't have, might have), needn't have, 과거 비판(should have), have 약형, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:past-deduction"], prompt: "His phone was switched off all day. He ___ his charger.",
          options: [
            { text: "must have forgotten", why: "정답. 증거에 근거한 강한 추측." },
            { text: "must forget", why: "과거 추측은 must have + p.p." },
            { text: "should have forgotten", why: "should have는 비판입니다." },
          ],
          answer: 0,
          feedback: fb("must have + p.p.", "He must have forgotten his charger.", "증거 → 추측.", "She must have been busy.", "그녀는 바빴나 봐."),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:past-deduction"], sentence: "That ___ (can't / be) Minji you saw. She's in London this week.",
          answers: ["can't have been", "couldn't have been", "cannot have been"], traps: { "mustn't have been": "부정 확신은 can't have.", "can't be": "과거 추측은 can't have been." },
          feedback: fb("can't have been.", "That can't have been Minji.", "부정 확신.", "It can't have been easy.", "쉽지 않았을 거야."),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:neednt-have"], sentence: "You needn't have bring flowers, but thank you!",
          answers: ["You needn't have brought flowers, but thank you", "You need not have brought flowers, but thank you", "You needn't have brought flowers but thank you"],
          feedback: fb("needn't have + 과거분사.", "You needn't have brought flowers.", "bring – brought – brought.", "You needn't have waited.", "기다리지 않아도 됐는데."),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["grammar:neednt-have"], prompt: "'We didn't need to book a table.' What probably happened?",
          options: [
            { text: "They didn't book, because it wasn't necessary.", why: "정답." },
            { text: "They booked, but it wasn't necessary.", why: "그건 needn't have booked입니다." },
            { text: "They were not allowed to book.", why: "need는 허가가 아닙니다." },
          ],
          answer: 0,
          feedback: fb("didn't need to = 필요 없어서 (보통) 안 함.", "We didn't need to book a table.", "needn't have = 했지만 불필요.", "I didn't need to pay.", "돈을 낼 필요가 없었다."),
        },
        {
          id: `${U}-ex-e5`, type: "fill", tags: ["grammar:past-criticism"], sentence: "The driver ___ (should / stop) at the red light.",
          answers: ["should have stopped", "ought to have stopped"], traps: { "should stop": "과거 비판은 should have stopped.", "must have stopped": "must have는 추측입니다." },
          feedback: fb("should have + p.p.", "The driver should have stopped.", "비판·후회.", "You should have been careful.", "조심했어야지."),
        },
        {
          id: `${U}-ex-e6`, type: "mcq", tags: ["vocab:alibi", "vocab:motive"], prompt: "The suspect had a reason to want the money, but he was in hospital that night. He had a ___ but also an ___.",
          options: [
            { text: "motive / alibi", why: "정답." },
            { text: "alibi / motive", why: "돈을 원할 이유가 motive(동기), 병원에 있었다는 증명이 alibi입니다. 둘의 순서가 바뀌었습니다." },
            { text: "culprit / assumption", why: "culprit은 '범인', assumption은 '추정'입니다. 사람이 '가질' 이유와 알리바이가 필요합니다." },
          ],
          answer: 0,
          feedback: fb("motive = 동기, alibi = 알리바이.", "He had a motive but also an alibi.", "an + 모음 alibi.", "What's her alibi?", "그녀의 알리바이는?"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:modal-have-weak"],
          audio: "She might have left her keys in the car.", options: ["She might have left her keys in the car.", "She might leave her keys in the car.", "She must have left her keys in the car."], answers: ["She might have left her keys in the car."],
          feedback: fb("might've /ˈmaɪtəv/.", "She MIGHT've LEFT her KEYS in the CAR.", "have 약형 듣기.", "He might've gone home.", "집에 갔을지도 몰라."),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: CELESTE, question: "According to the text, why might the captain have ordered everyone into the lifeboat?",
          options: [
            { text: "He might have feared an explosion caused by alcohol fumes.", why: "정답." },
            { text: "Pirates forced him to leave.", why: "해적 이론은 가능성이 낮다고 했습니다." },
            { text: "The ship had no food.", why: "음식은 6개월 치가 있었습니다." },
          ],
          answer: 0,
          feedback: fb("세 번째 문단의 이론.", "fumes from the leaking alcohol might have made the captain fear an explosion", "make + 목적어 + 원형.", "It made me laugh.", "그게 나를 웃게 했다."),
        },
        {
          id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:modal-have-weak", "speaking"],
          target: "You should have told me earlier.",
          feedback: fb("should've /ˈʃʊdəv/.", "you SHOULD've TOLD me EARlier", "have는 약하게.", "I should've known.", "알았어야 했는데."),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:past-deduction"], source: "그녀는 그 소식을 듣고 매우 놀랐음이 틀림없다.",
          answers: ["She must have been very surprised to hear the news", "She must have been very surprised when she heard the news", "She must've been very surprised to hear the news", "She must have been really surprised to hear the news", "She must have been very surprised by the news", "She must have been very shocked to hear the news"],
          feedback: fb("must have been + 형용사.", "She must have been very surprised to hear the news.", "to hear = 감정의 원인.", "He must have been tired.", "그는 피곤했나 봐."),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "past-deduction",
      level: "B2",
      title: "Past deduction: must have, can't have, might have",
      titleKo: "과거 추측 (must have / can't have / might have + p.p.)",
      concept:
        "지금 눈앞에 있는 증거를 보고 과거에 무슨 일이 있었는지 추측할 때는 '조동사 + have + 과거분사'를 씁니다. 확신이 거의 100%이면 must have, 거의 0%(그랬을 리가 없다)이면 can't have 또는 couldn't have, 반반 정도라면 might have, may have, could have를 씁니다. 한국어의 '~했음이 틀림없다', '~했을 리가 없다', '~했을지도 모른다'에 해당합니다.",
      structure: {
        formulas: [
          "주어 + must have + p.p. → ~했음이 틀림없다 (강한 확신)",
          "주어 + can't / couldn't have + p.p. → ~했을 리가 없다 (강한 부정)",
          "주어 + might / may / could have + p.p. → ~했을지도 모른다 (가능성)",
          "진행: must have been -ing / 수동: must have been + p.p.",
        ],
        parts: [
          { label: "must have", ko: "증거가 분명할 때의 확신" },
          { label: "can't have", ko: "불가능하다고 판단 (mustn't have ✗)" },
          { label: "might / may / could have", ko: "가능성 (확신 낮음)" },
          { label: "have + p.p.", ko: "과거를 가리키는 부분 (have는 항상 원형)" },
        ],
        wordOrder: "조동사 뒤의 have는 주어가 3인칭 단수여도 has로 바뀌지 않습니다(She must have left ○, She must has left ✗). 부정어 not은 조동사 바로 뒤에 옵니다: might not have, may not have. 의문문은 거의 쓰지 않고, 필요하면 'Could he have …?'처럼 조동사를 앞으로 보냅니다.",
    },
      explanation: [
        {
          heading: "확신의 정도에 따라 조동사를 고릅니다",
          body:
            "과거 추측의 핵심은 '얼마나 확신하는가'입니다. 친구의 머리가 젖어 있고 손에 수영 가방이 있다면 'She must have been swimming.'이라고 거의 확신할 수 있습니다. 반대로 친구가 어제 하루 종일 우리와 함께 있었다면 'She can't have gone to the party.'라고 말해 그럴 가능성을 강하게 부정합니다. 증거가 부족해서 여러 가능성이 있다면 'She might have missed the bus.' 또는 'She may have overslept.'처럼 might, may, could를 씁니다. 세 조동사의 확신 정도는 거의 같지만 may가 약간 더 격식 있게 들립니다. 이렇게 must와 can't가 양 끝에, might·may·could가 가운데에 있는 확신의 저울을 떠올리면 쉽게 고를 수 있습니다.",
        },
        {
          heading: "부정 추측은 mustn't have가 아니라 can't have",
          body:
            "한국어 화자가 가장 많이 하는 실수는 must have의 반대를 mustn't have로 만드는 것입니다. 영국 영어에서 '~했을 리가 없다'는 can't have 또는 couldn't have를 씁니다: 'He can't have seen me; I was hiding.' 미국 영어에서는 '분명 ~하지 않았을 것이다'라는 뜻으로 must not have를 쓰기도 하지만(He must not have heard), 이것은 '하지 않았음이 틀림없다'는 뜻이고 '했을 리가 없다'와는 조금 다릅니다. 또 might not have(하지 않았을지도 모른다)와 couldn't have(했을 리가 없다)는 뜻이 전혀 다르니 주의하세요. 'He might not have known'은 몰랐을 가능성이 있다는 말이고, 'He couldn't have known'은 알았을 가능성이 없다는 말입니다.",
        },
        {
          heading: "진행형·수동형과 현재 추측과의 비교",
          body:
            "과거의 어느 순간에 진행 중이던 동작을 추측할 때는 have been -ing를 씁니다: 'You didn't answer. You must have been sleeping.' 주어가 동작을 당한 경우에는 have been + 과거분사를 씁니다: 'The window must have been broken from outside.' 현재에 대한 추측은 have 없이 'He must be tired.'처럼 말하고, 과거에 대한 추측만 have + 과거분사를 붙인다는 점을 기억하세요. 대화에서는 have가 약하게 /əv/로 발음되어 must've, might've, can't've처럼 들리는데, 소리가 비슷하다고 must of라고 쓰면 틀립니다. 글에서는 must have 또는 must've로 씁니다.",
        },
      ],
      examples: [
        { en: "The streets are wet. It must have rained.", ko: "길이 젖어 있다. 비가 왔음이 틀림없다.", note: "증거 → 강한 확신" },
        { en: "She can't have finished the report already.", ko: "그녀가 벌써 보고서를 끝냈을 리가 없다.", note: "강한 부정 추측" },
        { en: "He might have missed the last bus.", ko: "그는 막차를 놓쳤을지도 모른다.", note: "가능성" },
        { en: "They may not have received our email.", ko: "그들은 우리 이메일을 받지 못했을지도 모른다.", note: "부정 가능성" },
        { en: "You must have been dreaming.", ko: "너 꿈꾸고 있었던 게 틀림없어.", note: "진행 추측" },
        { en: "The money must have been stolen.", ko: "그 돈은 도난당했음이 틀림없다.", note: "수동 추측" },
      ],
      mistakes: [
        { wrong: "He mustn't have heard me.", right: "He can't have heard me.", why: "'~했을 리가 없다'는 can't / couldn't have입니다." },
        { wrong: "She must has left.", right: "She must have left.", why: "조동사 뒤에는 항상 원형 have." },
        { wrong: "They must of forgotten.", right: "They must have forgotten.", why: "must've의 발음을 of로 잘못 쓴 것입니다." },
        { wrong: "It must rain last night.", right: "It must have rained last night.", why: "과거 추측은 have + 과거분사가 필요합니다." },
      ],
      comparison: {
        title: "현재 추측 vs 과거 추측",
        headers: ["현재 (지금)", "과거 (이미 일어난 일)"],
        rows: [
          { a: "He must be tired.", b: "He must have been tired." },
          { a: "She can't be at home.", b: "She can't have been at home." },
          { a: "They might know.", b: "They might have known." },
          { a: "It may be true.", b: "It may have been true." },
        ],
        summary: "과거를 추측할 때는 조동사 뒤에 have + 과거분사. 확신: must > might/may/could > can't.",
      },
    },
    {
      id: "neednt-have",
      level: "B2",
      title: "needn't have vs didn't need to",
      titleKo: "needn't have + p.p. vs didn't need to",
      concept:
        "두 표현 모두 '과거에 ~할 필요가 없었다'는 뜻이지만 실제로 그 일을 했는지가 다릅니다. needn't have + 과거분사는 '했는데 알고 보니 필요 없었다(괜히 했다)'는 뜻이고, didn't need to + 동사원형은 '필요가 없었다'는 사실만 말하며 보통은 그래서 하지 않았다는 뜻으로 이해됩니다. 한국어로는 '안 해도 됐는데 (했다)'와 '할 필요가 없었다'의 차이입니다.",
      structure: {
        formulas: [
          "주어 + needn't have + p.p. → 했지만 필요 없었다",
          "주어 + didn't need to + 원형 → 필요가 없었다 (보통 하지 않음)",
          "주어 + didn't have to + 원형 → didn't need to와 거의 같음",
        ],
        parts: [
          { label: "needn't have", ko: "실제로 했음 + 불필요" },
          { label: "didn't need to", ko: "필요 없었음 (대개 안 함)" },
          { label: "didn't have to", ko: "의무가 없었음" },
        ],
        wordOrder: "needn't는 조동사이므로 뒤에 to 없이 have + 과거분사가 옵니다(needn't to have ✗). didn't need to에서는 need가 일반동사이므로 to + 원형이 옵니다. 강조하고 싶을 때 문장 끝에 after all(결국)을 붙이면 '알고 보니'의 뉘앙스가 살아납니다: 'I needn't have worried after all.'",
      },
      explanation: [
        {
          heading: "'괜히 했다'는 needn't have",
          body:
            "needn't have + 과거분사는 어떤 일을 이미 했는데 나중에 보니 그럴 필요가 없었다는 것을 말합니다. 'I needn't have taken an umbrella. It didn't rain.'은 우산을 가져갔지만 비가 오지 않아 쓸모가 없었다는 뜻입니다. 이 표현은 상대가 나를 위해 무언가를 해 주었을 때 고마움과 미안함을 함께 전할 때도 자주 씁니다. 'You needn't have bought me a present!'는 '선물 안 사 와도 됐는데!'라는 뜻으로, 실제로는 기뻐하면서 예의 바르게 말하는 표현입니다. 주로 영국 영어에서 쓰며, 미국 영어에서는 'You didn't have to buy me a present.'를 더 많이 씁니다. 이때 didn't have to는 실제로 산 상황에서 쓰므로 문맥으로 이해해야 합니다.",
        },
        {
          heading: "'필요가 없었다'는 didn't need to",
          body:
            "didn't need to + 동사원형은 과거에 그 일이 필요 없었다는 사실을 말합니다. 대부분의 경우 '그래서 하지 않았다'는 뜻으로 이해됩니다: 'I didn't need to cook because we went out for dinner.'(외식해서 요리할 필요가 없었다 → 요리하지 않았다). 하지만 didn't need to 자체는 했는지 안 했는지를 확정하지 않기 때문에, 'I didn't need to wait, but I waited anyway.'처럼 뒤에 했다는 말을 붙일 수도 있습니다. 반면 needn't have는 항상 '했다'는 사실을 전제합니다. 시험에서는 '실제로 했는가?'를 먼저 확인하고, 했다면 needn't have, 하지 않았거나 알 수 없다면 didn't need to를 고르면 됩니다.",
        },
        {
          heading: "현재형 needn't와의 차이",
          body:
            "현재나 미래에 대해서는 'You needn't come tomorrow.'(내일 안 와도 돼) 또는 'You don't need to come.'처럼 씁니다. 과거로 바꿀 때 needn't have + 과거분사로 바꾸면 '이미 왔는데 안 와도 됐다'는 뜻이 되므로, 단순히 '와야 할 필요가 없었다'고 말하려면 didn't need to come을 써야 합니다. 또 needn't have를 mustn't have나 shouldn't have와 혼동하지 마세요. shouldn't have는 '하지 말았어야 했다'는 비판이고, needn't have는 '할 필요가 없었다'는 중립적인 사실입니다. 'You shouldn't have told him'은 말한 것이 잘못이라는 뜻이고, 'You needn't have told him'은 말한 게 쓸데없었다(그가 이미 알고 있었다)는 뜻입니다.",
        },
      ],
      examples: [
        { en: "I needn't have taken an umbrella. It was sunny all day.", ko: "우산을 가져갈 필요가 없었는데. 하루 종일 맑았다.", note: "가져갔음 + 불필요" },
        { en: "You needn't have brought anything, but thank you!", ko: "아무것도 안 가져와도 됐는데, 고마워!", note: "예의 있는 감사" },
        { en: "We didn't need to queue because we had tickets.", ko: "표가 있어서 줄을 설 필요가 없었다.", note: "필요 없음 → 안 함" },
        { en: "She didn't need to say anything. Her face said it all.", ko: "그녀는 아무 말도 할 필요가 없었다. 얼굴에 다 쓰여 있었다.", note: "안 함" },
        { en: "I needn't have worried after all.", ko: "결국 걱정할 필요가 없었네.", note: "after all = 알고 보니" },
        { en: "He didn't have to pay, because the meal was free.", ko: "식사가 무료여서 그는 돈을 낼 필요가 없었다.", note: "didn't have to ≈ didn't need to" },
      ],
      mistakes: [
        { wrong: "You needn't to have come.", right: "You needn't have come.", why: "needn't는 조동사라 to를 쓰지 않습니다." },
        { wrong: "I needn't have cooked, so I didn't. (안 했을 때)", right: "I didn't need to cook, so I didn't.", why: "하지 않은 일에는 didn't need to." },
        { wrong: "You shouldn't have bought me flowers. (고마움을 전하려는 뜻)", right: "You needn't have bought me flowers!", why: "shouldn't have도 관용적으로 쓰지만, 사실을 말할 때는 needn't have가 '불필요'를 정확히 전합니다." },
      ],
      comparison: {
        title: "needn't have vs didn't need to",
        headers: ["needn't have + p.p.", "didn't need to + 원형"],
        rows: [
          { a: "I needn't have hurried. (서둘렀음)", b: "I didn't need to hurry. (보통 안 서두름)" },
          { a: "You needn't have paid. (이미 냄)", b: "You didn't need to pay. (낼 필요 없었음)" },
          { a: "주로 영국 영어", b: "영·미 공통" },
        ],
        summary: "실제로 했다 → needn't have. 필요가 없었다(대개 안 함) → didn't need to.",
      },
    },
    {
      id: "past-criticism",
      level: "B2",
      title: "Criticism and regret: should have, ought to have, could have",
      titleKo: "과거에 대한 비판과 후회 (should have / ought to have / could have)",
      concept:
        "과거에 하지 않은 일을 아쉬워하거나 비판할 때는 should have + 과거분사(했어야 했다), 이미 한 일을 후회하거나 비판할 때는 shouldn't have + 과거분사(하지 말았어야 했다)를 씁니다. ought to have는 should have와 같은 뜻으로 조금 더 격식 있습니다. could have + 과거분사는 '할 수 있었는데 하지 않았다'는 불만이나 아쉬움을 나타냅니다.",
      structure: {
        formulas: [
          "should / ought to have + p.p. → ~했어야 했다 (안 했음)",
          "shouldn't / oughtn't to have + p.p. → ~하지 말았어야 했다 (했음)",
          "could have + p.p. → ~할 수도 있었는데 (안 했음, 불만)",
          "was / were supposed to + 원형 → ~하기로 되어 있었다 (안 함)",
        ],
        parts: [
          { label: "should have", ko: "후회·비판의 기본형" },
          { label: "ought to have", ko: "같은 뜻, 더 격식 (to 필수)" },
          { label: "could have", ko: "가능했던 일 + 불만" },
          { label: "I wish I had …", ko: "같은 후회를 다르게 표현" },
        ],
        wordOrder: "부정형은 shouldn't have, ought not to have입니다. 의문문은 'Should I have told him?'(내가 그에게 말했어야 했나?)처럼 조동사를 앞으로 보냅니다. could have에는 강세를 could에 두면 비난의 느낌이 강해집니다: 'You COULD have told me!'",
      },
      explanation: [
        {
          heading: "should have는 과거 사실의 반대",
          body:
            "should have + 과거분사는 과거에 실제로 일어난 일과 반대되는 '옳았을 행동'을 말합니다. 'I should have left earlier.'라고 하면 실제로는 늦게 출발했다는 뜻이 숨어 있습니다. 반대로 'I shouldn't have eaten so much.'라고 하면 실제로 많이 먹었다는 뜻입니다. 그래서 문장을 만들 때는 먼저 실제로 무슨 일이 있었는지 생각한 다음, 그 반대를 should have로 표현하면 됩니다. 자신에게 쓰면 후회, 다른 사람에게 쓰면 비판이 됩니다. 'You should have asked me first.'는 상대가 묻지 않고 행동한 것을 탓하는 말이므로, 공손하게 말하고 싶다면 'It might have been better to ask first.'처럼 표현을 부드럽게 바꿀 수 있습니다.",
        },
        {
          heading: "ought to have와 could have",
          body:
            "ought to have는 should have와 뜻이 거의 같지만 to를 반드시 넣어야 하고, 일상 대화보다는 조금 격식 있는 글이나 연설에서 많이 씁니다: 'The government ought to have acted sooner.' could have + 과거분사는 두 가지 뜻이 있습니다. 하나는 앞에서 배운 과거 추측(~했을 수도 있다)이고, 다른 하나는 '할 수 있었는데 하지 않았다'는 비판이나 아쉬움입니다. 'You could have called me!'는 '전화할 수도 있었잖아!'라는 불만이고, 'We could have won if we'd trained harder.'는 '더 열심히 훈련했으면 이길 수도 있었는데'라는 아쉬움입니다. 두 뜻은 문맥과 억양으로 구별합니다. 비난할 때는 could에 강한 강세를 둡니다.",
        },
        {
          heading: "비판을 부드럽게 하는 법과 비슷한 표현",
          body:
            "영어권에서는 직접적인 비판을 피하는 경향이 있어서 업무 이메일이나 회의에서는 'You should have checked the numbers.' 대신 'It would have been better to check the numbers.'나 'Perhaps we should have checked the numbers.'처럼 말하는 경우가 많습니다. 주어를 we로 바꾸거나 perhaps, maybe를 붙이면 훨씬 부드러워집니다. 또 'was supposed to + 원형'은 '~하기로 되어 있었는데 하지 않았다'는 뜻으로 비슷하게 쓰입니다: 'He was supposed to send the file yesterday.' 자신의 후회는 'I wish I had studied harder.'처럼 wish + 과거완료로도 표현할 수 있는데, 이것은 should have보다 감정이 더 강하게 느껴집니다.",
        },
      ],
      examples: [
        { en: "I should have listened to my parents.", ko: "부모님 말씀을 들었어야 했는데.", note: "후회 (듣지 않았음)" },
        { en: "You shouldn't have shouted at him.", ko: "너는 그에게 소리치지 말았어야 했어.", note: "비판 (소리쳤음)" },
        { en: "The council ought to have repaired the road years ago.", ko: "시의회는 몇 년 전에 그 도로를 고쳤어야 했다.", note: "격식 있는 비판" },
        { en: "You could have told me you weren't coming!", ko: "안 온다고 말해 줄 수도 있었잖아!", note: "불만" },
        { en: "Perhaps we should have tested it more carefully.", ko: "어쩌면 우리가 더 꼼꼼하게 테스트했어야 했는지도 몰라요.", note: "부드러운 비판" },
        { en: "She was supposed to call me last night.", ko: "그녀가 어젯밤에 나한테 전화하기로 했었는데.", note: "약속 불이행" },
      ],
      mistakes: [
        { wrong: "I should studied more.", right: "I should have studied more.", why: "과거 후회는 should have + 과거분사." },
        { wrong: "He ought have known.", right: "He ought to have known.", why: "ought 뒤에는 to가 필요합니다." },
        { wrong: "You must have called me! (비판의 뜻으로)", right: "You should have called me!", why: "must have는 추측입니다. 비판은 should have." },
        { wrong: "I shouldn't have go there.", right: "I shouldn't have gone there.", why: "have 뒤에는 과거분사 gone." },
      ],
      comparison: {
        title: "should have vs must have",
        headers: ["should have + p.p.", "must have + p.p."],
        rows: [
          { a: "비판·후회: 했어야 했다", b: "추측: 했음이 틀림없다" },
          { a: "You should have locked the door.", b: "Someone must have unlocked the door." },
          { a: "실제로는 하지 않았음", b: "증거를 보고 판단함" },
        ],
        summary: "should have = 옳았을 행동(후회·비판), must have = 증거에 근거한 추측. could have는 둘 다 가능하므로 문맥으로.",
      },
    },
  ],
  pron: [
    {
      id: "modal-have-weak",
      level: "B2",
      title: "Weak have in modal perfects",
      titleKo: "조동사 + have의 약형 /əv/",
      sounds: [
        { symbol: "/əv/", label: "must've, might've, should've의 약한 have" },
        { symbol: "/ntəv/", label: "can't've, couldn't've, shouldn't've" },
        { symbol: "/bɪn/", label: "have been의 been도 약하게" },
        { symbol: "/ˈ/", label: "강세는 조동사와 과거분사에" },
      ],
      mouth:
        "have의 약형 /əv/는 입을 거의 벌리지 않고 혀를 가운데에 둔 채 짧은 '어' 소리를 낸 뒤, 윗니를 아랫입술에 살짝 대고 /v/로 마무리합니다. h 소리는 완전히 사라집니다. must've는 [머스터브], might've는 [마이터브], should've는 [슈더브]처럼 한 단어로 붙여 말합니다. /v/는 아주 약해서 다음 단어가 자음으로 시작하면 거의 들리지 않기도 합니다: should've gone → [슈더곤].",
      voicing:
        "/v/는 유성음이라 성대가 울려야 합니다. 그러나 약형에서는 /v/가 짧고 약해서, 듣기에서는 must've와 must가 비슷하게 들릴 수 있습니다. 이때는 뒤에 오는 동사가 과거분사(gone, seen, been)인지 원형(go, see, be)인지로 구별합니다. 부정형 couldn't've에서는 /t/가 성문 폐쇄음(목에서 잠깐 막는 소리)으로 바뀌어 [쿠든어브]처럼 들립니다.",
      koreanDifficulty:
        "한국어 화자는 have를 철자대로 [해브]로 또박또박 발음해서 문장 리듬이 무거워지고, 반대로 원어민의 must've를 들으면 have를 놓쳐 must + 원형으로 잘못 이해하기 쉽습니다. 또 발음이 of와 같아서 원어민도 'should of'로 잘못 쓰는 경우가 있지만 이것은 틀린 철자입니다. 말할 때는 약형으로, 쓸 때는 have 또는 've로 쓰는 습관을 들이세요.",
      stress:
        "강세는 조동사와 과거분사(내용어)에 옵니다: 'You SHOULD've TOLD me.' 'She MIGHT've FORgotten.' 부정 조동사는 특히 강하게: 'He CAN'T've KNOWN.' 비난하는 could have는 could에 아주 강한 강세를 둡니다: 'You COULD've CALLED!'",
      linking:
        "must_have_been → [머스터브빈], might_have_been → [마이터브빈], should_have_asked → [슈더배슥트]처럼 have의 /v/가 다음 모음과 이어집니다. could_have_done → [쿠더던]처럼 /v/가 거의 사라지기도 합니다.",
      intonation:
        "추측은 보통 평서문 억양으로 끝을 내리지만(She must've LEFT ↘), 확신이 없을 때는 끝을 살짝 올리거나 낮게 끌어 불확실함을 표현합니다(It might've been HIM ↘↗). 비난하는 could have는 높은 곳에서 크게 떨어지는 억양을 씁니다.",
      examples: [
        { word: "must've", ipa: "/ˈmʌstəv/", ko: "~했음이 틀림없다" },
        { word: "might've", ipa: "/ˈmaɪtəv/", ko: "~했을지도 모른다" },
        { word: "may've", ipa: "/ˈmeɪəv/", ko: "~했을지도 모른다" },
        { word: "could've", ipa: "/ˈkʊdəv/", ko: "~할 수도 있었다" },
        { word: "should've", ipa: "/ˈʃʊdəv/", ko: "~했어야 했다" },
        { word: "can't've", ipa: "/ˈkɑːntəv/", ko: "~했을 리가 없다" },
        { word: "couldn't've", ipa: "/ˈkʊdntəv/", ko: "~했을 리가 없다" },
        { word: "shouldn't've", ipa: "/ˈʃʊdntəv/", ko: "~하지 말았어야 했다" },
        { word: "must have been", ipa: "/ˈmʌstəv bɪn/", ko: "~였음이 틀림없다" },
        { word: "You should have told me.", ipa: "/ju ˈʃʊdəv ˈtəʊld mi/", ko: "나한테 말했어야지." },
        { word: "She might have forgotten.", ipa: "/ʃi ˈmaɪtəv fəˈɡɒtn/", ko: "그녀가 잊었을지도 몰라." },
        { word: "It can't have been him.", ipa: "/ɪt ˈkɑːntəv bɪn ˈhɪm/", ko: "그 사람이었을 리가 없어." },
      ],
    },
  ],
  vocab: [
    {
      id: "speculate", word: "speculate", ko: "추측하다, 짐작하다", ipa: "/ˈspekjuleɪt/", pos: "verb", level: "B2",
      examples: [
        { en: "It's too early to speculate about the cause of the accident.", ko: "사고 원인에 대해 추측하기엔 너무 이르다." },
        { en: "Fans have been speculating that the band will split up.", ko: "팬들은 밴드가 해체할 거라고 추측해 왔다." },
      ],
      synonyms: ["guess", "wonder", "conjecture (formal)"], antonyms: ["know", "confirm"], collocations: ["speculate about/on", "speculate that …", "widespread speculation"],
      mistake: "speculate about/on + 명사 (speculate it ✗). 명사는 speculation.",
      usage: "충분한 정보 없이 추측할 때. 언론 기사에서 자주 씀.", register: "중립~격식",
    },
    {
      id: "presumably", word: "presumably", ko: "아마, 짐작건대", ipa: "/prɪˈzjuːməbli/", pos: "adverb", level: "B2",
      examples: [
        { en: "Presumably, the train has been delayed again.", ko: "짐작건대 기차가 또 지연된 것 같다." },
        { en: "You'll presumably want to rest after the flight.", ko: "비행 후에는 아마 쉬고 싶으시겠죠." },
      ],
      synonyms: ["probably", "I assume"], antonyms: ["certainly"], collocations: ["presumably because …"],
      mistake: "철자 pre-sum-ab-ly. 강세는 ZJU.",
      usage: "합리적인 근거로 그렇다고 생각할 때. 문장 앞이나 동사 앞에 둡니다.",
    },
    {
      id: "assumption", word: "assumption", ko: "가정, 추정", ipa: "/əˈsʌmpʃn/", pos: "noun", level: "B2",
      examples: [
        { en: "We made the assumption that everyone had read the report.", ko: "우리는 모두가 보고서를 읽었다고 가정했다." },
        { en: "Your argument is based on a false assumption.", ko: "네 주장은 잘못된 가정에 근거하고 있다." },
      ],
      synonyms: ["presumption", "belief"], antonyms: ["fact", "certainty"], collocations: ["make an assumption", "on the assumption that", "a false assumption"],
      mistake: "make an assumption (do ✗). 동사는 assume.",
      usage: "증거 없이 사실이라고 받아들이는 생각.",
    },
    {
      id: "jump-to-conclusions", word: "jump to conclusions", ko: "성급하게 결론을 내리다", ipa: "/ˌdʒʌmp tə kənˈkluːʒnz/", pos: "phrase", level: "B2",
      examples: [
        { en: "Don't jump to conclusions. Let's hear his side of the story.", ko: "섣불리 결론 내리지 마. 그의 얘기도 들어 보자." },
        { en: "The police were criticised for jumping to conclusions.", ko: "경찰은 성급하게 결론을 내렸다는 비판을 받았다." },
      ],
      synonyms: ["rush to judgement"], antonyms: ["keep an open mind"], collocations: ["be quick to jump to conclusions"],
      mistake: "conclusions는 항상 복수. jump a conclusion ✗.",
      usage: "충분히 생각하지 않고 판단할 때.",
    },
    {
      id: "likelihood", word: "likelihood", ko: "가능성", ipa: "/ˈlaɪklihʊd/", pos: "noun", level: "B2",
      examples: [
        { en: "In all likelihood, prices will rise again next year.", ko: "십중팔구 내년에 물가가 또 오를 것이다." },
        { en: "Exercise reduces the likelihood of heart disease.", ko: "운동은 심장병에 걸릴 가능성을 줄인다." },
      ],
      synonyms: ["probability", "chance"], antonyms: ["unlikelihood"], collocations: ["in all likelihood", "the likelihood of", "increase/reduce the likelihood"],
      mistake: "in all likelihood (likeliness ✗).",
      usage: "어떤 일이 일어날 가능성. 형용사 likely의 명사.", register: "중립~격식",
    },
    {
      id: "plausible", word: "plausible", ko: "그럴듯한, 타당해 보이는", ipa: "/ˈplɔːzəbl/", pos: "adjective", level: "B2",
      examples: [
        { en: "She gave a plausible explanation for being late.", ko: "그녀는 늦은 이유에 대해 그럴듯한 설명을 했다." },
        { en: "It's plausible that the letter was lost in the post.", ko: "편지가 우편으로 오다가 분실되었을 가능성도 있다." },
      ],
      synonyms: ["believable", "credible", "reasonable"], antonyms: ["implausible", "unlikely"], collocations: ["a plausible explanation", "a plausible excuse", "sound plausible"],
      mistake: "철자 -sible. 강세는 PLAU.",
      usage: "사실일 수도 있어 보이는 설명·이유에. 때로는 '그럴듯하지만 믿기 어려운'의 뉘앙스.",
    },
    {
      id: "alibi", word: "alibi", ko: "알리바이, (범행 시각의) 현장 부재 증명", ipa: "/ˈæləbaɪ/", pos: "noun", level: "B2",
      examples: [
        { en: "His alibi was confirmed by three witnesses.", ko: "그의 알리바이는 세 명의 목격자에 의해 확인되었다." },
        { en: "She didn't have an alibi for that night.", ko: "그녀는 그날 밤의 알리바이가 없었다." },
      ],
      synonyms: ["excuse (informal)"], antonyms: [], collocations: ["have an alibi", "a solid/strong alibi", "check someone's alibi"],
      mistake: "an alibi (모음 발음). 복수 alibis.",
      usage: "범죄가 일어났을 때 다른 장소에 있었다는 증명. 비공식적으로 '핑계'의 뜻도.",
    },
    {
      id: "motive", word: "motive", ko: "(범행) 동기", ipa: "/ˈməʊtɪv/", pos: "noun", level: "B2",
      examples: [
        { en: "Police believe the motive was money.", ko: "경찰은 돈이 동기였다고 보고 있다." },
        { en: "Did she have a motive for lying?", ko: "그녀가 거짓말할 동기가 있었을까?" },
      ],
      synonyms: ["reason", "incentive"], antonyms: [], collocations: ["a motive for", "an ulterior motive", "a clear motive"],
      mistake: "motive for (motivation과 구별: motivation = 의욕).",
      usage: "어떤 행동, 특히 범죄를 하게 만든 이유.",
    },
    {
      id: "investigate", word: "investigate", ko: "조사하다, 수사하다", ipa: "/ɪnˈvestɪɡeɪt/", pos: "verb", level: "B2",
      examples: [
        { en: "Police are investigating a break-in at the school.", ko: "경찰이 학교 침입 사건을 수사하고 있다." },
        { en: "Scientists are investigating why bees are disappearing.", ko: "과학자들은 벌이 사라지는 이유를 조사하고 있다." },
      ],
      synonyms: ["look into", "examine", "probe"], antonyms: ["ignore"], collocations: ["investigate a crime", "investigate the cause", "an investigation into"],
      mistake: "investigate + 목적어 (about ✗). 명사 investigation into.",
      usage: "사실을 밝히기 위해 자세히 조사할 때.",
    },
    {
      id: "forensic", word: "forensic", ko: "법의학의, 과학 수사의", ipa: "/fəˈrensɪk/", pos: "adjective", level: "B2",
      examples: [
        { en: "Forensic evidence linked him to the crime.", ko: "과학 수사 증거가 그를 범죄와 연결했다." },
        { en: "She studied forensic science at university.", ko: "그녀는 대학에서 법과학을 공부했다." },
      ],
      synonyms: ["scientific"], antonyms: [], collocations: ["forensic evidence", "forensic science", "forensic expert"],
      mistake: "명사 앞에만 씀 (The evidence was forensic ✗). 학문명은 forensics.",
      usage: "범죄 수사에 과학적 방법을 쓰는 것과 관련된.",
    },
    {
      id: "culprit", word: "culprit", ko: "범인, (문제의) 주범", ipa: "/ˈkʌlprɪt/", pos: "noun", level: "B2",
      examples: [
        { en: "The police are still looking for the culprit.", ko: "경찰은 아직 범인을 찾고 있다." },
        { en: "Too much salt is often the culprit in high blood pressure.", ko: "과도한 소금이 고혈압의 주범인 경우가 많다." },
      ],
      synonyms: ["offender", "wrongdoer", "cause"], antonyms: ["victim"], collocations: ["the real culprit", "the main culprit"],
      mistake: "철자 cul-prit.",
      usage: "잘못을 저지른 사람. 비유적으로 문제의 원인.",
    },
    {
      id: "cover-up", word: "cover-up", ko: "은폐", ipa: "/ˈkʌvər ʌp/", pos: "noun", level: "B2",
      examples: [
        { en: "Journalists exposed a government cover-up.", ko: "기자들이 정부의 은폐를 폭로했다." },
        { en: "The company was accused of a cover-up.", ko: "그 회사는 은폐 혐의를 받았다." },
      ],
      synonyms: ["concealment", "whitewash"], antonyms: ["disclosure", "exposure"], collocations: ["a government cover-up", "be accused of a cover-up"],
      mistake: "명사는 cover-up, 동사는 cover up (cover it up).",
      usage: "잘못이나 범죄를 사람들이 알지 못하도록 숨기는 일.",
    },
  ],
};
