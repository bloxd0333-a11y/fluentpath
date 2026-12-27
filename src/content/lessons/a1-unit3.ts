import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u3";

const FAMILY_TREE =
  "My name is Yuna. I have a small family. My father's name is Daesung. He is a bus driver, and he is very funny. My mother, Eunji, is a nurse. She has short hair and glasses. I have one brother. His name is Minjun, and he is twelve. He is quiet, but he is very kind. My grandparents live with us. My grandmother has a little garden on the roof. My aunt and uncle live in Canada, so I don't see my cousins often.";

export const a1Unit3: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Family members", titleKo: "가족 어휘",
    objective: "가족과 친척을 가리키는 단어를 익히고, 한국어의 형·오빠·이모·고모 같은 구별을 영어로 어떻게 표현하는지 배웁니다.",
    vocabIds: ["parents", "sibling", "cousin", "aunt", "uncle", "grandparents"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:sibling"], prompt: "How do you say '오빠' (for a female speaker) in English?",
        options: [
          { text: "older brother", why: "정답. 영어는 말하는 사람의 성별과 관계없이 older brother입니다." },
          { text: "oppa brother", why: "영어에는 오빠·형을 구별하는 단어가 없습니다." },
          { text: "big man", why: "가족 관계를 나타내지 않는 표현입니다." },
        ],
        answer: 0,
        feedback: fb("영어는 형·오빠를 모두 older brother, 언니·누나를 모두 older sister라고 합니다.", "older / younger + brother / sister", "대화에서는 그냥 my brother라고 하는 경우가 더 많습니다.", "My younger sister is a university student.", "내 여동생은 대학생이다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:aunt"], sentence: "My mother's sister is my ___.",
        answers: ["aunt"], traps: { uncle: "uncle은 남성 친척입니다.", cousin: "cousin은 이모·삼촌의 자녀(사촌)입니다." },
        feedback: fb("이모·고모·숙모는 모두 aunt입니다.", "mother's / father's sister = aunt", "aunt의 자녀는 cousin, 남편은 uncle입니다.", "My aunt makes the best kimchi.", "우리 이모가 만든 김치가 최고다."),
      },
      {
        id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:cousin"], prompt: "Your uncle's daughter is your ___.",
        options: [
          { text: "sister", why: "sister는 같은 부모의 딸입니다." },
          { text: "niece", why: "niece는 형제자매의 딸(조카)입니다." },
          { text: "cousin", why: "정답. 삼촌·이모의 자녀는 성별 관계없이 cousin입니다." },
        ],
        answer: 2,
        feedback: fb("영어 cousin은 친가·외가, 남녀 구별 없이 사촌 모두를 가리킵니다.", "uncle's / aunt's child = cousin", "조카는 niece(여), nephew(남)입니다.", "I have six cousins on my dad's side.", "나는 아빠 쪽 사촌이 여섯 명 있다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:parents", "grammar:possessives"], sentence: "My parent's house is in Ulsan.",
        answers: ["My parents' house is in Ulsan"],
        feedback: fb("부모님 두 분의 집이므로 복수 parents 뒤에 아포스트로피만 붙입니다.", "parents' (복수 소유)", "parent's는 부모 중 한 분의 것을 뜻합니다.", "My grandparents' farm is very big.", "우리 조부모님 농장은 아주 크다."),
      },
      {
        id: `${U}-l1-e5`, type: "translate", direction: "ko-en", tags: ["vocab:sibling"], source: "저는 외동이에요.",
        answers: ["I'm an only child", "I am an only child"],
        feedback: fb("형제자매가 없는 사람은 an only child라고 합니다. only가 모음으로 시작해 an을 씁니다.", "an only child", "질문은 'Do you have any siblings?'입니다.", "My husband is an only child too.", "제 남편도 외동이에요."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:grandparents"], ko: "우리 조부모님은 부산에 사세요.",
        words: ["My", "grandparents", "live", "in", "Busan"], answers: ["My grandparents live in Busan"],
        feedback: fb("grandparents는 복수이므로 동사 live에 -s를 붙이지 않습니다.", "복수 주어 + live", "주어가 단수(My grandmother)면 lives입니다.", "My grandmother lives alone.", "우리 할머니는 혼자 사신다."),
      },
      {
        id: `${U}-l1-e7`, type: "listen", mode: "type", tags: ["listening", "vocab:uncle"],
        audio: "My uncle is a chef.", answers: ["My uncle is a chef"],
        feedback: fb("uncle은 [엉클]처럼 들리고, chef는 /ʃef/로 [셰프]입니다. ch가 /ʃ/ 소리인 프랑스어 단어입니다.", "uncle /ˈʌŋkl/ · chef /ʃef/", "직업 앞 a를 놓치지 마세요.", "My aunt is a pilot.", "우리 이모는 조종사다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "have and has", titleKo: "have와 has",
    objective: "have/has로 가족·소유·외모를 말하고, don't/doesn't have와 Do/Does…have?를 정확히 씁니다.",
    grammarTopicId: "have-has",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:have-has"], sentence: "My sister ___ two kids.",
        answers: ["has"], traps: { have: "My sister는 3인칭 단수이므로 has입니다.", haves: "have의 3인칭 단수형은 haves가 아니라 has입니다." },
        feedback: fb("3인칭 단수 주어에는 have 대신 has를 씁니다.", "he / she / it + has", "주어가 한 사람이고 I/you가 아니면 has.", "Our teacher has a cat.", "우리 선생님은 고양이를 키운다."),
      },
      {
        id: `${U}-l2-e2`, type: "correct", tags: ["grammar:have-has"], sentence: "Does your brother has a car?",
        answers: ["Does your brother have a car"],
        feedback: fb("Does가 3인칭 표시를 가져가므로 뒤에는 원형 have를 씁니다.", "Does + 주어 + have?", "'-s는 한 번만' 규칙은 has에도 적용됩니다.", "Does she have a smartphone?", "그녀는 스마트폰이 있어?"),
      },
      {
        id: `${U}-l2-e3`, type: "transform", tags: ["grammar:have-has"], instruction: "부정문으로 바꾸세요.",
        source: "He has a pet.", answers: ["He doesn't have a pet", "He does not have a pet"],
        feedback: fb("has의 부정은 doesn't have입니다. hasn't는 현재완료(hasn't seen)에서 씁니다.", "doesn't + have", "'He hasn't a pet'은 오래된 영국식이라 거의 쓰지 않습니다.", "I don't have any brothers.", "나는 남자 형제가 없다."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:have-has"], prompt: "Which sentence is correct?",
        options: [
          { text: "There is a sister to me.", why: "누가 가진 관계는 have로 말합니다." },
          { text: "I have a sister.", why: "정답. 가족 관계 = have." },
          { text: "I am having a sister.", why: "'가지고 있다'는 상태라 진행형으로 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("한국어 '나는 언니가 있다'의 '있다'는 영어로 have입니다.", "I have + 가족", "There is는 장소에 무엇이 있는지 말할 때 씁니다.", "We have a big family.", "우리는 대가족이다."),
      },
      {
        id: `${U}-l2-e5`, type: "order", tags: ["grammar:have-has", "vocab:hair"], ko: "그녀는 머리가 길고 눈이 갈색이다.",
        words: ["She", "has", "long", "hair", "and", "brown", "eyes"], answers: ["She has long hair and brown eyes"],
        feedback: fb("외모 특징은 'have + 형용사 + 신체 부위'로 말합니다.", "has + long hair / brown eyes", "'Her hair is long'도 맞지만 have 문장이 더 자주 쓰입니다.", "He has a beard.", "그는 턱수염이 있다."),
      },
      {
        id: `${U}-l2-e6`, type: "mcq", tags: ["grammar:have-has", "grammar:short-answers"], prompt: "\"Do you have any siblings?\" — \"No, I ___.\"",
        options: [
          { text: "haven't", why: "Do 질문에는 do로 답합니다." },
          { text: "don't", why: "정답. No, I don't." },
          { text: "am not", why: "be동사 질문에 대한 대답입니다." },
        ],
        answer: 1,
        feedback: fb("Do you have…?에는 Yes, I do / No, I don't로 답합니다.", "No, I don't.", "질문의 첫 단어(Do)를 대답에 다시 씁니다.", "Does he have a job? — Yes, he does.", "그는 직업이 있어? — 응, 있어."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:have-has"], source: "우리 할아버지는 차가 없으세요.",
        answers: ["My grandfather doesn't have a car", "My grandfather does not have a car", "My grandpa doesn't have a car"],
        feedback: fb("3인칭 단수 주어의 부정은 doesn't have입니다. 높임말은 영어에서 동사 형태로 표현하지 않습니다.", "주어 + doesn't have", "존댓말 '-세요'는 영어에서 사라진다고 생각하세요.", "My mom doesn't have a driver's license.", "엄마는 운전면허가 없으시다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: /v/ and /b/", titleKo: "발음: /v/ 와 /b/",
    objective: "윗니를 아랫입술에 대는 /v/와 두 입술을 붙이는 /b/를 구별해 듣고 말하며, 단어 끝 /v/(have, five)에 모음을 붙이지 않습니다.",
    pronunciationId: "v-vs-b",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "listen", mode: "choose", tags: ["pron:v-b", "listening"],
        audio: "very", options: ["very", "berry"], answers: ["very"],
        feedback: fb("/v/는 입술이 붙지 않아 시작 소리가 '부드럽게 떨리며' 이어집니다. /b/는 입술이 터지는 짧은 소리입니다.", "/v/ = 윗니 + 아랫입술", "소리의 시작이 '터지는지' '흐르는지'에 집중하세요.", "Thank you very much.", "정말 고맙습니다."),
      },
      {
        id: `${U}-l3-e2`, type: "listen", mode: "choose", tags: ["pron:v-b", "listening"],
        audio: "That's the best one.", options: ["vest", "best"], answers: ["best"],
        feedback: fb("best의 /b/는 입술이 한 번 닫혔다가 터집니다. 문맥(the best one = 최고의 것)도 단서입니다.", "/b/ = 두 입술", "단어만으로 헷갈리면 문장의 뜻으로 확인하세요.", "She is my best friend.", "그녀는 나의 가장 친한 친구다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:v-b", "listening"],
        audio: "They have a van.", options: ["They have a van.", "They have a ban."], answers: ["They have a van."],
        feedback: fb("van의 /v/는 입술이 붙지 않는 마찰음입니다. 'have a van'은 이어서 [해버밴]처럼 들립니다.", "van /væn/ vs ban /bæn/", "같은 모음(/æ/) 앞에서 자음만 비교하는 연습이 효과적입니다.", "We rented a van for the move.", "이사하려고 승합차를 빌렸다."),
      },
      {
        id: `${U}-l3-e4`, type: "mcq", tags: ["pron:v-b"], prompt: "How do you make the /v/ sound?",
        options: [
          { text: "Press both lips together, then open them.", why: "그것은 /b/를 만드는 방법입니다." },
          { text: "Touch your bottom lip with your top teeth and use your voice.", why: "정답. 윗니를 아랫입술에 대고 성대를 울립니다." },
          { text: "Put your tongue between your teeth.", why: "그것은 th(/θ/, /ð/)를 만드는 방법입니다." },
        ],
        answer: 1,
        feedback: fb("/v/는 /f/와 입 모양이 같고 목소리(성대 울림)만 더한 소리입니다.", "/f/ + 목소리 = /v/", "손가락을 목에 대고 /fffvvv/를 번갈아 내며 떨림 차이를 느껴 보세요.", "I have five vegetables.", "나는 채소 다섯 개가 있다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:v-b", "speaking"],
        target: "I have five cousins.",
        feedback: fb("have와 five 끝의 /v/에 '브' 모음을 붙이지 말고 윗니를 아랫입술에 댄 채 짧게 울리세요.", "have /hæv/ · five /faɪv/", "[해브], [파이브]가 아니라 [해v], [파이v]처럼 끝을 닫으세요.", "I love my family.", "나는 우리 가족을 사랑한다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:v-b", "speaking"],
        target: "My brother has a very big van.",
        feedback: fb("brother, big의 /b/와 very, van의 /v/를 한 문장에서 번갈아 연습합니다.", "/b/ brother, big · /v/ very, van", "처음엔 천천히, /v/에서 입술이 붙지 않는지 확인하며 말하세요.", "Bob's video is very boring.", "밥의 영상은 너무 지루하다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 2, passAccuracy: 0.6,
    title: "Show a family photo", titleKo: "말하기: 가족사진 소개",
    objective: "가족사진을 보여 주며 This is…, He/She has…, 소유격을 써서 가족 한 사람 한 사람을 소개합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:possessives"],
        target: "This is my mother. Her name is Sujin.",
        feedback: fb("사진 속 사람을 소개할 때는 This is…로 시작하고, 이름은 소유격(Her name)으로 말합니다.", "This is my … / Her name is …", "여성은 Her, 남성은 His. 소개받는 사람의 성별로 고르세요.", "This is my uncle. His name is Jaewon.", "이분은 우리 삼촌이에요. 성함은 재원이에요."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:have-has"],
        target: "She has long hair and she's very kind.",
        feedback: fb("외모는 has, 성격은 is로 말합니다. 두 문장을 and로 이어 말해 보세요.", "has + 외모 / is + 성격", "she's는 [쉬즈]로 짧게 이어 말합니다.", "He has glasses and he's really funny.", "그는 안경을 썼고 정말 웃기다."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:have-has"],
        target: "Tell me about your family. How many people are in your family?", promptKo: "가족이 몇 명인지, 누구누구인지 말해 보세요. 예: There are four people in my family. I have one sister.",
        requirements: [
          { pattern: "\\b(people in my family|i have|we have|my family has)\\b", label: "가족 수 또는 I have …" },
          { pattern: "\\b(mother|father|mom|dad|brother|sister|parents|grandmother|grandfather|wife|husband|son|daughter)\\b", label: "가족 어휘" },
        ],
        feedback: fb("가족 수는 'There are + 숫자 + people in my family', 구성원은 'I have…'로 말합니다.", "There are four people in my family.", "'My family is four'는 틀린 표현입니다.", "There are three people in my family: my mom, my dad, and me.", "우리 가족은 엄마, 아빠, 나 세 명이다."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:possessives"],
        target: "Who is this in the photo?", promptKo: "사진 속 사람 한 명을 소개하세요. 이름은 His/Her name is…로 말하세요.",
        requirements: [
          { pattern: "\\b(this is|that's|that is|he's|she's|he is|she is)\\b", label: "This is / He's / She's" },
          { pattern: "\\b(his|her) name\\b", label: "His / Her name is …" },
        ],
        feedback: fb("사람을 가리켜 소개할 때 This is…, 이름은 소유격 + name으로 말합니다.", "This is my … His/Her name is …", "자기 이름을 말할 때만 My name, 다른 사람은 His/Her name입니다.", "That's my cousin. Her name is Jiwoo.", "저 애는 내 사촌이야. 이름은 지우야."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:kind"],
        target: "What is your mother like?", promptKo: "'What is she like?'는 성격을 묻는 질문입니다. 성격 형용사 두 개로 답하세요. 예: She's kind and funny.",
        requirements: [
          { pattern: "\\b(she's|she is|he's|he is)\\b", label: "She's / He's" },
          { pattern: "\\b(kind|funny|quiet|friendly|smart|strict|nice|busy|shy|calm|warm)\\b", label: "성격 형용사" },
        ],
        feedback: fb("What is she like?는 '어떤 사람이야?'(성격)를 묻습니다. 좋아하는 것을 묻는 What does she like?와 다릅니다.", "What is she like? → She's + 형용사", "like 하나 차이로 질문의 뜻이 완전히 달라집니다.", "What's your boss like? — He's strict but fair.", "상사는 어떤 분이야? — 엄격하지만 공정해."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "choose", tags: ["listening", "grammar:possessives"],
        audio: "This is my sister's husband.", options: ["언니", "형부(언니의 남편)", "남동생"], answers: ["형부(언니의 남편)"],
        feedback: fb("my sister's husband = 내 언니(누나)의 남편. 영어는 형부·매형 같은 단어 대신 소유격으로 관계를 설명합니다.", "my sister's husband", "brother-in-law라는 단어도 있지만 소유격 설명이 더 명확합니다.", "This is my brother's wife.", "이쪽은 우리 형(오빠)의 아내예요."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Describing people", titleKo: "사람 묘사 형용사",
    objective: "사람의 외모(tall, young, hair)와 성격(kind, funny, quiet)을 묘사하는 형용사를 바른 짝과 함께 익힙니다.",
    vocabIds: ["tall", "young", "kind", "funny", "quiet", "hair"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:tall"], prompt: "Your friend is 190 cm. He is ___.",
        options: [
          { text: "big", why: "big은 '덩치가 크다'는 뜻으로 키만을 말하지 않습니다." },
          { text: "tall", why: "정답. 키가 큰 것은 tall." },
          { text: "high", why: "high는 산·건물의 높이나 위치에 쓰고, 사람의 키에는 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("사람의 키에는 tall / short를 씁니다.", "tall ↔ short", "산의 높이는 high, 사람의 키는 tall.", "How tall is your father?", "아버지 키가 얼마나 되세요?"),
      },
      {
        id: `${U}-l5-e2`, type: "correct", tags: ["vocab:hair"], sentence: "She has long black hairs.",
        answers: ["She has long black hair"],
        feedback: fb("머리카락 전체는 셀 수 없는 명사라 -s를 붙이지 않습니다.", "hair (셀 수 없음)", "a hair는 '머리카락 한 가닥'입니다: There's a hair in my soup!", "He has short brown hair.", "그는 짧은 갈색 머리다."),
      },
      {
        id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:funny"], prompt: "\"The party was really ___. We danced all night!\"",
        options: [
          { text: "funny", why: "funny는 '웃긴'입니다. 즐거웠다는 뜻에는 fun이 맞습니다." },
          { text: "fun", why: "정답. 즐거운 = fun." },
          { text: "quiet", why: "밤새 춤춘 파티는 조용하지 않았겠죠." },
        ],
        answer: 1,
        feedback: fb("funny는 웃음을 주는 것, fun은 즐거운 경험입니다.", "funny = 웃긴 / fun = 즐거운", "'It was funny'라고 하면 '웃겼다' 또는 '이상했다'로 들릴 수 있습니다.", "My uncle is funny. His jokes are great.", "우리 삼촌은 웃기다. 농담이 최고다."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:kind"], sentence: "Thank you! That's very kind ___ you.",
        answers: ["of"], traps: { to: "kind to는 '~에게 친절하다'입니다: She is kind to me. 감사 표현은 kind of you.", for: "kind for는 쓰지 않습니다." },
        feedback: fb("상대의 행동에 고마움을 표현할 때는 It's (very) kind of you.라고 합니다.", "It's kind of you. / She's kind to me.", "of는 '당신이 한 일이 친절하다', to는 '누구에게 친절한지'.", "It's nice of you to come.", "와 주셔서 고마워요."),
      },
      {
        id: `${U}-l5-e5`, type: "fill", tags: ["vocab:young"], sentence: "Minji is my ___ sister. She's ten.",
        answers: ["younger", "little"], traps: { young: "동생은 비교급 younger(더 어린)를 씁니다.", small: "small sister는 '몸집이 작은 자매'로 들립니다." },
        feedback: fb("동생은 younger brother/sister, 손위 형제는 older brother/sister입니다.", "younger / older + brother / sister", "구어에서는 little sister, big brother도 자주 씁니다.", "My older brother lives in Seoul.", "우리 형은 서울에 산다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:quiet"], ko: "그는 조용하지만 아주 다정하다.",
        words: ["He's", "quiet", "but", "he's", "very", "kind"], answers: ["He's quiet but he's very kind"],
        feedback: fb("서로 대조되는 두 성격을 but으로 연결하면 묘사가 풍부해집니다.", "형용사 + but + 형용사", "quiet(조용한)와 quite(꽤)의 철자를 혼동하지 마세요.", "She's shy but very funny.", "그녀는 수줍음이 많지만 아주 웃기다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:young"], source: "우리 엄마는 나이에 비해 젊어 보이세요.",
        answers: ["My mom looks young for her age", "My mother looks young for her age"],
        feedback: fb("'~해 보이다'는 look + 형용사, '나이에 비해'는 for her age입니다.", "look + 형용사 / for one's age", "look 뒤에는 부사가 아니라 형용사: looks youngly ✗.", "He looks tired today.", "그는 오늘 피곤해 보인다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Possessives: my, his, 's", titleKo: "소유격",
    objective: "my/his/her/their 같은 소유격과 명사 + 's를 써서 '누구의' 것인지 정확히 말하고, his와 her를 소유하는 사람에 맞춰 고릅니다.",
    grammarTopicId: "possessives",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:possessives"], prompt: "Junho loves ___ grandmother.",
        options: [
          { text: "her", why: "소유하는 사람은 Junho(남성)입니다. 할머니가 여성이라고 her를 쓰지 않습니다." },
          { text: "his", why: "정답. 소유하는 사람(Junho)이 남성이므로 his." },
          { text: "their", why: "their는 여러 사람의 것을 말합니다." },
        ],
        answer: 1,
        feedback: fb("소유격은 소유되는 대상(grandmother)이 아니라 소유하는 사람(Junho)의 성별에 맞춥니다.", "남성의 → his / 여성의 → her", "'누구의?'라고 스스로 묻고 그 사람을 보세요.", "Yuna called her father.", "유나는 아빠에게 전화했다."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:possessives"], sentence: "This is ___ (Jisoo) bag.",
        answers: ["Jisoo's"], traps: { Jisoo: "소유를 나타내려면 's가 필요합니다.", "Jisoos": "아포스트로피(')를 빠뜨리면 복수형처럼 보입니다." },
        feedback: fb("사람 이름에 's를 붙여 '~의'를 만듭니다.", "이름 + 's", "아포스트로피 위치: Jisoo's (이름 바로 뒤).", "Is this Daniel's phone?", "이거 다니엘 폰이야?"),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:possessives"], sentence: "The cat is eating it's food.",
        answers: ["The cat is eating its food"],
        feedback: fb("it's는 it is의 줄임말입니다. '그것의'는 아포스트로피 없는 its입니다.", "its = 그것의 / it's = it is", "it's를 it is로 바꿔 읽어 보세요. 말이 안 되면 its입니다.", "The company changed its name.", "그 회사는 이름을 바꿨다."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:possessives"], prompt: "Choose the correct sentence.",
        options: [
          { text: "Our neighbours' dog is very loud.", why: "정답. 이웃이 여러 명이면 neighbours + '." },
          { text: "Our neighbours's dog is very loud.", why: "-s로 끝나는 복수 명사에는 '만 붙입니다." },
          { text: "Our neighbours dog is very loud.", why: "아포스트로피가 없으면 소유격이 아니라 그냥 복수형이 됩니다." },
        ],
        answer: 0,
        feedback: fb("-s로 끝나는 복수 명사의 소유격은 아포스트로피만 붙입니다(s').", "복수 -s + '", "children처럼 -s로 끝나지 않는 복수는 's: the children's room.", "The students' books are on the table.", "학생들의 책이 탁자 위에 있다."),
      },
      {
        id: `${U}-l6-e5`, type: "fill", tags: ["grammar:possessives"], sentence: "My parents live in Jeonju. ___ house is near Hanok Village.",
        answers: ["Their"], traps: { There: "There는 '거기에'라는 뜻입니다. 소유격은 Their.", "They're": "They're는 They are의 줄임말입니다." },
        feedback: fb("they의 소유격은 their입니다. their / there / they're는 발음이 같아 철자 실수가 많습니다.", "they → their", "They're를 They are로 바꿔 읽었을 때 말이 되면 They're, '그들의'이면 Their.", "Their kids are very polite.", "그 집 아이들은 아주 예의 바르다."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:possessives"], ko: "우리 언니의 남편은 요리사예요.",
        words: ["My", "sister's", "husband", "is", "a", "cook"], answers: ["My sister's husband is a cook"],
        feedback: fb("'우리 언니의 남편'처럼 소유를 두 번 연결할 때도 My sister's + 명사 순서입니다.", "My + 명사's + 명사", "한국어와 어순이 같아서 그대로 옮기면 됩니다.", "My friend's mother is a doctor.", "내 친구의 어머니는 의사다."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:possessives"], source: "그의 여동생 이름은 하나예요.",
        answers: ["His sister's name is Hana", "His younger sister's name is Hana", "His little sister's name is Hana"],
        feedback: fb("His sister(그의 여동생) + 's + name. 소유가 두 번 이어집니다.", "His sister's name", "'그의'(His)는 소유하는 사람(남성)에 맞춥니다.", "Her brother's name is Tae.", "그녀의 오빠 이름은 태예요."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 2, passAccuracy: 0.6,
    title: "Reading: a family tree", titleKo: "읽기: 가계도",
    objective: "가족을 소개하는 글을 읽고 누가 누구인지, 직업·외모·성격 정보를 연결합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: FAMILY_TREE, question: "What is Yuna's father's job?",
        options: [
          { text: "He is a nurse.", why: "간호사는 어머니(Eunji)입니다." },
          { text: "He is a bus driver.", why: "정답: 'He is a bus driver, and he is very funny.'" },
          { text: "He is a gardener.", why: "정원은 할머니가 가꾸는 것입니다." },
        ],
        answer: 1,
        feedback: fb("'My father's name is Daesung. He is a bus driver.'에서 He는 앞 문장의 father를 가리킵니다.", "대명사 He = 앞에 나온 남성", "He, She, His, Her가 누구를 가리키는지 바로 앞 문장에서 찾으세요.", "My mother is a nurse. She works at night.", "우리 엄마는 간호사다. 밤에 일하신다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:have-has"], passage: FAMILY_TREE, question: "Who has short hair and glasses?",
        options: [
          { text: "Yuna's mother", why: "정답: 'My mother, Eunji… She has short hair and glasses.'" },
          { text: "Yuna's grandmother", why: "할머니에 대해서는 정원 이야기만 나옵니다." },
          { text: "Yuna's brother", why: "남동생은 조용하고 다정하다는 성격 정보만 있습니다." },
        ],
        answer: 0,
        feedback: fb("외모 정보는 has + 특징으로 나옵니다. She가 바로 앞 문장의 mother를 가리킵니다.", "She has short hair.", "질문의 표현(short hair and glasses)을 본문에서 그대로 찾아보세요.", "My dad has grey hair.", "우리 아빠는 머리가 희끗하시다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: FAMILY_TREE, question: "Why doesn't Yuna see her cousins often?",
        options: [
          { text: "Because they are quiet.", why: "quiet는 남동생 Minjun의 성격입니다." },
          { text: "Because they live in Canada.", why: "정답: 'My aunt and uncle live in Canada, so I don't see my cousins often.'" },
          { text: "Because they are busy at school.", why: "바쁘다는 말은 없습니다. so 앞의 live in Canada가 자주 못 보는 이유입니다." },
        ],
        answer: 1,
        feedback: fb("so 앞이 원인, 뒤가 결과입니다: 이모·삼촌이 캐나다에 산다 → 사촌을 자주 못 본다.", "원인, so 결과", "Why 질문에는 because뿐 아니라 so 앞부분도 답이 될 수 있습니다.", "It was late, so we took a taxi.", "늦어서 택시를 탔다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:possessives"], passage: FAMILY_TREE, question: "Which sentence is TRUE?",
        options: [
          { text: "Minjun is loud and funny.", why: "본문은 Minjun이 조용하다(quiet)고 말합니다. funny는 아버지의 성격입니다." },
          { text: "Yuna's grandparents live in Canada.", why: "캐나다에 사는 사람은 이모와 삼촌입니다." },
          { text: "Yuna's grandparents live with her family.", why: "정답: 'My grandparents live with us.'" },
        ],
        answer: 2,
        feedback: fb("live with us는 '우리와 함께 산다'는 뜻입니다.", "live with + 사람", "TRUE 문제는 선택지마다 근거 문장을 찾아 확인하세요.", "I live with two roommates.", "나는 룸메이트 두 명과 산다."),
      },
      {
        id: `${U}-l7-e5`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:have-has"], source: "My grandmother has a little garden on the roof.",
        answers: ["우리 할머니는 옥상에 작은 정원이 있다", "할머니는 옥상에 작은 정원을 가지고 계신다", "우리 할머니는 옥상에 작은 텃밭이 있으시다", "할머니는 옥상에 작은 정원이 있으시다"],
        feedback: fb("has는 '가지고 있다'지만 한국어로는 '~이 있다'가 자연스럽습니다. on the roof는 '옥상에'.", "have = ~이 있다", "번역할 때는 영어 구조보다 자연스러운 한국어를 우선하세요.", "Our school has a big library.", "우리 학교에는 큰 도서관이 있다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 2, passAccuracy: 0.6,
    title: "Listening: who is who?", titleKo: "듣기: 누가 누구일까",
    objective: "가족과 사람을 묘사하는 문장을 듣고 외모·관계 정보를 정확히 받아 적고 고릅니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "vocab:hair"],
        audio: "My dad is the man with grey hair.", options: ["The man with black hair", "The man with grey hair", "The man with glasses"], answers: ["The man with grey hair"],
        feedback: fb("'the man with + 특징'은 여러 사람 중 한 명을 가리킬 때 씁니다.", "the man / woman with + 특징", "사진이나 모임에서 사람을 찾을 때 아주 유용한 표현입니다.", "My sister is the girl with the red bag.", "내 여동생은 빨간 가방을 든 여자아이야."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "grammar:have-has"],
        audio: "She has two daughters and a son.", answers: ["She has two daughters and a son"],
        feedback: fb("daughters의 gh는 발음하지 않아 [도터즈]로 들립니다. 복수 -s도 놓치지 마세요.", "daughter /ˈdɔːtər/", "two 뒤에는 복수 명사가 온다는 문법 지식으로 -s를 확인하세요.", "They have one son.", "그들은 아들이 한 명 있다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:possessives"],
        audio: "That's my brother's wife, Grace.", options: ["Grace is the speaker's sister.", "Grace is married to the speaker's brother.", "Grace is the speaker's wife."], answers: ["Grace is married to the speaker's brother."],
        feedback: fb("my brother's wife = 오빠(형)의 아내. 소유격 's를 들으면 관계를 한 단계 더 연결해야 합니다.", "my brother's wife", "'s는 아주 짧은 /z/ 소리라 집중해서 들어야 합니다.", "That's my wife's sister.", "저분은 제 아내의 언니예요."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:tall"],
        audio: "He's tall and he has a beard.", answers: ["He's tall and he has a beard", "He is tall and he has a beard"],
        feedback: fb("He's(=He is)와 he has가 한 문장에 함께 나옵니다. 's가 is인지 has인지는 뒤에 오는 말로 구별합니다.", "He's tall (is) / he has a beard", "He's + 형용사 = is, He's + 과거분사(He's got) = has.", "She's short and she has curly hair.", "그녀는 키가 작고 곱슬머리다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:have-has"],
        audio: "Do you have any brothers or sisters? No, I don't. I'm an only child.", options: ["The speaker has one brother.", "The speaker has no siblings.", "The speaker has two sisters."], answers: ["The speaker has no siblings."],
        feedback: fb("No, I don't 뒤의 an only child(외동)가 결정적인 단서입니다.", "an only child = 형제자매 없음", "짧은 대답 뒤 덧붙인 정보까지 들어야 정답이 확실해집니다.", "Do you have any pets? — No, I don't.", "반려동물 있어? — 아니, 없어."),
      },
      {
        id: `${U}-l8-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:possessives"],
        audio: "Their son is very quiet.", answers: ["Their son is very quiet"],
        feedback: fb("their는 there, they're와 발음이 같습니다. 뒤에 명사(son)가 오므로 소유격 Their입니다.", "their + 명사", "같은 소리 단어는 뒤에 무엇이 오는지로 철자를 정하세요.", "Their daughter is a doctor.", "그 집 딸은 의사다."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 2, passAccuracy: 0.5,
    title: "Writing: my family", titleKo: "쓰기: 우리 가족",
    objective: "가족 소개 글을 have/has, 소유격, 외모·성격 형용사를 써서 5~6문장으로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "correct", tags: ["writing", "grammar:have-has"], sentence: "My family is four people.",
        answers: ["There are four people in my family", "My family has four people", "We are a family of four"],
        feedback: fb("'우리 가족은 네 명이다'는 There are four people in my family.가 가장 자연스럽습니다.", "There are + 수 + people in my family.", "한국어를 그대로 옮긴 My family is four는 영어에서 뜻이 통하지 않습니다.", "There are five people in my family.", "우리 가족은 다섯 명이다."),
      },
      {
        id: `${U}-l9-e2`, type: "order", tags: ["writing", "grammar:possessives"], ko: "아버지의 이름은 성호이고 은행에서 일하세요.",
        words: ["My", "father's", "name", "is", "Sungho", "and", "he", "works", "at", "a", "bank"], answers: ["My father's name is Sungho and he works at a bank"],
        feedback: fb("소유격(My father's name)으로 이름을 말하고, he로 받아 직업을 이어 씁니다.", "My father's name is … and he …", "두 번째 절의 주어를 he로 바꾸면 반복을 피할 수 있습니다.", "My mother's name is Mira and she teaches math.", "엄마 이름은 미라이고 수학을 가르치신다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:have-has", "grammar:possessives"],
        prompt: "Write about your family in 5–6 sentences.",
        promptKo: "가족 소개 글을 5~6문장으로 쓰세요. 가족 수, 두 사람 이상의 이름(소유격 사용), 외모나 성격을 넣으세요.",
        minWords: 35,
        requirements: [
          { pattern: "\\b(people in my family|i have|we are a family)\\b", label: "가족 수 / I have …" },
          { pattern: "\\b(his|her|my \\w+'s) name\\b", label: "소유격 + name (His name / My dad's name)" },
          { pattern: "\\b(he|she) has\\b", label: "He/She has … (외모·소유)" },
          { pattern: "\\b(kind|funny|quiet|friendly|smart|strict|shy|busy|tall|short|young)\\b", label: "묘사 형용사" },
        ],
        sample: "There are four people in my family. My father's name is Sungho. He works at a bank and he is very funny. My mother is a teacher. She has short hair and she is kind. I have one younger brother. His name is Dohyun, and he is quiet.",
        feedback: fb("가족 소개는 가족 수 → 한 사람씩(이름, 직업, 외모, 성격) 순서로 쓰면 깔끔합니다.", "There are … / His name is … / She has …", "he/she, his/her가 맞게 짝지어졌는지 마지막에 꼭 확인하세요.", "My grandfather is seventy, but he is very active.", "우리 할아버지는 일흔이시지만 아주 활동적이시다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 3 exam", titleKo: "3단원 시험",
    objective: "가족 어휘, have/has, 소유격, 사람 묘사, /v/·/b/ 발음을 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:have-has"], sentence: "Our teacher ___ three cats.",
        answers: ["has"], traps: { have: "Our teacher는 3인칭 단수입니다." },
        feedback: fb("3인칭 단수 주어 → has.", "he / she / it + has", "주어가 길어도 '한 사람'이면 has.", "My best friend has a twin sister.", "내 단짝은 쌍둥이 언니가 있다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:possessives"], prompt: "Sora is talking to ___ grandfather on the phone.",
        options: [
          { text: "his", why: "Sora는 여성 이름입니다." },
          { text: "her", why: "정답. 소유하는 사람(Sora)이 여성이므로 her." },
          { text: "its", why: "its는 사물·동물에 씁니다." },
        ],
        answer: 1,
        feedback: fb("소유격은 소유하는 사람의 성별로 정합니다.", "Sora → her", "grandfather(남성)에 맞춰 his를 고르지 않도록 주의하세요.", "Tom is visiting his aunt.", "톰은 이모 댁을 방문 중이다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:have-has"], sentence: "Do she have any children?",
        answers: ["Does she have any children"],
        feedback: fb("3인칭 단수 주어 의문문은 Does로 시작하고 동사는 원형 have.", "Does + she + have?", "Do/Does는 주어를 보고 고릅니다.", "Does he have a car?", "그는 차가 있어?"),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:cousin"], sentence: "My aunt's son is my ___.",
        answers: ["cousin"], traps: { nephew: "nephew는 형제자매의 아들(조카)입니다.", brother: "brother는 같은 부모의 아들입니다." },
        feedback: fb("이모·고모·삼촌의 자녀는 모두 cousin입니다.", "aunt's / uncle's child = cousin", "영어는 사촌의 성별을 구별하지 않습니다.", "My cousin lives in Australia.", "내 사촌은 호주에 산다."),
      },
      {
        id: `${U}-ex-e5`, type: "correct", tags: ["vocab:hair", "grammar:have-has"], sentence: "My brother have short hairs.",
        answers: ["My brother has short hair"],
        feedback: fb("실수가 두 개: 3인칭 단수 → has, hair는 셀 수 없는 명사 → -s 없음.", "has + short hair", "한 문장에 실수가 여러 개일 수 있으니 단어마다 확인하세요.", "My sister has curly hair.", "여동생은 곱슬머리다."),
      },
      {
        id: `${U}-ex-e6`, type: "mcq", tags: ["vocab:funny"], prompt: "\"What's your dad like?\" — \"___\"",
        options: [
          { text: "He likes golf.", why: "그것은 What does he like?(뭘 좋아해?)에 대한 대답입니다." },
          { text: "He's funny and kind.", why: "정답. What is he like?는 성격을 묻습니다." },
          { text: "He's fifty.", why: "나이는 How old is he?에 대한 대답입니다." },
        ],
        answer: 1,
        feedback: fb("What is he like?는 '어떤 사람이야?'라는 뜻으로 성격이나 특징을 묻습니다.", "What is … like? → 성격/특징", "like가 동사(좋아하다)가 아니라 전치사(~ 같은)로 쓰였습니다.", "What's the weather like? — It's sunny.", "날씨 어때? — 화창해."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["pron:v-b", "listening"],
        audio: "vote", options: ["boat", "vote"], answers: ["vote"],
        feedback: fb("vote의 /v/는 입술이 붙지 않고 떨리며 시작합니다. boat의 /b/는 입술이 터집니다.", "vote /voʊt/ vs boat /boʊt/", "자음의 시작 방식(흐름 vs 터짐)에 집중하세요.", "Did you vote yesterday?", "어제 투표했어?"),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: FAMILY_TREE, question: "How old is Minjun?",
        options: [
          { text: "Ten", why: "본문은 twelve(12)라고 말합니다." },
          { text: "Twelve", why: "정답: 'His name is Minjun, and he is twelve.'" },
          { text: "Twenty", why: "twenty가 아니라 twelve입니다." },
        ],
        answer: 1,
        feedback: fb("나이는 'be + 숫자'로 말합니다. 'he is twelve'에서 years old가 생략되었습니다.", "He is twelve (years old).", "나이를 말할 때 have를 쓰지 않습니다: He has twelve ✗.", "My son is seven.", "우리 아들은 일곱 살이다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:v-b", "speaking"],
        target: "We have seven very busy cousins.",
        feedback: fb("have, seven, very의 /v/와 busy의 /b/를 구별하세요. /v/에서 입술이 닿지 않아야 합니다.", "/v/ have, seven, very · /b/ busy", "seven의 v는 [세븐]이 아니라 [세v은]처럼 윗니를 아랫입술에 댑니다.", "I live with my brother.", "나는 남동생과 산다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:possessives", "grammar:have-has"], source: "제 친구의 남동생은 키가 아주 커요.",
        answers: ["My friend's brother is very tall", "My friend's younger brother is very tall", "My friend's little brother is very tall"],
        feedback: fb("My friend's + brother, 키가 큰 것은 tall(형용사)이므로 be동사와 함께 씁니다.", "My friend's brother is tall.", "키가 '크다'를 has big height처럼 말하지 않습니다.", "My cousin's husband is very tall.", "내 사촌의 남편은 키가 아주 크다."),
      },
    ],
  },
];
