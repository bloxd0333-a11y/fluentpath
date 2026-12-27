/** Word knowledge used to name a learner's mistake: verb forms, word classes and easily confused pairs. */

const IRREGULAR: [string, string, string][] = (
  "be was been|have had had|do did done|go went gone|get got got/gotten|make made made|take took taken|come came come|see saw seen|know knew known|" +
  "give gave given|find found found|think thought thought|tell told told|become became become|leave left left|feel felt felt|put put put|bring brought brought|" +
  "begin began begun|keep kept kept|hold held held|write wrote written|stand stood stood|hear heard heard|let let let|mean meant meant|set set set|meet met met|" +
  "run ran run|pay paid paid|sit sat sat|speak spoke spoken|lie lay lain|lead led led|read read read|grow grew grown|lose lost lost|fall fell fallen|send sent sent|" +
  "build built built|understand understood understood|draw drew drawn|break broke broken|spend spent spent|cut cut cut|rise rose risen|drive drove driven|buy bought bought|" +
  "wear wore worn|choose chose chosen|eat ate eaten|drink drank drunk|sleep slept slept|sing sang sung|swim swam swum|fly flew flown|forget forgot forgotten|" +
  "forgive forgave forgiven|win won won|teach taught taught|catch caught caught|fight fought fought|sell sold sold|throw threw thrown|show showed shown|hide hid hidden|" +
  "hit hit hit|hurt hurt hurt|cost cost cost|shut shut shut|quit quit quit|ring rang rung|shake shook shaken|steal stole stolen|wake woke woken|ride rode ridden|" +
  "bite bit bitten|blow blew blown|freeze froze frozen|lend lent lent|lay laid laid|light lit lit|seek sought sought|shoot shot shot|sink sank sunk|smell smelt smelt|" +
  "spread spread spread|stick stuck stuck|strike struck struck|sweep swept swept|tear tore torn|undergo underwent undergone|undertake undertook undertaken|arise arose arisen|" +
  "bear bore borne|beat beat beaten|bend bent bent|bet bet bet|bind bound bound|bleed bled bled|burst burst burst|cast cast cast|deal dealt dealt|dig dug dug|feed fed fed|" +
  "forbid forbade forbidden|hang hung hung|overcome overcame overcome|spin spun spun|split split split|swear swore sworn|swing swung swung|withdraw withdrew withdrawn|mistake mistook mistaken|say said said"
).split("|").map((r) => r.split(" ") as [string, string, string]);

const REGULAR = (
  "accept achieve act add admire admit adopt advise afford agree aim allow analyse announce answer apologise apologize appear apply appreciate approach approve argue arrange arrive ask assess assume attend attract avoid bake base behave believe belong blame boil book borrow breathe brush burn call cancel care carry cause celebrate challenge change charge chase chat check cheer clean clear click climb close collect combine comment commit compare compete complain complete concentrate concern conclude conduct confirm connect consider consist contact contain continue contribute control convince cook copy correct count cover create cross cry damage dance decide declare decline decorate decrease define delay deliver demand deny depend describe deserve design destroy determine develop die disagree disappear discover discuss dislike divide download dream dress drop earn elaborate email emerge emphasise employ encourage end enjoy ensure enter escape establish estimate evaluate examine exchange exist expand expect experience explain explore express extend face fail fasten fill finish fit fix focus follow force forecast fry gain gather graduate greet guess handle happen hate help hope hug hurry identify ignore imagine implement impress improve include increase inform injure install intend introduce invent invest invite involve iron join joke jump kick kill kiss knock land last laugh launch learn lift like limit link listen live lock look love maintain manage mark marry match matter measure mention mind miss mix move name need negotiate notice obey observe obtain occur offer open operate order organise organize own pack paint park participate pass perform persuade phone photograph pick plan plant play point postpone pour practise practice predict prefer prepare present press prevent print produce promise pronounce propose protect prove provide publish pull punish push question rain raise reach react realise realize receive recognise recognize recommend record recover recycle reduce refer reflect refuse regret relate relax release rely remain remember remind remove rent repair repeat replace reply report represent request require research reserve resign resolve respect respond rest result retire return reveal review ruin rush save scare score scream search seem separate serve settle share shop shout sign ski smile smoke sneeze snow solve sound start state stay step stop stream stress study submit succeed suffer suggest supply support suppose surprise surround survive suspect switch talk taste tend test text thank tidy touch train translate transport travel treat trust try turn type update upload urge use vary visit vote wait walk want warn wash waste watch water wave welcome whisper wish wonder work worry wrap"
).split(" ");

