// Achievements and shop items. Cosmetics never affect learning content.

export interface AchievementStats {
  lessons: number;
  grammarLessons: number;
  pronunciationExercises: number;
  words: number;
  longestStreak: number;
  examsPassed: number;
  perfectLessons: number;
  reviews: number;
  levelsCompleted: number;
}

export interface Achievement {
  id: string;
  title: string;
  titleKo: string;
  description: string;
  icon: string;
  target: number;
  value: (s: AchievementStats) => number;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: "first-steps", title: "First Steps", titleKo: "첫걸음", description: "첫 레슨을 완료하세요.", icon: "Footprints", target: 1, value: (s) => s.lessons },
  { id: "on-a-roll", title: "On a Roll", titleKo: "탄력 받기", description: "레슨 10개를 완료하세요.", icon: "Rocket", target: 10, value: (s) => s.lessons },
  { id: "grammar-master", title: "Grammar Master", titleKo: "문법 마스터", description: "문법 레슨 50개를 완료하세요.", icon: "BookOpenCheck", target: 50, value: (s) => s.grammarLessons },
  { id: "vocab-collector", title: "Vocabulary Collector", titleKo: "어휘 수집가", description: "단어 500개를 학습하세요.", icon: "Library", target: 500, value: (s) => s.words },
  { id: "word-starter", title: "Word Starter", titleKo: "단어 새싹", description: "단어 20개를 학습하세요.", icon: "Sprout", target: 20, value: (s) => s.words },
  { id: "perfect-week", title: "Perfect Week", titleKo: "완벽한 일주일", description: "7일 연속으로 학습하세요.", icon: "CalendarCheck", target: 7, value: (s) => s.longestStreak },
  { id: "pronunciation-pro", title: "Pronunciation Pro", titleKo: "발음 프로", description: "발음 연습 30개를 완료하세요.", icon: "Mic", target: 30, value: (s) => s.pronunciationExercises },
  { id: "consistency", title: "Consistency Champion", titleKo: "꾸준함의 챔피언", description: "100일 연속 학습을 달성하세요.", icon: "Flame", target: 100, value: (s) => s.longestStreak },
  { id: "flawless", title: "Flawless", titleKo: "무결점", description: "실수 없이 레슨 5개를 완료하세요.", icon: "Sparkles", target: 5, value: (s) => s.perfectLessons },
  { id: "exam-ace", title: "Exam Ace", titleKo: "시험 통과", description: "단원 시험에 처음 합격하세요.", icon: "GraduationCap", target: 1, value: (s) => s.examsPassed },
  { id: "reviewer", title: "Dedicated Reviewer", titleKo: "복습의 달인", description: "복습 문제 100개를 푸세요.", icon: "RotateCcw", target: 100, value: (s) => s.reviews },
  { id: "english-scholar", title: "English Scholar", titleKo: "영어 학자", description: "CEFR 레벨 하나를 모두 완료하세요.", icon: "Award", target: 1, value: (s) => s.levelsCompleted },
];

export type ShopCategory = "avatar" | "background" | "theme" | "accessory" | "animation" | "powerup";

export interface ShopItem {
  id: string;
  category: ShopCategory;
  name: string;
  nameKo: string;
  price: number;
  /** emoji for avatars/accessories, CSS gradient for backgrounds, accent hex for themes */
  value: string;
  description: string;
}

