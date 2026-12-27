import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b1-u12";

const REVIEW =
  "Customer review: Harbour View Hotel, Busan ★★★☆☆\nI stayed at the Harbour View Hotel for three nights last month with my husband. The location is excellent: it's a five-minute walk from Haeundae Beach, and the facilities, including the rooftop pool, are modern and clean.\nUnfortunately, our stay did not start well. Although I had made a reservation for a sea-view room, we were given a small room facing the car park. When I went down to reception, I asked the receptionist if she could check our booking. She was very polite and apologized, but she said there were no sea-view rooms available that night.\nThe next morning, the manager called our room. He asked whether we would mind moving to the eighth floor, and he upgraded us to a suite at no extra cost. He also gave us free breakfast for the rest of our stay.\nThe only other problem was the hairdryer, which was faulty. Housekeeping replaced it within ten minutes.\nOverall, the staff handled our complaint very professionally. I would recommend this hotel, but I would also suggest that guests check their room type when they check in.";

export const b1Unit12: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Services and complaints", titleKo: "서비스와 불만 어휘",
    objective: "물건이나 서비스에 문제가 있을 때 쓰는 단어(refund, receipt, faulty, complaint, replace, damaged)를 익힙니다.",
    vocabIds: ["refund", "receipt", "faulty", "complaint", "replace", "damaged"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:refund"], prompt: "This jacket doesn't fit. Could I get a ___, please?",
        options: [
          { text: "refund", why: "정답. 돈을 돌려받는 것." },
          { text: "receipt", why: "receipt는 영수증입니다." },
          { text: "complaint", why: "complaint는 불만 제기입니다." },
        ],
        answer: 0,
        feedback: fb("get a refund = 환불받다.", "Could I get a refund?", "a full refund = 전액 환불.", "I'd like a refund.", "환불해 주세요."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:receipt"], sentence: "You can't return it without the ___.",
        answers: ["receipt"], traps: { recipe: "recipe는 요리법입니다.", bill: "bill은 식당 계산서. 반품에는 receipt." },
        feedback: fb("receipt = 영수증 (p 묵음).", "without the receipt", "[리시트].", "Can I have a receipt?", "영수증 주시겠어요?"),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:replace"], sentence: "The screen was broken, so the shop ___ the phone for free.",
        answers: ["replaced", "fixed", "repaired"], traps: { replace: "과거 이야기.", refund: "환불은 돈을 돌려주는 것이고, 폰을 바꿔 준 것은 replaced." },
        feedback: fb("replace = 교체하다.", "replaced the phone", "replacement = 교체품.", "They replaced the battery.", "배터리를 교체해 줬다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:complaint"], sentence: "I want to make a complain about the service.",
        answers: ["I want to make a complaint about the service", "I'd like to make a complaint about the service", "I would like to make a complaint about the service"],
        feedback: fb("명사 complaint.", "make a complaint about …", "동사 complain.", "I'd like to complain about the room.", "방에 대해 항의하고 싶어요."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:faulty"], prompt: "The new kettle doesn't work. It's ___.",
        options: [
          { text: "faulty", why: "정답. 결함이 있는." },
          { text: "damaged", why: "damaged는 외부 충격으로 파손된 것에 가깝습니다." },
          { text: "available", why: "이용 가능한이라는 뜻입니다." },
        ],
        answer: 0,
        feedback: fb("faulty = 불량, 결함 있는.", "It's faulty.", "fault = 결함, 잘못.", "The plug is faulty.", "플러그에 결함이 있다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:damaged"], ko: "상자가 파손된 채로 도착했다.",
        words: ["The", "box", "arrived", "damaged"], answers: ["The box arrived damaged"],
        feedback: fb("arrive + 형용사 = ~한 상태로 도착하다.", "The box arrived damaged.", "damage(명사)는 셀 수 없음.", "My order arrived late.", "주문한 게 늦게 도착했다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:refund", "vocab:faulty"], source: "이 충전기가 불량이에요. 환불받을 수 있을까요?",
        answers: ["This charger is faulty. Could I get a refund", "This charger is faulty. Can I get a refund", "This charger is faulty. Could I have a refund", "This charger is faulty. Can I have a refund", "This charger is faulty, could I get a refund", "This charger is faulty. Is it possible to get a refund", "This charger is faulty. Could I get my money back"],
        feedback: fb("faulty + Could I get a refund?", "This charger is faulty. Could I get a refund?", "Could I = 정중한 요청.", "It's faulty. Can I exchange it?", "불량이에요. 교환할 수 있나요?"),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Indirect questions", titleKo: "간접 의문문",
    objective: "Could you tell me / Do you know / I was wondering 뒤에 평서문 어순의 질문을 붙여 정중하게 묻습니다.",
    grammarTopicId: "indirect-questions",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:indirect-questions"], prompt: "Could you tell me where ___?",
        options: [
          { text: "is the lift", why: "간접 의문문은 평서문 어순." },
          { text: "the lift is", why: "정답." },
          { text: "does the lift", why: "does를 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("의문사 + 주어 + 동사.", "Could you tell me where the lift is?", "is가 뒤로.", "Do you know where the toilet is?", "화장실이 어디 있는지 아세요?"),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:indirect-questions"], sentence: "Do you know ___ the museum is open on Mondays?",
        answers: ["if", "whether"], traps: { that: "Yes/No 질문은 if / whether.", is: "평서문 어순으로 바뀌므로 if가 필요합니다." },
        feedback: fb("Yes/No → if / whether.", "Do you know if the museum is open?", "if를 빠뜨리지 마세요.", "Do you know if he's coming?", "그가 오는지 알아?"),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:indirect-questions"], sentence: "Do you know what time does the last bus leave?",
        answers: ["Do you know what time the last bus leaves"],
        feedback: fb("does 삭제, leave → leaves.", "what time the last bus leaves", "3인칭 단수 -s 주의.", "Do you know when the film starts?", "영화가 언제 시작하는지 아세요?"),
      },
      {
        id: `${U}-l2-e4`, type: "correct", tags: ["grammar:indirect-questions"], sentence: "I wonder why is she so angry.",
        answers: ["I wonder why she is so angry", "I wonder why she's so angry"],
        feedback: fb("I wonder + 평서문 어순.", "I wonder why she's so angry.", "마침표로 끝납니다.", "I wonder where he went.", "그가 어디 갔는지 궁금하다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:indirect-questions"], instruction: "Make it more polite. Start with 'Could you tell me'.", source: "How much does this bag cost?",
        answers: ["Could you tell me how much this bag costs"],
        feedback: fb("does 삭제, cost → costs.", "Could you tell me how much this bag costs?", "가게에서 유용.", "Could you tell me how much it is?", "얼마인지 알려주시겠어요?"),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:indirect-questions"], ko: "혹시 저를 도와주실 수 있을까 해서요.",
        words: ["I", "was", "wondering", "if", "you", "could", "help", "me"], answers: ["I was wondering if you could help me"],
        feedback: fb("I was wondering if + 주어 + could.", "I was wondering if you could help me.", "가장 정중한 부탁.", "I was wondering if I could leave early.", "혹시 일찍 가도 될까 해서요."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:indirect-questions"], source: "조식이 포함되어 있는지 알려주시겠어요?",
        answers: ["Could you tell me if breakfast is included", "Could you tell me whether breakfast is included", "Can you tell me if breakfast is included", "Could you tell me if the breakfast is included", "Do you know if breakfast is included"],
        feedback: fb("Yes/No 질문 → if + 평서문.", "Could you tell me if breakfast is included?", "is included = 포함되다.", "Could you tell me if parking is free?", "주차가 무료인지 알려주시겠어요?"),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 3, passAccuracy: 0.6,
    title: "Pronunciation: polite fall-rise", titleKo: "발음: 정중한 억양",
    objective: "Could you [쿠쥬], Would you [우쥬]를 부드럽게 연결하고, 내림-올림 억양으로 요청과 거절을 정중하게 말합니다.",
    pronunciationId: "fall-rise-tone",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:fall-rise-tone"], prompt: "How is 'Could you' usually pronounced in fast speech?",
        options: [
          { text: "[쿠드 유]", why: "또박또박 끊으면 딱딱하게 들립니다." },
          { text: "[쿠쥬]", why: "정답. d + y = /dʒ/." },
          { text: "[쿨 유]", why: "could의 l은 소리 나지 않습니다. d와 you의 y가 만나 [쥬]처럼 이어집니다." },
        ],
        answer: 1,
        feedback: fb("Could you → /kʊdʒə/.", "could-ju HELP me?", "Would you → [우쥬], Did you → [디쥬].", "Would you like some tea?", "차 드실래요?"),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:fall-rise-tone"], prompt: "Which intonation makes 'Excuse me' sound polite (not rude)?",
        options: [
          { text: "A sharp fall: ex-CUSE ME! ↘", why: "'비켜요!'처럼 들릴 수 있습니다." },
          { text: "A gentle fall-rise: excuse me ↘↗", why: "정답. 부드럽고 정중합니다." },
          { text: "Completely flat", why: "무관심하거나 화난 것처럼 들릴 수 있습니다." },
        ],
        answer: 1,
        feedback: fb("정중한 시작 = 내림-올림.", "exCUSE me ↘↗, could-ju …", "억양이 공손함을 전달합니다.", "Sorry ↘↗, could you repeat that?", "죄송한데 다시 말씀해 주시겠어요?"),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:fall-rise-tone", "listening"],
        audio: "Would you mind speaking more slowly?",
        answers: ["Would you mind speaking more slowly?", "Would you mind speaking more slowly"],
        feedback: fb("Would you mind → [우쥬마인드].", "would-ju MIND SPEAKing more SLOWly ↗", "mind + -ing.", "Would you mind waiting?", "기다려 주시겠어요?"),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:fall-rise-tone", "listening"],
        audio: "Could I have the bill, please?", options: ["Could I have the bill, please?", "Can I have the bill, please?"], answers: ["Could I have the bill, please?"],
        feedback: fb("Could I → [쿠다이].", "could-I HAVE the BILL, please ↗", "/d/ 소리를 들으세요.", "Could I see the menu?", "메뉴 좀 볼 수 있을까요?"),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:fall-rise-tone", "speaking"],
        target: "Excuse me, could you tell me where the lift is?",
        feedback: fb("Excuse me ↘↗ + could you [쿠쥬] + 끝 ↗.", "exCUSE me ↘↗, could-ju TELL me where the LIFT is ↗", "Yes/No 질문은 올림.", "Excuse me, do you know what time it is?", "실례지만 몇 시인지 아세요?"),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:fall-rise-tone", "speaking"],
        target: "I'm afraid I can't, but thank you for asking.",
        feedback: fb("I'm afraid ↘↗로 부드럽게 거절.", "i'm aFRAID ↘↗ i CAN'T, but THANK you for ASKing ↘", "거절 + 감사.", "I'm afraid we're fully booked.", "죄송하지만 예약이 다 찼습니다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Make a complaint", titleKo: "말하기: 불만 제기",
    objective: "호텔이나 가게에서 문제를 정중하게 설명하고, Could you / Would you mind / I was wondering if로 해결을 요청합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:polite-requests"],
        target: "I'm sorry to bother you, but there's a problem with my room.",
        feedback: fb("불만 제기의 정중한 시작.", "i'm SORry tə BOTHer you ↘↗, but there's a PROBlem with my ROOM", "Sorry to bother you = 번거롭게 해서 죄송한데.", "Sorry to bother you, but the Wi-Fi isn't working.", "죄송한데 와이파이가 안 돼요."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:polite-requests", "vocab:faulty"],
        target: "Receptionist: Good evening. How can I help you?", promptKo: "방의 에어컨(또는 다른 물건)이 고장 났다고 설명하고 Could you / Would you로 해결을 요청하세요.",
        requirements: [
          { pattern: "\\b(isn't working|doesn't work|is broken|is faulty|not working|broken|faulty)\\b", label: "문제 설명" },
          { pattern: "\\b(could you|would you|can you|do you think you could)\\b", label: "Could you / Would you" },
        ],
        feedback: fb("문제 → 요청.", "The air conditioning in my room isn't working. Could you send someone to fix it?", "send someone = 사람을 보내다.", "The shower is broken. Could you check it?", "샤워기가 고장 났어요. 확인해 주시겠어요?"),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:would-you-mind"],
        target: "The people in the next room are very noisy at midnight. Ask reception for help.", promptKo: "Would you mind + -ing로 옆방 소음 문제 해결을 요청하세요.",
        requirements: [
          { pattern: "\\bwould you mind \\w+ing\\b", label: "Would you mind + -ing" },
        ],
        feedback: fb("Would you mind + -ing?", "The room next door is really noisy. Would you mind asking them to be quiet?", "mind 뒤에는 -ing.", "Would you mind calling them?", "그분들께 전화해 주시겠어요?"),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:indirect-questions"],
        target: "You booked a sea-view room but got a different one. Ask politely about it.", promptKo: "Could you tell me why … / Could you check if … 같은 간접 의문문으로 예약을 확인해 달라고 하세요.",
        requirements: [
          { pattern: "\\b(could you tell me|could you check|do you know|can you check|I was wondering)\\b", label: "간접 의문문 도입" },
          { pattern: "\\b(if|whether|why|what|where|how)\\b", label: "if / 의문사" },
        ],
        feedback: fb("도입 + if / 의문사 + 평서문 어순.", "I booked a sea-view room. Could you check if there's one available?", "어순에 주의.", "Could you tell me why my room isn't ready?", "방이 왜 준비 안 됐는지 알려주시겠어요?"),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:indirect-questions", "vocab:upgrade"],
        target: "The receptionist says there are no sea-view rooms tonight. Make a polite suggestion.", promptKo: "I was wondering if …로 업그레이드, 할인, 다음 날 방 변경 등을 정중하게 제안하세요.",
        requirements: [
          { pattern: "\\bI was wondering if\\b", label: "I was wondering if" },
          { pattern: "\\b(could|would|might)\\b", label: "could / would" },
        ],
        feedback: fb("I was wondering if + 주어 + could.", "I was wondering if we could move to a sea-view room tomorrow.", "가장 정중한 제안.", "I was wondering if you could give us a discount.", "혹시 할인해 주실 수 있을까 해서요."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Hotels and services", titleKo: "호텔과 서비스",
    objective: "호텔에서 쓰는 단어(reception, reservation, check in, facilities, room service, upgrade)를 익힙니다.",
    vocabIds: ["reception", "reservation", "check-in", "facilities", "room-service", "upgrade"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:reservation"], prompt: "Good evening. I have a ___ under the name Park.",
        options: [
          { text: "reception", why: "reception은 안내 데스크입니다." },
          { text: "reservation", why: "정답. 예약." },
          { text: "receipt", why: "receipt는 돈을 낸 뒤 받는 영수증입니다. under the name과 함께 쓰는 것은 예약(reservation)입니다." },
        ],
        answer: 1,
        feedback: fb("have a reservation = 예약이 있다.", "I have a reservation under the name Park.", "under the name = ~이름으로.", "I made a reservation for two.", "두 명으로 예약했어요."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:reception"], sentence: "If you need anything, please call ___. Dial 0.",
        answers: ["reception", "the front desk"], traps: { receptionist: "장소(부서)를 말하므로 reception.", reservation: "예약이 아니라 안내 데스크." },
        feedback: fb("call reception = 프런트에 전화하다.", "please call reception", "at reception = 프런트에서.", "Leave your key at reception.", "열쇠는 프런트에 맡겨 주세요."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:check-in"], sentence: "Check-___ is at 3 p.m. and check-out is at 11 a.m.",
        answers: ["in"], traps: { on: "check-in.", at: "check-in." },
        feedback: fb("check in ↔ check out.", "Check-in is at 3 p.m.", "명사는 하이픈.", "What time is check-out?", "체크아웃은 몇 시예요?"),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:facilities"], sentence: "The hotel has a lot of good facility, like a spa and a gym.",
        answers: ["The hotel has a lot of good facilities, like a spa and a gym", "The hotel has lots of good facilities, like a spa and a gym", "The hotel has a lot of good facilities like a spa and a gym", "The hotel has many good facilities, like a spa and a gym"],
        feedback: fb("시설 = facilities (복수).", "a lot of good facilities", "a lot of + 복수.", "The gym has great facilities.", "그 헬스장은 시설이 훌륭하다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:upgrade"], prompt: "'They upgraded us to a suite.' What happened?",
        options: [
          { text: "We got a better room.", why: "정답." },
          { text: "We paid more money.", why: "upgrade 자체는 무료일 수도 있습니다." },
          { text: "We got a smaller room.", why: "그것은 downgrade." },
        ],
        answer: 0,
        feedback: fb("upgrade = 상위 등급으로 바꾸다.", "upgraded us to a suite", "a free upgrade.", "We got a free upgrade!", "무료 업그레이드를 받았어!"),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:room-service"], ko: "룸서비스는 24시간 이용 가능한가요?",
        words: ["Is", "room", "service", "available", "24", "hours"], answers: ["Is room service available 24 hours"],
        feedback: fb("available = 이용 가능한.", "Is room service available 24 hours?", "관사 없이 room service.", "Is the pool available now?", "지금 수영장 이용할 수 있나요?"),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:check-in"], source: "몇 시에 체크인할 수 있나요?",
        answers: ["What time can we check in", "What time can I check in", "When can we check in", "When can I check in", "What time is check-in", "What time can I check in?"],
        feedback: fb("check in (동사).", "What time can we check in?", "What time is check-in?도 가능.", "Can I check in early?", "일찍 체크인할 수 있나요?"),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Could you …? / Would you mind …?", titleKo: "정중한 요청",
    objective: "상대와 부탁의 크기에 따라 Can you / Could you / Do you think you could를 고르고, Could I로 허락을 구합니다.",
    grammarTopicId: "polite-requests",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:polite-requests"], prompt: "You're at a café. Which is the most polite?",
        options: [
          { text: "Give me a latte.", why: "명령문은 무례하게 들립니다." },
          { text: "I want a latte.", why: "I want는 요구처럼 직접적으로 들립니다. 주문할 때는 Could I have …, please?가 공손합니다." },
          { text: "Could I have a latte, please?", why: "정답." },
        ],
        answer: 2,
        feedback: fb("주문 = Could I have …, please?", "Could I have a latte, please?", "I'd like …도 정중.", "Could I have some water?", "물 좀 주시겠어요?"),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:polite-requests"], sentence: "Do you think you ___ help me with this report?",
        answers: ["could"], traps: { can: "Do you think you could가 정중한 고정 표현.", "could to": "could 뒤에 to ✗." },
        feedback: fb("Do you think you could + 동사원형?", "Do you think you could help me?", "큰 부탁에.", "Do you think you could lend me your car?", "차 좀 빌려줄 수 있을 것 같아?"),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:polite-requests"], sentence: "Could you to send me the file, please?",
        answers: ["Could you send me the file, please", "Could you send me the file please", "Could you please send me the file"],
        feedback: fb("could + 동사원형.", "Could you send me the file, please?", "to ✗.", "Could you call me back?", "다시 전화해 주시겠어요?"),
      },
      {
        id: `${U}-l6-e4`, type: "correct", tags: ["grammar:polite-requests"], sentence: "Do you think could you lend me 10,000 won?",
        answers: ["Do you think you could lend me 10,000 won", "Do you think you could lend me 10000 won"],
        feedback: fb("Do you think + 평서문 어순.", "Do you think you could lend me …?", "could you ✗ → you could.", "Do you think you could wait?", "기다려 줄 수 있을 것 같아?"),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:polite-requests"], instruction: "Make this request more polite with 'Could you'.", source: "Open the window.",
        answers: ["Could you open the window, please", "Could you open the window please", "Could you please open the window", "Could you open the window"],
        feedback: fb("명령문 → Could you …, please?", "Could you open the window, please?", "please 위치는 끝이나 동사 앞.", "Could you turn it down?", "소리 좀 줄여 주시겠어요?"),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:polite-requests"], ko: "번거롭게 해서 죄송한데, 사진 좀 찍어 주시겠어요?",
        words: ["Sorry", "to", "bother", "you", "but", "could", "you", "take", "a", "photo", "of", "us"], answers: ["Sorry to bother you but could you take a photo of us", "Sorry to bother you, but could you take a photo of us"],
        feedback: fb("Sorry to bother you, but + 요청.", "Sorry to bother you, but could you …?", "부드러운 도입.", "Sorry to bother you, but is this seat free?", "죄송한데 이 자리 비었나요?"),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:polite-requests"], source: "펜 좀 빌려도 될까요?",
        answers: ["Could I borrow your pen", "Can I borrow your pen", "May I borrow your pen", "Could I borrow a pen", "Can I borrow a pen", "May I borrow a pen", "Could I borrow your pen, please"],
        feedback: fb("허락 = Could I / May I + 동사원형.", "Could I borrow your pen?", "borrow = 빌리다.", "May I use your phone?", "전화 좀 써도 될까요?"),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 4, passAccuracy: 0.6,
    title: "Reading: a customer review", titleKo: "읽기: 고객 후기",
    objective: "호텔 이용 후기를 읽고 문제, 직원의 대응, 정중한 요청 표현, 최종 평가를 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "vocab:facilities"], passage: REVIEW, question: "What does the writer like about the hotel at the start?",
        options: [
          { text: "The location and facilities", why: "정답: 'The location is excellent … the facilities … are modern and clean.'" },
          { text: "The free breakfast", why: "나중에 받은 보상입니다." },
          { text: "The car park view", why: "주차장 전망은 불만이었던 점입니다. The location is excellent와 the facilities가 칭찬입니다." },
        ],
        answer: 0,
        feedback: fb("후기의 장점 → 단점 구조.", "The location is excellent … the facilities are modern", "including = ~을 포함해.", "The facilities, including the gym, are great.", "헬스장을 포함한 시설이 훌륭하다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:reservation"], passage: REVIEW, question: "What was the first problem?",
        options: [
          { text: "The room was dirty.", why: "시설은 clean하다고 했습니다. 바다 전망을 예약했는데 다른 방을 받은 것이 첫 문제입니다." },
          { text: "They got a different room from the one they reserved.", why: "정답: 'Although I had made a reservation for a sea-view room, we were given a small room facing the car park.'" },
          { text: "The hotel was far from the beach.", why: "해변에서 5분 거리입니다." },
        ],
        answer: 1,
        feedback: fb("Although + 기대, 결과는 반대.", "Although I had made a reservation …, we were given …", "facing = ~을 향한.", "Although I booked early, I got a bad seat.", "일찍 예약했는데도 안 좋은 자리를 받았다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:indirect-questions"], passage: REVIEW, question: "What did the writer ask the receptionist?",
        options: [
          { text: "If she could check their booking", why: "정답: 'I asked the receptionist if she could check our booking.'" },
          { text: "Where the beach was", why: "해변 위치는 묻지 않았습니다. asked the receptionist if 뒤의 check our booking이 답입니다." },
          { text: "How much the suite cost", why: "스위트룸은 다음 날 무료로 받은 것입니다. 그날 밤에는 예약 확인을 부탁했습니다." },
        ],
        answer: 0,
        feedback: fb("asked if she could … = 정중한 요청의 전달.", "I asked the receptionist if she could check our booking", "간접 의문문 어순.", "I asked if they could help.", "도와줄 수 있는지 물었다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:would-you-mind", "vocab:upgrade"], passage: REVIEW, question: "How did the manager solve the problem?",
        options: [
          { text: "He gave them a refund.", why: "환불 이야기는 없습니다." },
          { text: "He moved them to a suite and gave them free breakfast.", why: "정답." },
          { text: "He asked them to leave.", why: "나가 달라고 하지 않았습니다. upgraded us to a suite와 free breakfast가 해결책입니다." },
        ],
        answer: 1,
        feedback: fb("would mind moving = 옮겨 주실 수 있는지.", "He asked whether we would mind moving … and he upgraded us to a suite", "at no extra cost = 추가 비용 없이.", "They upgraded us at no extra cost.", "추가 비용 없이 업그레이드해 줬다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:faulty", "vocab:replace"], passage: REVIEW, question: "What happened with the hairdryer?",
        options: [
          { text: "It was faulty, and it was replaced quickly.", why: "정답: 'Housekeeping replaced it within ten minutes.'" },
          { text: "It was stolen.", why: "도둑맞은 것이 아니라 faulty(고장 난) 상태였고, 10분 안에 교체되었습니다." },
          { text: "They had to buy a new one.", why: "호텔이 교체해 주었습니다." },
        ],
        answer: 0,
        feedback: fb("faulty → replaced.", "The hairdryer … was faulty. Housekeeping replaced it.", "within ten minutes = 10분 안에.", "They replaced it within an hour.", "한 시간 안에 교체해 줬다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "vocab:complaint"], source: "The staff handled our complaint very professionally.",
        answers: ["직원들은 우리의 불만을 매우 전문적으로 처리했다", "직원들은 우리 불만을 아주 전문적으로 처리했다", "직원들이 우리의 항의를 매우 전문적으로 처리했다", "직원들은 우리의 불만을 매우 프로답게 처리했다", "직원들은 우리의 불만 사항을 아주 전문적으로 처리했다", "직원들이 우리의 불만을 매우 전문적으로 처리해 주었다"],
        feedback: fb("handle a complaint = 불만을 처리하다.", "handled our complaint very professionally", "professionally = 전문적으로.", "She handled the problem well.", "그녀는 문제를 잘 처리했다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 4, passAccuracy: 0.6,
    title: "Listening: at the hotel desk", titleKo: "듣기: 호텔 프런트",
    objective: "호텔 프런트에서 손님과 직원이 나누는 대화를 듣고 요청 사항, 직원의 대답, 정중한 표현을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:indirect-questions"],
        audio: "Good morning. Could you tell me what time breakfast finishes?",
        answers: ["Good morning. Could you tell me what time breakfast finishes?", "Good morning. Could you tell me what time breakfast finishes", "Good morning, could you tell me what time breakfast finishes?"],
        feedback: fb("간접 의문문: what time + breakfast finishes.", "Could you tell me what time breakfast finishes?", "-es를 들으세요.", "Could you tell me when it opens?", "언제 여는지 알려주시겠어요?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening"],
        audio: "Certainly. Breakfast is served until half past ten in the restaurant on the second floor.", options: ["Breakfast ends at 10:30.", "Breakfast starts at 10:30.", "Breakfast is in the room."], answers: ["Breakfast ends at 10:30."],
        feedback: fb("until half past ten = 10시 반까지.", "served until half past ten", "half past ten = 10:30.", "The pool is open until nine.", "수영장은 9시까지 열어요."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:would-you-mind"],
        audio: "Also, would you mind if I left my suitcase here after I check out?", options: ["The guest wants to keep the bag at the hotel for a while.", "The guest wants a bigger suitcase.", "The guest wants to check out early."], answers: ["The guest wants to keep the bag at the hotel for a while."],
        feedback: fb("Would you mind if I + 과거 = ~해도 될까요?", "would you mind if I left my suitcase here", "left = 과거형 (공손함).", "Would you mind if I sat here?", "여기 앉아도 될까요?"),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:would-you-mind"],
        audio: "No, not at all. We can keep it at reception until six.",
        answers: ["No, not at all. We can keep it at reception until six", "No not at all. We can keep it at reception until six", "No, not at all. We can keep it at reception until 6"],
        feedback: fb("No, not at all = 괜찮습니다 (수락).", "No, not at all.", "mind 질문에는 No가 수락.", "No, go ahead.", "네, 그러세요."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:indirect-questions"],
        audio: "One more thing. I was wondering if you could recommend a good seafood restaurant nearby.", options: ["The guest is asking for a restaurant suggestion.", "The guest is complaining about the food.", "The guest wants to cook seafood."], answers: ["The guest is asking for a restaurant suggestion."],
        feedback: fb("I was wondering if you could = 정중한 부탁.", "I was wondering if you could recommend …", "recommend = 추천하다.", "Could you recommend a café?", "카페 하나 추천해 주시겠어요?"),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:polite-requests", "grammar:indirect-questions"],
        target: "You're the guest now. Ask the receptionist two polite questions about the hotel or the area.", promptKo: "Could you tell me / Do you know / Would you mind / I was wondering if 중 두 가지를 써서 질문하세요.",
        requirements: [
          { pattern: "\\b(could you tell me|do you know|would you mind|I was wondering|could you|can you tell me)\\b", label: "정중한 표현" },
          { pattern: "\\b(could you tell me|do you know|would you mind|I was wondering|could you|can you tell me)\\b[\\s\\S]*\\b(could you tell me|do you know|would you mind|I was wondering|could you|could I|can you tell me)\\b", label: "질문 두 개" },
        ],
        feedback: fb("간접 의문문 + 정중한 요청.", "Could you tell me where the nearest subway station is? And would you mind calling a taxi for me at 7?", "어순에 주의하세요.", "Do you know if the pool is open now?", "지금 수영장 여는지 아세요?"),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 4, passAccuracy: 0.5,
    title: "Writing: a formal request email", titleKo: "쓰기: 정중한 요청 이메일",
    objective: "호텔이나 회사에 보내는 격식 있는 요청 이메일을 인사 → 목적 → 정중한 요청과 간접 질문 → 감사 → 맺음말 순서로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:indirect-questions"], prompt: "Which sentence is best for a FORMAL email?",
        options: [
          { text: "Tell me if you have a room.", why: "명령문이라 무례합니다." },
          { text: "I was wondering if you had a double room available on 12 May.", why: "정답. 정중하고 구체적입니다." },
          { text: "Got any rooms?", why: "주어와 동사를 생략한 친구 사이의 말입니다. 격식 메일에는 I was wondering if …가 어울립니다." },
        ],
        answer: 1,
        feedback: fb("격식 이메일 = I was wondering if / Could you please …", "I was wondering if you had a double room available …", "날짜를 구체적으로.", "Could you please confirm my booking?", "제 예약을 확인해 주시겠습니까?"),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:indirect-questions"], sentence: "Could you let me know how much does the airport shuttle cost?",
        answers: ["Could you let me know how much the airport shuttle costs"],
        feedback: fb("간접 의문문: does 삭제, costs.", "how much the airport shuttle costs", "let me know = 알려주다.", "Please let me know when it arrives.", "도착하면 알려주세요."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:indirect-questions", "grammar:polite-requests"],
        prompt: "Write a formal email to a hotel. You want to book a room and ask about services (7–9 sentences).",
        promptKo: "호텔에 객실 예약과 서비스 문의를 하는 격식 있는 이메일을 7~9문장으로 쓰세요. Dear …로 시작하고, I was wondering if 한 번, 간접 의문문(Could you tell me / let me know + 의문사·if) 한 번, Could you / Would you 요청 한 번, 감사 표현, Kind regards / Best regards로 마무리하세요.",
        minWords: 75,
        requirements: [
          { pattern: "\\bdear\\b", label: "Dear …" },
          { pattern: "\\bI was wondering if\\b", label: "I was wondering if" },
          { pattern: "\\b(could you tell me|let me know|do you know|could you confirm) (if|whether|what|where|when|how|why)\\b", label: "간접 의문문" },
          { pattern: "\\b(could you|would you)\\b", label: "Could you / Would you" },
          { pattern: "\\b(thank you|thanks)\\b", label: "감사 표현" },
          { pattern: "\\b(kind regards|best regards|yours sincerely|yours faithfully)\\b", label: "맺음말" },
        ],
        sample: "Dear Sir or Madam,\nI am writing to book a double room at your hotel from 12 to 15 May. I was wondering if you had a room with a sea view available for those dates. Could you also let me know whether breakfast is included in the price? My flight arrives at 11 p.m., so I would be grateful if you could tell me if late check-in is possible. Would you also be able to arrange an airport shuttle for us? We are celebrating our wedding anniversary, so any special touches would be very welcome. Thank you in advance for your help, and I look forward to hearing from you.\nKind regards,\nJimin Lee",
        feedback: fb("인사 → 목적 → 요청(간접 의문문) → 감사 → 맺음말.", "Dear … I am writing to … I was wondering if … Could you let me know … Thank you … Kind regards", "격식체에서는 축약형을 줄이세요.", "I look forward to hearing from you.", "답장을 기다리겠습니다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "Would you mind + -ing", titleKo: "Would you mind + -ing",
    objective: "Would you mind + -ing로 정중하게 부탁하고, Would you mind if I + 과거로 허락을 구하며, No로 수락하는 대답을 익힙니다.",
    grammarTopicId: "would-you-mind",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "fill", tags: ["grammar:would-you-mind"], sentence: "Would you mind ___ (turn) the music down a little?",
        answers: ["turning"], traps: { "to turn": "mind 뒤에는 -ing.", turn: "mind + -ing." },
        feedback: fb("Would you mind + -ing?", "Would you mind turning the music down?", "turn down = 소리를 줄이다.", "Would you mind moving your bag?", "가방 좀 치워 주시겠어요?"),
      },
      {
        id: `${U}-l10-e2`, type: "mcq", tags: ["grammar:would-you-mind"], prompt: "'Would you mind holding the door?' You want to help. You say:",
        options: [
          { text: "Yes, I would.", why: "'네, 싫어요'라는 거절로 들립니다." },
          { text: "No, not at all.", why: "정답. 전혀 안 꺼려요 = 해 드릴게요." },
          { text: "Yes, I mind.", why: "mind는 '꺼리다'이므로 Yes는 '싫다'는 거절이 됩니다. 도와줄 때는 No, not at all입니다." },
        ],
        answer: 1,
        feedback: fb("mind 질문 → No = 수락.", "No, not at all.", "Sure, no problem도 안전.", "No, of course not.", "물론 괜찮죠."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:would-you-mind"], sentence: "Would you mind if I open the window?",
        answers: ["Would you mind if I opened the window", "Do you mind if I open the window"],
        feedback: fb("Would you mind if I + 과거 / Do you mind if I + 현재.", "Would you mind if I opened the window?", "would와 과거시제가 짝.", "Would you mind if I left early?", "일찍 가도 될까요?"),
      },
      {
        id: `${U}-l10-e4`, type: "correct", tags: ["grammar:would-you-mind"], sentence: "Would you mind don't talking during the film?",
        answers: ["Would you mind not talking during the film"],
        feedback: fb("부정 = not + -ing.", "Would you mind not talking …?", "don't ✗.", "Would you mind not smoking here?", "여기서 담배 안 피워 주시겠어요?"),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:would-you-mind"], instruction: "Rewrite with 'Would you mind'.", source: "Could you repeat that, please?",
        answers: ["Would you mind repeating that", "Would you mind repeating that, please"],
        feedback: fb("Could you + 원형 → Would you mind + -ing.", "Would you mind repeating that?", "외국어 대화에서 유용.", "Would you mind spelling that?", "철자를 말씀해 주시겠어요?"),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:would-you-mind"], ko: "여기 앉아도 될까요?",
        words: ["Would", "you", "mind", "if", "I", "sat", "here"], answers: ["Would you mind if I sat here"],
        feedback: fb("허락 = Would you mind if I + 과거.", "Would you mind if I sat here?", "sit → sat.", "Do you mind if I sit here?", "여기 앉아도 돼요?"),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:would-you-mind"], source: "조금 천천히 말씀해 주시겠어요?",
        answers: ["Would you mind speaking more slowly", "Would you mind speaking a bit more slowly", "Would you mind speaking a little more slowly", "Could you speak more slowly", "Could you speak a bit more slowly", "Could you speak a little more slowly", "Would you mind speaking slowly"],
        feedback: fb("Would you mind + -ing / Could you + 원형.", "Would you mind speaking more slowly?", "slowly = 부사.", "Could you speak up?", "조금 크게 말씀해 주시겠어요?"),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 4, passAccuracy: 0.75,
    title: "Unit 12 exam", titleKo: "12단원 시험",
    objective: "B1 12단원의 서비스·호텔 어휘, 간접 의문문, 정중한 요청, Would you mind, 정중한 억양, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:would-you-mind"], sentence: "Would you mind ___ (wait) outside for a moment?",
        answers: ["waiting"], traps: { "to wait": "mind + -ing.", wait: "mind + -ing." },
        feedback: fb("mind + -ing.", "Would you mind waiting outside?", "for a moment = 잠깐.", "Would you mind holding this?", "이것 좀 들어 주시겠어요?"),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:indirect-questions"], prompt: "Do you know where ___?",
        options: [
          { text: "does she live", why: "does를 쓰지 않습니다." },
          { text: "she lives", why: "정답. 평서문 어순." },
          { text: "lives she", why: "간접의문문도 주어가 동사보다 먼저 옵니다: where she lives." },
        ],
        answer: 1,
        feedback: fb("간접 의문문 = 주어 + 동사.", "Do you know where she lives?", "-s 주의.", "Do you know what he does?", "그가 무슨 일 하는지 알아?"),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:indirect-questions"], sentence: "Could you tell me is this the right platform?",
        answers: ["Could you tell me if this is the right platform", "Could you tell me whether this is the right platform"],
        feedback: fb("Yes/No → if + 평서문.", "Could you tell me if this is the right platform?", "is this ✗ → this is.", "Do you know if this train goes to Busan?", "이 기차가 부산 가는지 아세요?"),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:receipt"], sentence: "Please keep your ___ in case you want to return the item.",
        answers: ["receipt"], traps: { recipe: "요리법입니다.", reception: "안내 데스크입니다." },
        feedback: fb("receipt = 영수증.", "keep your receipt", "p 묵음.", "Here's your receipt.", "영수증 여기 있습니다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:complaint"], prompt: "Which sentence is correct?",
        options: [
          { text: "I'd like to make a complaint.", why: "정답." },
          { text: "I'd like to make a complain.", why: "complain은 동사입니다." },
          { text: "I'd like to complaint.", why: "complaint는 명사입니다." },
        ],
        answer: 0,
        feedback: fb("명사 complaint / 동사 complain.", "make a complaint", "complain about.", "He complained about the food.", "그는 음식에 대해 불평했다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:indirect-questions"], instruction: "Make it more polite. Start with 'Do you know'.", source: "When does the pharmacy close?",
        answers: ["Do you know when the pharmacy closes"],
        feedback: fb("does 삭제, close → closes.", "Do you know when the pharmacy closes?", "3인칭 -s.", "Do you know when it opens?", "언제 여는지 아세요?"),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:fall-rise-tone"],
        audio: "Would you mind if I left early?", options: ["Would you mind if I left early?", "Would you mind if I leave early?"], answers: ["Would you mind if I left early?"],
        feedback: fb("left [레프트]를 들으세요.", "would-ju MIND if i LEFT EARly ↗", "would + 과거시제.", "Would you mind if I called you later?", "나중에 전화해도 될까요?"),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: REVIEW, question: "What does the writer suggest to future guests?",
        options: [
          { text: "Don't stay at this hotel.", why: "I would recommend this hotel이라고 했습니다. 다만 방 종류를 확인하라고 덧붙였습니다." },
          { text: "Check your room type when you check in.", why: "정답." },
          { text: "Ask for free breakfast.", why: "무료 아침은 이 손님이 보상으로 받은 것입니다. suggest that guests 뒤가 제안입니다." },
        ],
        answer: 1,
        feedback: fb("suggest that + 주어 + 동사.", "I would also suggest that guests check their room type", "suggest + that절.", "I suggest that you book early.", "일찍 예약하시길 권합니다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:fall-rise-tone", "speaking"],
        target: "Excuse me, I was wondering if you could help me.",
        feedback: fb("Excuse me ↘↗, wondering if [원더링이프].", "exCUSE me ↘↗, i was WONdering if you could HELP me", "정중한 억양.", "Excuse me, could you help me?", "실례지만 도와주시겠어요?"),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:indirect-questions", "vocab:reception"], source: "가장 가까운 지하철역이 어디 있는지 알려주시겠어요?",
        answers: ["Could you tell me where the nearest subway station is", "Could you tell me where the nearest metro station is", "Could you tell me where the nearest underground station is", "Can you tell me where the nearest subway station is", "Do you know where the nearest subway station is", "Could you tell me where the closest subway station is"],
        feedback: fb("Could you tell me + where + 주어 + is.", "Could you tell me where the nearest subway station is?", "nearest = 가장 가까운.", "Do you know where the nearest bank is?", "가장 가까운 은행이 어디 있는지 아세요?"),
      },
    ],
  },
];