const past: Record<string, string[]> = {};
const pp: Record<string, string[]> = {};
for (const [b, p, q] of IRREGULAR) {
  past[b] = p.split("/");
  pp[b] = q.split("/");
}
past.be = ["was", "were"];

export const VERBS = new Set([...IRREGULAR.map((r) => r[0]), ...REGULAR]);
export const isIrregular = (b: string) => b in past;

const DOUBLING = new Set("stop plan drop shop chat fit admit commit occur prefer refer regret hug step wrap rob beg grab jog slip begin run sit get put cut hit let set win swim forget shut quit dig spin split bet".split(" "));
const vowel = (c: string | undefined) => !!c && "aeiou".includes(c);

export function thirdPerson(b: string): string {
  if (b === "have") return "has";
  if (b === "be") return "is";
  if (/(s|x|z|ch|sh|o)$/.test(b)) return b + "es";
  if (/y$/.test(b) && !vowel(b.at(-2))) return b.slice(0, -1) + "ies";
  return b + "s";
}
export function ingForm(b: string): string {
  if (/ie$/.test(b)) return b.slice(0, -2) + "ying";
  if (/e$/.test(b) && !/(ee|oe|ye)$/.test(b) && b !== "be") return b.slice(0, -1) + "ing";
  return (DOUBLING.has(b) ? b + b.at(-1) : b) + "ing";
}
export function pastForms(b: string): string[] {
  if (past[b]) return past[b];
  if (/e$/.test(b)) return [b + "d"];
  if (/y$/.test(b) && !vowel(b.at(-2))) return [b.slice(0, -1) + "ied"];
  return [(DOUBLING.has(b) ? b + b.at(-1) : b) + "ed"];
}
export const ppForms = (b: string): string[] => pp[b] ?? pastForms(b);

export type VerbForm = "base" | "s" | "ing" | "past" | "pp";
interface VerbReading {
  base: string;
  forms: VerbForm[];
}

const FORMS = new Map<string, VerbReading[]>();
for (const b of VERBS) {
  const add = (w: string, f: VerbForm) => {
    const list = FORMS.get(w) ?? [];
    const hit = list.find((r) => r.base === b);
    if (hit) hit.forms.push(f);
    else list.push({ base: b, forms: [f] });
    FORMS.set(w, list);
  };
  add(b, "base");
  if (b === "be") {
    add("been", "pp");
    add("being", "ing");
    continue;
  }
  add(thirdPerson(b), "s");
  add(ingForm(b), "ing");
  pastForms(b).forEach((w) => add(w, "past"));
  ppForms(b).forEach((w) => add(w, "pp"));
  // British spelling: travelled, cancelling.
  if (/[^aeiou][aeiou]l$/.test(b) && b !== "sell" && !isIrregular(b)) {
    add(b + "led", "past");
    add(b + "led", "pp");
    add(b + "ling", "ing");
  }
}

export const verbReadings = (w: string): VerbReading[] => FORMS.get(w) ?? [];

/** The verb two words share, with the form each one is in. */
export function sharedVerb(given: string, right: string): { base: string; given: VerbForm[] | "misformed"; right: VerbForm[] } | null {
  for (const r of verbReadings(right)) {
    const g = verbReadings(given).find((x) => x.base === r.base);
    if (g) return { base: r.base, given: g.forms, right: r.forms };
    if (misformedOf(given, r.base)) return { base: r.base, given: "misformed", right: r.forms };
  }
  return null;
}

