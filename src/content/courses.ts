import type { CEFR, Course, Lesson, Unit } from "./types";
import { a1Unit1 } from "./lessons/a1-unit1";
import { a1Unit2 } from "./lessons/a1-unit2";
import { b1Unit4 } from "./lessons/b1-unit4";

export const lessons: Lesson[] = [...a1Unit1, ...a1Unit2, ...b1Unit4];
export const lessonById: Record<string, Lesson> = Object.fromEntries(lessons.map((l) => [l.id, l]));

type Outline = [title: string, titleKo: string, objective: string];

/** Curriculum map: every level's units in order. Authored lessons are attached below. */
const outline: Record<CEFR, { name: string; nameKo: string; description: string; units: Outline[] }> = {
  A1: {
    name: "Beginner", nameKo: "입문", description: "기초 어휘, 자기소개, 간단한 문장",
    units: [
      ["Hello and introductions", "인사와 자기소개", "be동사로 이름·출신·신분을 말합니다."],
      ["Daily routines", "하루 일과", "현재시제로 습관과 일상을 말합니다."],
      ["Family and people", "가족과 사람", "소유격과 have/has로 가족을 소개합니다."],
      ["Food and ordering", "음식과 주문", "셀 수 있는/없는 명사와 some/any를 사용합니다."],
      ["Around town", "동네와 장소", "There is/are와 장소 전치사로 위치를 설명합니다."],
      ["Right now", "지금 하는 일", "현재진행형으로 진행 중인 일을 말합니다."],
      ["Likes and dislikes", "좋아하는 것", "like + -ing와 빈도부사로 취향을 말합니다."],
      ["Shopping and prices", "쇼핑과 가격", "this/that, how much로 물건을 사고팝니다."],
      ["Can and can't", "능력과 허락", "can으로 능력과 허락을 표현합니다."],
      ["Yesterday", "어제 있었던 일", "be동사 과거형과 규칙동사 과거형을 익힙니다."],
    ],
  },
  A2: {
    name: "Elementary", nameKo: "초급", description: "일상 대화, 과거와 미래, 기본 문법",
    units: [
      ["Past experiences", "지난 일 이야기", "불규칙동사 과거형으로 경험을 말합니다."],
      ["Future plans", "미래 계획", "be going to와 will을 구별합니다."],
      ["Comparing things", "비교하기", "비교급과 최상급을 사용합니다."],
      ["Health and the body", "건강과 몸", "should와 have to로 조언과 의무를 말합니다."],
      ["Travel and directions", "여행과 길 찾기", "명령문과 길 안내 표현을 익힙니다."],
      ["Past continuous", "과거진행형", "과거에 진행 중이던 일과 when/while을 씁니다."],
      ["Work and jobs", "일과 직업", "직업 어휘와 업무 관련 질문을 익힙니다."],
      ["Countable quantities", "수량 표현", "much/many, a few/a little을 구별합니다."],
      ["Invitations", "초대와 제안", "Would you like…? / Let's…로 제안합니다."],
      ["Stories", "이야기하기", "시간 접속사로 사건의 순서를 연결합니다."],
    ],
  },
  B1: {
    name: "Intermediate", nameKo: "중급", description: "복잡한 문장, 의견 표현, 실용적 의사소통",
    units: [
      ["Opinions", "의견 말하기", "I think / In my opinion과 이유 접속사를 씁니다."],
      ["First conditional", "1차 조건문", "If + 현재, will + 동사로 가능한 미래를 말합니다."],
      ["Relative clauses", "관계절", "who/which/that으로 명사를 꾸밉니다."],
      ["Life experiences", "인생 경험", "현재완료와 과거시제를 구별해 경험을 이야기합니다."],
      ["Passive voice", "수동태", "현재·과거 수동태로 사실을 객관적으로 전달합니다."],
      ["Used to", "과거의 습관", "used to와 would로 과거 습관을 말합니다."],
      ["Gerunds and infinitives", "동명사와 to부정사", "동사 뒤 -ing와 to의 선택을 익힙니다."],
      ["Modals of deduction", "추측의 조동사", "must/might/can't로 추측합니다."],
      ["Reported speech", "간접화법", "다른 사람의 말을 전달합니다."],
      ["Second conditional", "2차 조건문", "현재 사실과 반대되는 가정을 표현합니다."],
    ],
  },
  B2: {
    name: "Upper Intermediate", nameKo: "중상급", description: "고급 문법, 유창한 토론, 학술적 글쓰기",
    units: [
      ["Narrative tenses", "서사 시제", "과거완료와 과거완료진행형으로 이야기를 구성합니다."],
      ["Third conditional and regrets", "3차 조건문과 후회", "과거 사실의 반대와 후회를 표현합니다."],
      ["Advanced passives", "고급 수동태", "It is said that…, have something done을 씁니다."],
      ["Linking ideas", "논리 연결어", "however, whereas, despite로 글을 연결합니다."],
      ["Future forms", "다양한 미래 표현", "미래진행형과 미래완료형을 씁니다."],
      ["Debating", "토론하기", "반박과 양보 표현을 익힙니다."],
      ["Essay structure", "에세이 구조", "서론·본론·결론과 주제문을 씁니다."],
      ["Phrasal verbs at work", "업무 구동사", "업무 상황의 구동사를 익힙니다."],
      ["Mixed conditionals", "혼합 조건문", "과거와 현재를 잇는 가정을 표현합니다."],
      ["Media and news", "미디어와 뉴스", "뉴스 기사를 읽고 요약합니다."],
    ],
  },
  C1: {
    name: "Advanced", nameKo: "고급", description: "섬세한 어휘, 세련된 글쓰기와 의사소통",
    units: [
      ["Inversion for emphasis", "강조를 위한 도치", "Never have I… 같은 도치 구문을 씁니다."],
      ["Cleft sentences", "분열문", "What I need is… / It was… that…으로 강조합니다."],
      ["Hedging", "완곡한 표현", "학술적 글의 신중한 주장 방법을 익힙니다."],
      ["Collocations and nuance", "연어와 뉘앙스", "유의어의 미묘한 차이를 구별합니다."],
      ["Academic writing", "학술적 글쓰기", "인용, 요약, 패러프레이즈를 연습합니다."],
      ["Persuasion", "설득의 기술", "수사적 장치로 설득력 있게 말합니다."],
      ["Idioms in context", "맥락 속 관용어", "자연스러운 관용 표현을 익힙니다."],
      ["Formal correspondence", "격식 있는 서신", "공식 이메일과 보고서를 씁니다."],
      ["Discourse markers", "담화 표지", "대화와 글의 흐름을 조절합니다."],
      ["Critical reading", "비판적 읽기", "필자의 의도와 논리를 분석합니다."],
    ],
  },
  C2: {
    name: "Mastery", nameKo: "최상급", description: "원어민 수준의 이해, 정밀하고 세련된 표현",
    units: [
      ["Register and tone", "문체와 어조", "상황에 맞게 문체를 정밀하게 조절합니다."],
      ["Subtle modality", "미묘한 양태 표현", "확신의 정도를 섬세하게 표현합니다."],
      ["Literary language", "문학적 언어", "비유와 문체적 장치를 분석합니다."],
      ["Precision in argument", "정밀한 논증", "논증의 허점을 찾고 반박합니다."],
      ["Humour and irony", "유머와 아이러니", "함축적 의미와 반어를 이해합니다."],
      ["Specialist vocabulary", "전문 어휘", "분야별 전문 어휘를 정확히 씁니다."],
      ["Spoken fluency", "구어 유창성", "즉흥 발표와 토론을 연습합니다."],
      ["Editing and style", "교정과 문체", "자신의 글을 원어민 수준으로 다듬습니다."],
      ["Cultural references", "문화적 맥락", "문화적 배경 지식이 필요한 표현을 이해합니다."],
      ["Mastery review", "총정리", "C2 수준의 종합 평가를 준비합니다."],
    ],
  },
};

export const LEVELS: CEFR[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

export const courses: Course[] = LEVELS.map((level) => {
  const o = outline[level];
  const units: Unit[] = o.units.map(([title, titleKo, objective], i) => {
    const id = `${level.toLowerCase()}-u${i + 1}`;
    return {
      id, level, index: i + 1, title, titleKo, objective,
      lessonIds: lessons.filter((l) => l.unitId === id).map((l) => l.id),
    };
  });
  return { level, name: o.name, nameKo: o.nameKo, description: o.description, units };
});

export const unitById: Record<string, Unit> = Object.fromEntries(
  courses.flatMap((c) => c.units).map((u) => [u.id, u]),
);

export function courseOf(level: CEFR): Course {
  return courses.find((c) => c.level === level)!;
}
