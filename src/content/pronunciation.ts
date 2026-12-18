import type { PronunciationTopic } from "./types";

export const pronunciationTopics: PronunciationTopic[] = [
  {
    id: "r-vs-l",
    level: "A1",
    title: "/r/ and /l/",
    titleKo: "/r/ 과 /l/ 구별하기",
    sounds: [
      { symbol: "/r/", label: "red, right, very" },
      { symbol: "/l/", label: "led, light, belly" },
    ],
    mouth:
      "/l/은 혀끝을 윗니 바로 뒤의 잇몸(치경)에 확실히 붙이고, 혀의 양옆으로 공기를 흘려보내며 소리를 냅니다. 소리를 내는 동안 혀끝이 계속 붙어 있어야 합니다. /r/은 혀끝이 입천장 어디에도 닿지 않습니다. 혀 전체를 뒤로 살짝 당기고 혀끝을 약간 말아 올리거나 혀의 뒷부분을 높인 상태에서, 입술을 조금 둥글게 내밀며 소리를 냅니다. '우'를 살짝 섞는다는 느낌으로 시작하면 쉽습니다.",
    voicing: "/r/과 /l/은 둘 다 유성음입니다. 목에 손을 대면 성대의 떨림이 느껴져야 합니다.",
    koreanDifficulty:
      "한국어의 'ㄹ'은 위치에 따라 [l]처럼(달), 또는 혀를 한 번 튕기는 [ɾ]처럼(나라) 소리 나며, 영어의 /r/과 /l/을 구별하지 않습니다. 그래서 rice와 lice, right와 light가 똑같이 들리거나 발음되기 쉽습니다. 특히 단어 첫소리 /r/을 'ㄹ'처럼 혀를 튕겨 발음하는 경우가 많은데, 영어의 /r/은 혀가 아무 데도 닿지 않는다는 것이 핵심입니다. 반대로 단어 첫 /l/은 혀를 붙인 채 조금 길게 시작하면 '을라이트'처럼 또렷해집니다.",
    stress: "rely /rɪˈlaɪ/, really /ˈrɪəli/처럼 강세 음절의 /r/·/l/은 더 길고 분명하게 발음합니다.",
    linking: "앞 단어가 자음으로 끝나고 뒤 단어가 /r/·/l/로 시작하면 이어서 발음합니다: tell Rachel → [tel‿ˈreɪtʃəl].",
    intonation: "단어 구별 연습을 할 때는 두 단어를 같은 높이로 말하며 자음 차이에만 집중하세요: 'right ↘ … light ↘'.",
    examples: [
      { word: "right", ipa: "/raɪt/", ko: "오른쪽, 옳은" },
      { word: "light", ipa: "/laɪt/", ko: "빛, 가벼운" },
      { word: "rice", ipa: "/raɪs/", ko: "쌀, 밥" },
      { word: "lice", ipa: "/laɪs/", ko: "이 (곤충, 복수)" },
      { word: "road", ipa: "/roʊd/", ko: "길" },
      { word: "load", ipa: "/loʊd/", ko: "짐; 싣다" },
      { word: "pray", ipa: "/preɪ/", ko: "기도하다" },
      { word: "play", ipa: "/pleɪ/", ko: "놀다, 연주하다" },
      { word: "correct", ipa: "/kəˈrekt/", ko: "옳은" },
      { word: "collect", ipa: "/kəˈlekt/", ko: "모으다" },
      { word: "really", ipa: "/ˈrɪəli/", ko: "정말로" },
      { word: "world", ipa: "/wɜːrld/", ko: "세계" },
    ],
  },
  {
    id: "f-vs-p",
    level: "A1",
    title: "/f/ and /p/",
    titleKo: "/f/ 와 /p/ 구별하기",
    sounds: [
      { symbol: "/f/", label: "fan, coffee, laugh" },
      { symbol: "/p/", label: "pan, copy, cup" },
      { symbol: "/v/", label: "van, very, live" },
    ],
    mouth:
      "/f/는 윗니를 아랫입술 안쪽에 가볍게 대고, 그 좁은 틈으로 바람을 길게 내보내는 소리입니다. 입술을 닫지 않는다는 점이 중요합니다. /p/는 두 입술을 완전히 닫았다가 공기를 터뜨리며 내는 소리로, 단어 첫머리에서는 강한 바람(기식)이 함께 나옵니다. /v/는 /f/와 입 모양이 같지만 성대를 울립니다.",
    voicing: "/f/와 /p/는 무성음, /v/는 유성음입니다. fan과 van을 번갈아 말하며 목의 떨림 차이를 느껴 보세요.",
    koreanDifficulty:
      "한국어에는 /f/와 /v/ 소리가 없어서 coffee를 '커피(ㅍ)', very를 '베리(ㅂ)'처럼 발음하기 쉽습니다. 그러면 fan과 pan, fork와 pork가 같은 단어로 들립니다. 'ㅍ'은 두 입술이 닿는 소리이고 /f/는 윗니와 아랫입술이 닿는 소리라는 점을 거울을 보며 확인하세요. /f/는 터뜨리지 않고 바람이 끊기지 않고 길게 이어지는 소리이므로 'fffff'처럼 늘려 연습하면 효과적입니다.",
    stress: "강세가 있는 음절의 /p/는 기식이 강합니다: pen [pʰen]. 강세 없는 음절이나 s 뒤에서는 약해집니다: spend.",
    linking: "자음 + 모음은 이어서 발음합니다: laugh at → [læf‿æt], stop it → [stɑp‿ɪt].",
    intonation: "'Coffee or pop?' 같은 선택 의문문은 첫 항목에서 올리고 ↗, 마지막에서 내립니다 ↘.",
    examples: [
      { word: "fan", ipa: "/fæn/", ko: "선풍기, 팬" },
      { word: "pan", ipa: "/pæn/", ko: "냄비, 팬" },
      { word: "fork", ipa: "/fɔːrk/", ko: "포크" },
      { word: "pork", ipa: "/pɔːrk/", ko: "돼지고기" },
      { word: "coffee", ipa: "/ˈkɔːfi/", ko: "커피" },
      { word: "copy", ipa: "/ˈkɑːpi/", ko: "복사하다" },
      { word: "fine", ipa: "/faɪn/", ko: "좋은, 괜찮은" },
      { word: "pine", ipa: "/paɪn/", ko: "소나무" },
      { word: "very", ipa: "/ˈveri/", ko: "매우" },
      { word: "berry", ipa: "/ˈberi/", ko: "베리, 산딸기류" },
      { word: "laugh", ipa: "/læf/", ko: "웃다" },
      { word: "phone", ipa: "/foʊn/", ko: "전화" },
    ],
  },
  {
    id: "th-sounds",
    level: "B1",
    title: "/θ/ and /ð/ (th)",
    titleKo: "th 소리 /θ/ 와 /ð/",
    sounds: [
      { symbol: "/θ/", label: "think, three, month (무성)" },
      { symbol: "/ð/", label: "this, mother, breathe (유성)" },
    ],
    mouth:
      "혀끝을 윗니와 아랫니 사이로 살짝 내밀거나 윗니 뒷면에 가볍게 댄 뒤, 그 틈으로 바람을 내보냅니다. 혀를 깨물 필요는 없으며, 혀끝이 이 사이에 '살짝 보이는' 정도면 충분합니다. 바람이 끊기지 않고 이어지는 마찰음입니다.",
    voicing:
      "/θ/(think)는 바람만 나가는 무성음, /ð/(this)는 같은 입 모양에서 성대를 울리는 유성음입니다. the, this, that, they 같은 기능어는 거의 항상 /ð/입니다.",
    koreanDifficulty:
      "한국어에는 혀를 이 사이에 두는 소리가 없어서 think를 '씽크'(/s/), this를 '디스'(/d/)처럼 발음하기 쉽습니다. 그러면 think와 sink, thank와 sank, they와 day가 같은 소리로 들립니다. 처음에는 거울을 보면서 혀끝이 이 사이에 보이는지 확인하고, 천천히 'th-th-think'처럼 연습한 뒤 속도를 높이세요. 대화 속도에서는 혀가 이 뒤에 살짝 닿는 정도로도 충분히 자연스럽습니다.",
    stress: "강세 음절의 th는 분명하게: ˈthirteen 대 thirˈteen(13)처럼 강세 위치에 따라 숫자가 구별됩니다(thirty /ˈθɜːrti/ vs thirteen /ˌθɜːrˈtiːn/).",
    linking: "in the, on the처럼 /n/ 뒤의 /ð/는 혀 위치가 비슷해 거의 이어 붙습니다: in the morning [ɪn‿ðə].",
    intonation: "'Thank you ↘'는 끝을 내리면 진심 어린 감사, 'Thank you ↗'는 가벼운 감사나 대화를 이어갈 때 씁니다.",
    examples: [
      { word: "think", ipa: "/θɪŋk/", ko: "생각하다" },
      { word: "sink", ipa: "/sɪŋk/", ko: "싱크대; 가라앉다" },
      { word: "three", ipa: "/θriː/", ko: "셋" },
      { word: "free", ipa: "/friː/", ko: "자유로운, 무료의" },
      { word: "month", ipa: "/mʌnθ/", ko: "달, 월" },
      { word: "this", ipa: "/ðɪs/", ko: "이것" },
      { word: "they", ipa: "/ðeɪ/", ko: "그들" },
      { word: "day", ipa: "/deɪ/", ko: "날, 하루" },
      { word: "mother", ipa: "/ˈmʌðər/", ko: "어머니" },
      { word: "breathe", ipa: "/briːð/", ko: "숨 쉬다" },
      { word: "breath", ipa: "/breθ/", ko: "숨, 호흡" },
      { word: "although", ipa: "/ɔːlˈðoʊ/", ko: "비록 ~이지만" },
    ],
  },
];

export const pronunciationById = Object.fromEntries(pronunciationTopics.map((p) => [p.id, p]));