/** Forms learners invent by applying a regular ending the wrong way: goed, cutted, studyed, writeing, watchs. */
export function misformedOf(given: string, b: string): boolean {
  if (given.length < 4 || FORMS.has(given)) return false;
  const last = b.at(-1)!;
  const y = b.endsWith("y") ? b.slice(0, -1) : null;
  const stems = [b, b + last, b.replace(/e$/, ""), ...(past[b] ?? []), ...(pp[b] ?? [])];
  const made = stems.flatMap((s) => [s + "ed", s + "d", s + "ing", s + "s", s + "es"]);
  if (y) made.push(y + "ys", y + "yed", y + "ing", y + "ied", y + "ies", y + "iing");
  return made.includes(given);
}

const words = (s: string) => new Set(s.split(" "));
export const BE = words("am is are was were be been being");
export const MODALS = words("can could will would shall should may might must cannot");
export const DO = words("do does did");
export const HAVE = words("have has had having");
export const ARTICLES = words("a an the");
export const PREPS = words("in on at to for from with by of about into onto over under between among during since until through across along around behind below above beside near against without within before after off up down out toward towards despite like as than");
export const SUBJECT = words("i you he she it we they");
export const OBJECT = words("me you him her it us them");
export const POSSESSIVE = words("my your his her its our their mine yours hers ours theirs one's");
export const PRONOUN_ROOT: Record<string, string> = {};
for (const row of ["i me my mine myself", "you your yours yourself yourselves", "he him his himself", "she her hers herself", "it its itself", "we us our ours ourselves", "they them their theirs themselves"]) {
  const list = row.split(" ");
  for (const w of list) PRONOUN_ROOT[w] = list[0];
}
export const RELATIVE = words("who whom whose which that where when");
export const CONJ = words("and but or so because although though while when if unless until since before after as whereas once that whether");
export const FREQ = words("always usually often sometimes rarely seldom never hardly ever already just still also only probably really");
export const SKIP_ADV = words("not never always usually often sometimes rarely hardly already just still also really ever probably actually only even quickly slowly finally recently both all");
export const PLURAL_CUE = words("many several these those both few two three four five six seven eight nine ten eleven twelve twenty thirty hundred some any various most other");
export const SINGULAR_CUE = words("a an one this every each another either neither");
export const UNCOUNTABLE = words("information advice furniture homework housework news luggage baggage equipment money water rice bread music traffic weather research knowledge progress work evidence software feedback help health paper hair luck fun time food fruit coffee tea milk jewelry jewellery machinery scenery vocabulary");
export const INTRANSITIVE = words("happen occur appear disappear arrive die exist seem fall belong consist rise remain");
export const GERUND_VERBS = words("enjoy finish avoid mind suggest keep stop consider practise practice miss quit imagine risk recommend deny admit delay postpone dislike fancy involve");
export const TO_VERBS = words("want need decide hope plan agree promise refuse learn manage afford offer expect would-like choose seem tend fail pretend wish ask tell");
export const LINKING = words("be look feel sound smell taste seem become get stay remain");
export const TIME_PAST = words("yesterday ago last earlier");
export const WH = words("what where when who why how which whose whom");
export const NEG_WORDS = words("never nobody nothing nowhere none hardly rarely seldom neither no without");
export const DAYS = words("monday tuesday wednesday thursday friday saturday sunday mondays tuesdays wednesdays thursdays fridays saturdays sundays");
export const MONTHS = words("january february march april may june july august september october november december");
export const SEASONS = words("spring summer autumn fall winter");
export const TRANSITIVE_TRAPS: Record<string, string> = {
  discuss: "~에 대해 논의하다", marry: "~와 결혼하다", enter: "~에 들어가다", reach: "~에 도착하다", answer: "~에 답하다", attend: "~에 참석하다",
  contact: "~에게 연락하다", approach: "~에 다가가다", resemble: "~와 닮다", mention: "~에 대해 언급하다", explain: "~에 대해 설명하다", call: "~에게 전화하다",
  join: "~에 가입하다", visit: "~에 방문하다", tell: "~에게 말하다", ask: "~에게 묻다", face: "~을 마주 보다", follow: "~을 따라가다", greet: "~에게 인사하다", phone: "~에게 전화하다",
};
export const NEEDS_PREP: Record<string, string> = {
  listen: "to", wait: "for", look: "at", depend: "on", belong: "to", arrive: "at / in", agree: "with", apologise: "for", apologize: "for", go: "to", rely: "on",
  concentrate: "on", focus: "on", consist: "of", pay: "for", talk: "to / about", ask: "for", search: "for", care: "about", complain: "about", apply: "for", think: "about / of", worry: "about", laugh: "at", participate: "in", succeed: "in", suffer: "from",
};