export const SHOP_ITEMS: ShopItem[] = [
  { id: "streak-freeze", category: "powerup", name: "Streak Freeze", nameKo: "스트릭 보호", price: 120, value: "🧊", description: "하루를 놓쳐도 연속 학습 기록을 지켜 줍니다. 최대 2개 보유." },
  { id: "avatar-fish", category: "avatar", name: "Fish", nameKo: "물고기", price: 0, value: "🐟", description: "기본 아바타" },
  { id: "avatar-cat", category: "avatar", name: "Cat", nameKo: "고양이", price: 150, value: "🐱", description: "물고기를 좋아하는 학습 친구" },
  { id: "avatar-penguin", category: "avatar", name: "Penguin", nameKo: "펭귄", price: 200, value: "🐧", description: "차분하고 꾸준한 학습자" },
  { id: "avatar-fox", category: "avatar", name: "Fox", nameKo: "여우", price: 250, value: "🦊", description: "영리한 문법 탐정" },
  { id: "avatar-owl", category: "avatar", name: "Owl", nameKo: "부엉이", price: 400, value: "🦉", description: "밤샘 공부의 상징" },
  { id: "avatar-whale", category: "avatar", name: "Whale", nameKo: "고래", price: 600, value: "🐳", description: "넓은 바다처럼 큰 어휘력" },
  { id: "acc-glasses", category: "accessory", name: "Reading glasses", nameKo: "독서 안경", price: 100, value: "👓", description: "프로필 아바타에 표시됩니다." },
  { id: "acc-cap", category: "accessory", name: "Graduation cap", nameKo: "학사모", price: 300, value: "🎓", description: "프로필 아바타에 표시됩니다." },
  { id: "acc-crown", category: "accessory", name: "Crown", nameKo: "왕관", price: 800, value: "👑", description: "프로필 아바타에 표시됩니다." },
  { id: "bg-sky", category: "background", name: "Clear sky", nameKo: "맑은 하늘", price: 0, value: "radial-gradient(circle at 78% 34%,#fff 0 13%,transparent 13.5%),linear-gradient(#a9dafb 0 76%,#e4f3fd 76%)", description: "기본 배경" },
  { id: "bg-sunset", category: "background", name: "Han River sunset", nameKo: "한강 노을", price: 180, value: "radial-gradient(circle at 72% 62%,#ffe9b8 0 14%,transparent 14.5%),linear-gradient(#f7b183 0 38%,#f08d6b 38% 62%,#3c5d8c 62% 82%,#24426f 82%)", description: "프로필 카드 배경" },
  { id: "bg-forest", category: "background", name: "Forest", nameKo: "숲", price: 180, value: "radial-gradient(ellipse 60% 70% at 25% 108%,#1e6a50 0 99%,transparent),radial-gradient(ellipse 70% 78% at 85% 112%,#2f8a66 0 99%,transparent),linear-gradient(#cfe9d2,#cfe9d2)", description: "프로필 카드 배경" },
  { id: "bg-night", category: "background", name: "Night city", nameKo: "밤의 도시", price: 260, value: "radial-gradient(circle at 82% 28%,#f7e3a1 0 9%,transparent 9.5%),repeating-linear-gradient(90deg,#0d1b38 0 26px,transparent 26px 34px) 0 100%/100% 42% no-repeat,repeating-linear-gradient(90deg,transparent 0 12px,#1b3160 12px 44px) 0 100%/100% 60% no-repeat,linear-gradient(#2b4a86,#2b4a86)", description: "프로필 카드 배경" },
  { id: "theme-sky", category: "theme", name: "Sky blue", nameKo: "스카이 블루", price: 0, value: "#38a8f5", description: "기본 학습 경로 색상" },
  { id: "theme-coral", category: "theme", name: "Coral", nameKo: "코랄", price: 220, value: "#ff7a6b", description: "학습 경로 색상 테마" },
  { id: "theme-mint", category: "theme", name: "Mint", nameKo: "민트", price: 220, value: "#22c3a6", description: "학습 경로 색상 테마" },
  { id: "theme-violet", category: "theme", name: "Violet", nameKo: "바이올렛", price: 220, value: "#a68bfa", description: "학습 경로 색상 테마" },
  { id: "anim-confetti", category: "animation", name: "Confetti", nameKo: "색종이", price: 0, value: "🎉", description: "레슨 완료 애니메이션 (기본)" },
  { id: "anim-fireworks", category: "animation", name: "Fireworks", nameKo: "불꽃놀이", price: 350, value: "🎆", description: "레슨 완료 애니메이션" },
  { id: "anim-fish", category: "animation", name: "Fish parade", nameKo: "물고기 행진", price: 350, value: "🐠", description: "레슨 완료 애니메이션" },
];

export const shopItemById = Object.fromEntries(SHOP_ITEMS.map((i) => [i.id, i]));
export const DEFAULT_OWNED = SHOP_ITEMS.filter((i) => i.price === 0 && i.category !== "powerup").map((i) => i.id);
export const MAX_FREEZES = 2;