/** Core meaning of each preposition, used to contrast the one written with the one needed. */
export const PREP_SENSE: Record<string, string> = {
  in: "공간의 안쪽, 월·연도·계절처럼 긴 기간", on: "표면에 닿은 상태, 요일·날짜", at: "한 지점, 시각", to: "도착점·대상을 향한 방향", for: "목적·대상·기간의 길이", from: "출발점·출처",
  with: "함께 있음·도구", by: "수단·행위자·마감 기한", of: "소속·부분 관계", about: "주제(~에 관해)", into: "밖에서 안으로 들어가는 움직임", onto: "표면 위로 올라가는 움직임", over: "위를 덮거나 넘어감",
  under: "바로 아래", between: "둘 사이", among: "셋 이상의 무리 속", during: "특정 행사·기간 동안", since: "시작된 시점부터 지금까지", until: "그때까지 계속", through: "안을 통과함", across: "한쪽에서 반대쪽으로 가로지름",
  against: "맞서거나 기댐", without: "~ 없이", within: "정해진 범위 안", before: "~보다 앞", after: "~보다 뒤", near: "가까이", than: "비교 대상", as: "자격(~로서)", like: "비슷함(~처럼)", despite: "~에도 불구하고", off: "떨어져 나감", up: "위로·완료", down: "아래로", out: "밖으로",
};

/** Pairs learners mix up. The text explains the difference, whichever way round the mistake is. */
const PAIRS: [string, string][] = [
  ["say tell", "say는 '말의 내용'이 바로 뒤에 오고(say something), tell은 '듣는 사람'이 바로 뒤에 옵니다(tell me)."],
  ["speak talk", "speak는 언어나 공식적인 말하기에, talk는 서로 주고받는 대화에 주로 씁니다."],
  ["speak say", "say는 말한 내용을 전할 때, speak는 언어를 하거나 말하는 행위 자체를 나타낼 때 씁니다."],
  ["speak tell", "tell은 '누구에게 알려 주다', speak는 '말을 하다·언어를 구사하다'입니다."],
  ["talk tell", "tell은 사람 목적어를 바로 받고(tell me), talk는 to나 about이 필요합니다(talk to me)."],
  ["talk say", "say는 말한 내용이 목적어로 오고, talk는 '대화하다'라는 행위를 나타냅니다."],
  ["make do", "make는 없던 것을 만들어 낼 때, do는 할 일·활동을 수행할 때 씁니다. 짝이 정해져 있으니 make a mistake, do homework처럼 묶어 외우세요."],
  ["borrow lend", "borrow는 '빌려 오다', lend는 '빌려주다'로 방향이 반대입니다."],
  ["hear listen", "listen은 일부러 귀 기울여 듣는 것, hear는 소리가 저절로 들리는 것입니다."],
  ["see watch", "watch는 움직이는 것을 지켜보는 것, see는 눈에 들어와 보이는 것입니다."],
  ["see look", "look은 시선을 돌려 보는 것(look at), see는 눈에 보이는 것입니다."],
  ["look watch", "watch는 변화하는 장면을 지켜보는 것(TV·경기), look은 시선을 한곳에 두는 것(look at)입니다."],
  ["bring take", "bring은 말하는 사람 쪽으로 가져오는 것, take는 다른 곳으로 가져가는 것입니다."],
  ["come go", "come은 말하는 사람이나 듣는 사람 쪽으로, go는 그곳에서 멀어지는 쪽으로 움직입니다."],
  ["learn study", "study는 공부하는 과정, learn은 배워서 알게 되는 결과입니다."],
  ["learn teach", "learn은 배우는 쪽, teach는 가르치는 쪽입니다."],
  ["rise raise", "rise는 스스로 오르다(목적어 없음), raise는 무엇을 올리다(목적어 필요)입니다."],
  ["lie lay", "lie는 눕다·놓여 있다(목적어 없음, lie–lay–lain), lay는 무엇을 놓다(목적어 필요, lay–laid–laid)입니다."],
  ["win beat", "win은 경기·상을 목적어로, beat는 상대를 목적어로 받습니다."],
  ["wear put", "wear는 입고 있는 상태, put on은 입는 동작입니다."],
  ["remember remind", "remember는 스스로 기억하다, remind는 남에게 상기시키다입니다."],
  ["forget leave", "두고 온 장소를 함께 말할 때는 forget이 아니라 leave를 씁니다."],
  ["much many", "many는 셀 수 있는 복수명사, much는 셀 수 없는 명사와 씁니다."],
  ["few little", "few는 셀 수 있는 복수명사, little은 셀 수 없는 명사와 씁니다."],
  ["fewer less", "fewer는 셀 수 있는 복수명사, less는 셀 수 없는 명사와 씁니다."],
  ["some any", "긍정문에는 주로 some, 부정문과 의문문에는 주로 any를 씁니다. 권유와 부탁에는 의문문에도 some을 씁니다."],
  ["something anything", "긍정문에는 something, 부정문과 의문문에는 anything이 기본입니다."],
  ["someone anyone", "긍정문에는 someone, 부정문과 의문문에는 anyone이 기본입니다."],
  ["anything nothing", "not과 함께 쓰면 anything, 동사가 긍정이면 nothing입니다. not … nothing은 이중 부정이 됩니다."],
  ["anyone nobody", "not과 함께 쓰면 anyone, 동사가 긍정이면 nobody입니다."],
  ["since for", "since 뒤에는 시작 시점(since 2020), for 뒤에는 기간의 길이(for three years)가 옵니다."],
  ["during while", "during 뒤에는 명사, while 뒤에는 주어+동사가 옵니다."],
  ["during for", "for 뒤에는 시간의 길이(for two hours), during 뒤에는 행사·기간 이름(during the meeting)이 옵니다."],
  ["until by", "until은 그때까지 계속되는 일, by는 그때까지 한 번 끝내면 되는 일에 씁니다."],
  ["ago before", "ago는 지금을 기준으로 '~ 전'이며 과거시제와 쓰고, before는 과거의 다른 시점을 기준으로 합니다."],
  ["although despite", "although 뒤에는 주어+동사, despite 뒤에는 명사나 -ing가 옵니다."],
  ["because although", "because는 이유, although는 예상과 반대되는 양보를 나타냅니다."],
  ["because so", "because는 이유 앞에, so는 결과 앞에 옵니다."],
  ["but so", "but은 앞과 반대되는 내용, so는 앞의 결과를 연결합니다."],
  ["if unless", "unless는 '만약 ~하지 않는다면(if … not)'이므로 if와 뜻이 반대입니다."],
  ["if when", "when은 반드시 일어날 일, if는 일어날지 확실하지 않은 일에 씁니다."],
  ["been gone", "been은 갔다가 돌아온 경험, gone은 가서 아직 돌아오지 않은 상태입니다."],
  ["who which", "who는 사람을, which는 사물을 꾸밀 때 씁니다."],
  ["who whose", "whose는 뒤에 명사가 바로 와서 '~의'라는 소유를 나타내고, who 뒤에는 동사가 옵니다."],
  ["which where", "where 뒤에는 빠진 것 없는 완전한 문장이, which 뒤에는 주어나 목적어가 빠진 문장이 옵니다."],
  ["what which", "what은 앞에 꾸밀 명사가 없을 때(~하는 것), which는 앞의 명사를 꾸밀 때 씁니다. 의문문에서는 선택지가 정해져 있으면 which를 씁니다."],
  ["what that", "what은 앞에 꾸밀 명사가 없을 때 쓰고 '~하는 것'이라는 뜻입니다. 앞에 명사가 있으면 that을 씁니다."],
  ["what how", "what은 무엇인지, how는 방법·상태·정도를 물을 때 씁니다."],
  ["too very", "very는 '매우', too는 '지나치게 ~해서 문제'라는 뜻입니다."],
  ["very really", "very는 형용사와 부사만 꾸밉니다. 동사를 강조할 때는 really를 동사 앞에 씁니다(I really like it)."],
  ["too either", "긍정문의 '~도'는 too, 부정문의 '~도'는 either입니다."],
  ["so such", "so 뒤에는 형용사·부사만, such 뒤에는 (a) 형용사+명사가 옵니다."],
  ["good well", "good은 명사를 꾸미는 형용사, well은 동사를 꾸미는 부사입니다."],
  ["hard hardly", "hard는 '열심히', hardly는 '거의 ~ 않다'로 뜻이 완전히 다릅니다."],
  ["late lately", "late는 '늦게', lately는 '최근에'입니다."],
  ["then than", "than은 비교할 때, then은 '그때·그다음'을 말할 때 씁니다."],
  ["there their", "their는 '그들의', there는 '거기' 또는 there is/are의 there입니다. 소리가 같아 자주 헷갈립니다."],
  ["your you", "your는 뒤에 명사가 오는 '너의', you는 주어나 목적어로 쓰는 '너'입니다."],
  ["advice advise", "advice는 명사(조언), advise는 동사(조언하다)입니다."],
  ["effect affect", "affect는 보통 동사(영향을 주다), effect는 보통 명사(영향)입니다."],
  ["economic economical", "economic은 '경제의', economical은 '절약되는·알뜰한'입니다."],
  ["job work", "job은 셀 수 있는 '직업·일자리', work는 셀 수 없는 '일'입니다."],
  ["travel trip", "trip은 셀 수 있는 '한 번의 여행'(a trip), travel은 주로 동사이거나 셀 수 없는 명사입니다."],
  ["house home", "home은 정서적인 '집'이며 go home처럼 전치사 없이 쓰고, house는 건물입니다."],
  ["people person", "person은 한 명, people은 여러 명입니다. people은 이미 복수라 -s를 붙이지 않습니다."],
  ["fun funny", "fun은 '즐거운', funny는 '웃기는'입니다."],
  ["price cost", "price는 물건에 붙은 가격, cost는 무언가를 하는 데 드는 비용입니다."],
  ["fare fee", "fare는 교통 요금, fee는 서비스·입장·수업에 내는 돈입니다."],
  ["salary money", "salary는 직장에서 받는 급여이고, money는 셀 수 없는 '돈' 전체를 말합니다."],
  ["customer guest", "customer는 가게의 손님, guest는 호텔이나 집에 초대받은 손님입니다."],
  ["reservation promise", "약속이라도 장소·좌석 예약은 reservation, 지키겠다는 다짐은 promise입니다."],
  ["appointment promise", "만나기로 한 시간 약속은 appointment, 지키겠다는 다짐은 promise입니다."],
  ["other another", "another는 '하나 더'라는 뜻으로 단수명사 앞에, other는 복수명사 앞이나 the 뒤에 씁니다."],
  ["every all", "every 뒤에는 단수명사, all 뒤에는 복수명사가 옵니다."],
  ["each every", "each는 하나하나를 따로, every는 전체를 묶어서 볼 때 씁니다."],
  ["whether that", "whether는 '~인지 아닌지'를 몰라 물을 때, that은 정해진 사실을 전할 때 씁니다."],
  ["can could", "could는 can의 과거형이며, 더 공손하거나 가정하는 말에도 씁니다."],
  ["will would", "would는 will의 과거형이며, 현재 사실과 다른 가정이나 공손한 말에 씁니다."],
  ["must can", "must be는 '~임이 틀림없다', can't be는 '~일 리 없다'입니다."],
  ["must should", "must는 강한 의무, should는 '~하는 게 좋다'는 조언입니다."],
  ["borrow rent", "borrow는 공짜로 빌리는 것, rent는 돈을 내고 빌리는 것입니다."],
  ["cook cooker", "cook은 '요리사·요리하다', cooker는 조리 기구입니다."],
  ["principal principle", "principal은 '교장·주요한', principle은 '원칙'입니다."],
  ["quite quiet", "quiet는 '조용한', quite는 '꽤'입니다. e와 t의 순서를 확인하세요."],
  ["lose loose", "lose는 '잃다·지다'(동사), loose는 '헐렁한'(형용사)입니다."],
  ["beside besides", "beside는 '~ 옆에', besides는 '~ 외에도'입니다."],
  ["sensible sensitive", "sensible은 '분별 있는', sensitive는 '민감한'입니다."],
];
const pairKey = (a: string, b: string) => [a, b].sort().join(" ");
const CONFUSED = new Map(PAIRS.map(([p, t]) => [pairKey(...(p.split(" ") as [string, string])), t]));

export function confusion(a: string, b: string): string | undefined {
  const bases = (w: string) => [w, ...verbReadings(w).map((r) => r.base)];
  for (const x of bases(a)) for (const y of bases(b)) if (x !== y) {
    const hit = CONFUSED.get(pairKey(x, y));
    if (hit) return hit;
  }
}

/** Words that sound the same, for dictation. */
const HOMOPHONES = ["their there", "to too two", "your you're", "its it's", "right write", "hear here", "know no", "new knew", "by buy bye", "son sun", "see sea", "meet meat", "week weak", "wear where", "one won", "for four", "ate eight", "our hour", "whole hole", "wait weight", "piece peace", "fair fare", "break brake", "red read", "plane plain", "mail male", "sale sail", "flour flower", "threw through", "passed past", "whose who's", "allowed aloud", "rode road", "cent sent scent", "site sight cite", "principal principle", "bored board", "blue blew", "tail tale", "waste waist"].map((r) => r.split(" "));
export const soundsSame = (a: string, b: string) => HOMOPHONES.some((g) => g.includes(a) && g.includes(b));

const IRREGULAR_PLURAL: Record<string, string> = { child: "children", man: "men", woman: "women", person: "people", foot: "feet", tooth: "teeth", mouse: "mice", goose: "geese", life: "lives", wife: "wives", knife: "knives", leaf: "leaves", shelf: "shelves", half: "halves", wolf: "wolves", thief: "thieves", criterion: "criteria", phenomenon: "phenomena", analysis: "analyses", crisis: "crises", hypothesis: "hypotheses" };
export function pluralOf(n: string): string {
  if (IRREGULAR_PLURAL[n]) return IRREGULAR_PLURAL[n];
  if (/(s|x|z|ch|sh)$/.test(n) || /(tomato|potato|hero|echo)$/.test(n)) return n + "es";
  if (/y$/.test(n) && !vowel(n.at(-2))) return n.slice(0, -1) + "ies";
  return n + "s";
}
export const isIrregularPlural = (n: string) => n in IRREGULAR_PLURAL;

const COMPARATIVE: Record<string, [string, string]> = { good: ["better", "best"], well: ["better", "best"], bad: ["worse", "worst"], far: ["further", "furthest"], many: ["more", "most"], much: ["more", "most"], little: ["less", "least"] };
export function gradeForms(adj: string): [string, string] {
  if (COMPARATIVE[adj]) return COMPARATIVE[adj];
  let s = adj;
  if (/e$/.test(adj)) s = adj.slice(0, -1);
  else if (/y$/.test(adj)) s = adj.slice(0, -1) + "i";
  else if (/^[^aeiou]*[aeiou][bdgmnpt]$/.test(adj)) s = adj + adj.at(-1);
  return [s + "er", s + "est"];
}

export const PREFIX_SENSE: Record<string, string> = { re: "다시", un: "아닌, 반대로", in: "아닌", im: "아닌", ir: "아닌", il: "아닌", dis: "반대로, 아닌", mis: "잘못", over: "지나치게", under: "부족하게", pre: "미리", out: "~보다 더", inter: "서로, 사이의" };

/** Part of speech suggested by the ending of a derived word. */
export function posByEnding(w: string): string | null {
  if (/(tion|sion|ment|ness|ity|ance|ence|ship|hood|dom|ism|cy)$/.test(w)) return "명사";
  if (/ly$/.test(w)) return "부사";
  if (/(ful|ous|ive|able|ible|ical|ic|less|ish|al|ent|ant)$/.test(w)) return "형용사";
  if (/(ise|ize|ify)$/.test(w)) return "동사";
  if (/(er|or|ist|ee)$/.test(w) && w.length > 5) return "사람·도구를 나타내는 명사";
  return null;
}
