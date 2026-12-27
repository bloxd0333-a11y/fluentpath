import { pattern, speakUp, story, talk, unit, words, write } from "./build";

export const everydayLife = [
  unit("My day", "나의 하루", "매일 하는 일을 동작 말로 이야기합니다.", [
    words("Morning actions", "아침에 하는 일", "아침에 하는 동작을 익힙니다.",
      `동작 말이 문장을 움직입니다: I 뒤에 동작 말을 바로 놓으면 문장이 됩니다. I get up. I eat. I go. 세 문장 모두 완전한 문장입니다.`,
      `get up|일어나다|게럽|두 낱말이 이어져 [게럽]처럼 들립니다.|I get up at six.|저는 여섯 시에 일어나요.
shower|샤워|샤워|take a shower가 ‘샤워하다’입니다.|I take a shower.|저는 샤워를 해요.
dress|옷을 입다, 드레스|쥬레스|get dressed는 ‘옷을 입다’입니다.|She has a red dress.|그녀는 빨간 드레스가 있어요.
start|시작하다|스타트|ar에서 입을 크게 벌립니다.|I start work at nine.|저는 아홉 시에 일을 시작해요.
leave|떠나다, 나가다|리브|live(살다)보다 길게 ‘이이’로 읽습니다.|I leave home at eight.|저는 여덟 시에 집을 나서요.`),
    pattern("I get up at seven", "저는 일곱 시에 일어나요", "매일 하는 일을 말합니다.",
      `매일 하는 일은 동작 말 그대로: ‘일어나요, 먹어요, 가요’처럼 늘 하는 일은 동작 말을 바꾸지 않고 그대로 씁니다. am이나 do를 넣지 않습니다.
때는 맨 뒤에: 한국어는 ‘일곱 시에 일어나요’이지만 영어는 ‘일어나요 일곱 시에’입니다.`,
      "I + 동작 말 + (무엇을) + at + 시각.", "때를 나타내는 말은 문장 끝으로 보내세요.",
      `I {get} up at seven.|저는 일곱 시에 일어나요.|I 뒤에 동작 말이 그대로 옵니다.|!am get: am과 get을 함께 쓰지 않습니다.; !gets: gets는 he나 she와 씁니다.
I eat breakfast {at} eight.|저는 여덟 시에 아침을 먹어요.|시각 앞에는 at을 씁니다.|!on: on은 요일 앞에 씁니다.; !in: 시각에는 in을 쓰지 않습니다.
I {go} to work by bus.|저는 버스로 일하러 가요.|매일 하는 일이므로 go를 그대로 씁니다.|!am go: am은 필요 없습니다.; !goes: goes는 he나 she와 씁니다.
We {have} lunch together.|우리는 함께 점심을 먹어요.|have에는 ‘먹다’라는 뜻도 있습니다.|!has: we와는 have를 씁니다.; !are have: are와 have를 함께 쓰지 않습니다.
I go to {bed} at eleven.|저는 열한 시에 잠자리에 들어요.|go to bed가 ‘자러 가다’입니다.|!the bed: 자러 간다는 뜻일 때는 the를 쓰지 않습니다.; !bad: 철자가 비슷하지만 ‘나쁜’입니다.`),
    words("At home", "집에서 하는 일", "집에서 자주 하는 동작을 익힙니다.",
      `cook과 make: cook은 불을 써서 요리하는 것, make는 만드는 모든 것입니다. make coffee, make a sandwich라고 합니다.`,
      `read|읽다|리드|ea를 길게 ‘이이’로 읽습니다.|I read at night.|저는 밤에 책을 읽어요.
listen|듣다|리쓴|t는 읽지 않습니다. 뒤에 to가 옵니다.|I listen to music.|저는 음악을 들어요.
music|음악|뮤직|앞쪽 [뮤]에 힘을 줍니다.|I love Korean music.|저는 한국 음악을 정말 좋아해요.
study|공부하다|스터디|u를 ‘어’로 읽습니다.|I study English every day.|저는 매일 영어를 공부해요.
movie|영화|무비|v에서 윗니를 아랫입술에 대세요.|We watch a movie.|우리는 영화를 봐요.`),
    pattern("He works, she eats", "그는 일해요", "다른 사람이 매일 하는 일을 말합니다.",
      `he와 she 뒤에는 s: I work가 He works로 바뀝니다. 한국어에는 없는 규칙이라 오래 공부한 사람도 자주 빠뜨립니다. 지금 습관을 들이면 평생 편합니다.
모양이 조금 다른 것: go는 goes, watch는 watches, have는 has, study는 studies입니다.`,
      "I / You / We / They work - He / She works", "he나 she, 또는 한 사람의 이름이 보이면 동작 말 끝에 s를 붙이세요.",
      `He {works} in a bank.|그는 은행에서 일해요.|he 뒤이므로 s를 붙입니다.|!work: he 뒤에는 s가 필요합니다.; !is work: is와 work를 이렇게 함께 쓰지 않습니다.
She {goes} to school.|그녀는 학교에 가요.|go에는 es를 붙여 goes입니다.|!go: she 뒤에서는 모양이 바뀝니다.; !gos: go에는 s가 아니라 es를 붙입니다.
My brother {plays} soccer.|제 남동생은 축구를 해요.|한 사람이므로 he와 같습니다.|!play: 한 사람 뒤에는 s가 필요합니다.; !plaies: ay로 끝나면 s만 붙입니다.
They {work} at night.|그들은 밤에 일해요.|여러 사람이므로 s를 붙이지 않습니다.|!works: they 뒤에는 s를 붙이지 않습니다.; !working: 다리가 되는 are 없이는 쓸 수 없습니다.
Mina {watches} TV.|미나는 텔레비전을 봐요.|ch로 끝나는 말에는 es를 붙입니다.|!watch: 미나는 한 사람이므로 es가 필요합니다.; !watchs: ch 뒤에는 es를 붙입니다.`),
    talk("Your morning", "듣기: 당신의 아침", "아침 습관을 묻는 대화를 듣습니다.",
      `What time do you …?: ‘몇 시에 ~해요?’입니다. 뒤에 동작 말만 바꾸면 하루 전체를 물을 수 있습니다.`,
      "What time do you …? - At + 시각.", "동작과 시각을 짝지어 들으세요. 숫자만 들으면 헷갈립니다.",
      `W|What time do you get up?|몇 시에 일어나요?
M|I get up at six.|저는 여섯 시에 일어나요.
W|Wow! What time do you go to work?|와! 몇 시에 일하러 가요?
M|At eight. I walk to work.|여덟 시에요. 저는 걸어서 가요.`,
      `What time do you get up?|몇 시에 일어나요?|what time은 ‘몇 시’입니다.
I get up at six.|저는 여섯 시에 일어나요.|시각 앞에 at을 씁니다.
I walk to work.|저는 걸어서 일하러 가요.|walk to는 ‘~까지 걸어가다’입니다.
I start work at nine.|저는 아홉 시에 일을 시작해요.|start는 ‘시작하다’입니다.`,
      `남자는 몇 시에 일어나나요?|여섯 시|여덟 시: 여덟 시는 일하러 가는 시각입니다.; 일곱 시: seven이라는 말은 나오지 않습니다.|I get up at six.라고 했습니다.
남자는 어떻게 일하러 가나요?|걸어서|버스로: bus라는 말은 나오지 않습니다.; 자동차로: car라는 말은 나오지 않습니다.|I walk to work.라고 했습니다.`,
      `What time do you eat dinner?|몇 시에 저녁을 먹어요?|At seven.|At home.: 어디에서인지에 대한 대답입니다.; Rice and soup.: 무엇을 먹는지에 대한 대답입니다.|몇 시인지 물었으니 시각으로 답합니다.`),
    words("How often", "얼마나 자주", "얼마나 자주 하는지 말하는 낱말을 익힙니다.",
      `자리는 동작 말 앞: I always eat breakfast.처럼 동작 말 바로 앞에 놓습니다. every day만은 문장 끝에 옵니다.`,
      `always|항상|올웨이즈|a를 ‘오’에 가깝게 읽습니다.|I always drink coffee.|저는 항상 커피를 마셔요.
usually|보통|유주얼리|s를 떨리는 소리로 부드럽게 냅니다.|I usually walk home.|저는 보통 집에 걸어가요.
sometimes|가끔|썸타임즈|some과 times를 합친 말입니다.|I sometimes cook.|저는 가끔 요리해요.
never|절대 ~하지 않는|네버|이미 ‘아니다’라는 뜻이 있어 don't와 함께 쓰지 않습니다.|I never eat meat.|저는 고기를 절대 먹지 않아요.
every day|매일|에브리데이|두 낱말로 띄어 씁니다.|I study every day.|저는 매일 공부해요.`),
    pattern("Does he …?", "그는 ~해요?", "다른 사람이 하는 일을 묻습니다.",
      `do가 does로: he나 she에 대해 물을 때는 Do 대신 Does를 씁니다. 아니라고 할 때도 don't 대신 doesn't입니다.
s는 한 번만: does에 이미 s가 있으니 뒤의 동작 말에는 붙이지 않습니다. Does he work?가 맞습니다.`,
      "Does he + 동작 말? / He doesn't + 동작 말.", "does가 보이면 뒤의 동작 말에서 s를 떼세요.",
      `{Does} he work here?|그는 여기서 일해요?|he에 대한 질문이므로 Does입니다.|!Do: he와는 does를 씁니다.; !Is: work라는 동작 말이 있으므로 does입니다.
Does she {like} music?|그녀는 음악을 좋아해요?|does 뒤에는 원래 모양이 옵니다.|!likes: s는 does에 이미 들어 있습니다.; !is like: is는 필요 없습니다.
Yes, he {does}.|네, 그래요.|does로 물으면 does로 답합니다.|!do: he와는 does입니다.; !is: does로 물었으므로 does로 답합니다.
She {doesn't} eat fish.|그녀는 생선을 먹지 않아요.|she에게는 doesn't입니다.|!don't: she와는 doesn't를 씁니다.; !isn't: eat은 동작 말이므로 doesn't입니다.
He doesn't {drive}.|그는 운전하지 않아요.|doesn't 뒤에는 원래 모양이 옵니다.|!drives: s는 doesn't에 이미 들어 있습니다.; !driver: driver는 ‘운전사’라는 사람입니다.`),
    words("Evening actions", "저녁에 하는 일", "저녁과 밤에 하는 동작을 익힙니다.",
      `하루를 마치며: 자기 전에 오늘 한 일을 영어로 세 가지만 말해 보세요. I cook. I read. I sleep.처럼 짧아도 좋습니다.`,
      `finish|끝내다|피니쉬|f에서 윗니를 쓰세요.|I finish work at six.|저는 여섯 시에 일을 끝내요.
talk|이야기하다|톡|l은 읽지 않습니다.|I talk to my mom.|저는 엄마와 이야기해요.
call|전화하다, 부르다|콜|a를 ‘오’로 읽습니다. ‘~에게’를 넣지 않고 바로 씁니다.|I call my friend.|저는 친구에게 전화해요.
relax|편히 쉬다|릴랙스|뒤쪽 [랙]에 힘을 줍니다.|I relax at home.|저는 집에서 편히 쉬어요.
homework|숙제|호움워크|셀 수 없는 말이라 s를 붙이지 않습니다.|I do my homework.|저는 숙제를 해요.`),
    words("More useful actions", "자주 쓰는 동작 말", "하루에 여러 번 쓰는 동작을 더 익힙니다.",
      `s를 붙여 연습하기: 새 동작 말을 배울 때마다 I wait, she waits처럼 두 가지로 말해 보세요. s가 입에 붙으면 문장이 저절로 맞습니다.
전치사까지 한 덩어리로: ‘버스를 기다리다’는 wait for the bus입니다. for까지 함께 외우세요.`,
      `wake up|잠에서 깨다|웨이컵|눈을 뜨는 것이 wake up, 자리에서 일어나는 것이 get up입니다.|I wake up early.|저는 일찍 잠에서 깨요.
wait|기다리다|웨잇|‘~을 기다리다’는 wait for입니다.|I wait for the bus.|저는 버스를 기다려요.
ask|묻다|애스크|a에서 입을 크게 벌립니다.|I ask my teacher.|저는 선생님께 물어봐요.
answer|대답하다, 대답|앤써|w는 읽지 않습니다.|She answers the phone.|그녀는 전화를 받아요.
use|쓰다, 사용하다|유즈|끝이 떨리는 z 소리입니다.|I use my phone every day.|저는 매일 전화기를 써요.`),
    story("Tom's day", "읽기: 톰의 하루", "한 사람의 하루를 읽습니다.",
      `s를 찾아보세요: 이 글은 톰(he)의 이야기라서 동작 말마다 s가 붙어 있습니다. gets, eats, goes를 눈으로 확인하세요.`,
      "He + 동작 말s + at + 시각.", "시각마다 무엇을 하는지 작은 시간표를 만들어 보세요.",
      `Tom is a cook. He gets up at ten.
He eats lunch at home. He goes to work at two.
He works in a restaurant.
He finishes work at eleven at night.
He never cooks at home!`,
      `He gets up at ten.|그는 열 시에 일어나요.|he 뒤라서 gets입니다.
He goes to work at two.|그는 두 시에 일하러 가요.|go가 goes로 바뀌었습니다.
He works in a restaurant.|그는 식당에서 일해요.|works의 끝소리까지 들으세요.
He never cooks at home!|그는 집에서는 절대 요리하지 않아요!|never는 동작 말 앞에 옵니다.`,
      `톰은 몇 시에 일하러 가나요?|두 시|열 시: 열 시는 일어나는 시각입니다.; 열한 시: 열한 시는 일이 끝나는 시각입니다.|He goes to work at two.라고 했습니다.
톰이 집에서 하지 않는 일은?|요리|점심 먹기: He eats lunch at home.이라고 했습니다.; 잠자기: 집에서 일어난다고 볼 수 있습니다.|He never cooks at home!이라고 했습니다.`),
    talk("What does she do?", "듣기: 그녀는 무슨 일을 해요?", "다른 사람의 일을 묻는 대화를 듣습니다.",
      `What do you do?는 직업을 묻는 말: ‘지금 뭐 해요?’가 아니라 ‘무슨 일을 하세요?’입니다. 답은 I'm a nurse.처럼 직업으로 합니다.`,
      "What does she do? - She's a + 직업.", "What does … do?를 들으면 직업이 나올 것이라고 예상하세요.",
      `M|What does your sister do?|언니는 무슨 일을 해요?
W|She's a nurse. She works at night.|간호사예요. 밤에 일해요.
M|Does she like it?|그 일을 좋아해요?
W|Yes, she does. But she's always tired.|네. 그런데 항상 피곤해해요.`,
      `What does your sister do?|언니는 무슨 일을 해요?|직업을 묻는 말입니다.
She works at night.|그녀는 밤에 일해요.|she 뒤이므로 works입니다.
Does she like it?|그녀는 그 일을 좋아해요?|does가 있으므로 like에는 s가 없습니다.
She's always tired.|그녀는 항상 피곤해요.|always는 is 뒤에 옵니다.`,
      `언니의 직업은 무엇인가요?|간호사|요리사: cook이라는 말은 나오지 않습니다.; 학생: student라는 말은 나오지 않습니다.|She's a nurse.라고 했습니다.
언니는 언제 일하나요?|밤|아침: at night라고 했습니다.; 오후: afternoon이라는 말은 나오지 않습니다.|She works at night.라고 했습니다.`,
      `What do you do?|무슨 일을 하세요?|I'm a student.|I'm fine.: 안부를 물었을 때의 대답입니다.; Yes, I do.: what으로 물으면 yes로 답하지 않습니다.|직업이나 하는 일로 답합니다.`),
    speakUp("Talk about your day", "말하기: 나의 하루", "하루에 하는 일을 이어서 말합니다.",
      `순서대로 세 가지만: 일어나는 시각, 하는 일, 자는 시각. 이 세 가지면 하루 이야기가 됩니다.`,
      "I get up at … / I go to … / I go to bed at …", "문장과 문장 사이에서 한 번 쉬고, 천천히 말하세요.",
      `I get up at seven.|저는 일곱 시에 일어나요.|get up을 이어서 [게럽]이라고 합니다.
I usually eat breakfast.|저는 보통 아침을 먹어요.|usually는 동작 말 앞에 옵니다.
She works every day.|그녀는 매일 일해요.|works의 s를 분명히 말하세요.
What time do you sleep?|몇 시에 자요?|time과 sleep에 힘을 줍니다.`,
      `Do you cook every day?|매일 요리해요?|No, sometimes.|No, I'm not cook.: do로 물으면 don't로 답합니다.; At seven.: 몇 시인지 묻는 말이 아닙니다.|얼마나 자주인지 짧게 답했습니다.`,
      `What time do you get up?|일어나는 시각을 문장으로 말하세요.|i get up, i wake up, i usually, i always => I 문장; at => at과 시각|I get up at seven every day.|저는 매일 일곱 시에 일어나요.|at 뒤에 시각을, 끝에 every day를 놓았습니다.
What do you do in the evening?|저녁에 하는 일을 말하세요.|i => I로 시작하기; cook, eat, read, watch, study, listen, relax, talk, call, walk, play, sleep, go, drink, work, do => 동작 말|I cook dinner and watch TV.|저는 저녁을 요리하고 텔레비전을 봐요.|두 동작을 and로 이었습니다.`),
    write("My day", "쓰기: 나의 하루", "하루 일과를 시간 순서로 씁니다.",
      `시간 순서가 곧 글의 순서: 아침, 낮, 저녁의 차례로 쓰면 이어 주는 말이 없어도 이해하기 쉽습니다.`,
      "I + 동작 말 + at + 시각.", "동작 말 앞에 am이 끼어들지 않았는지 확인하세요.",
      `I go {to} school at eight.|저는 여덟 시에 학교에 가요.|가는 방향에는 to를 씁니다.|!at: 가는 방향에는 to입니다.
She {gets} up at six.|그녀는 여섯 시에 일어나요.|she 뒤이므로 s를 붙입니다.|!get: she 뒤에서는 gets입니다.
He {doesn't} drink coffee.|그는 커피를 마시지 않아요.|he에게는 doesn't를 씁니다.|!don't: he 뒤에서는 doesn't입니다.`,
      `저는 매일 영어를 공부해요.|I study English every day / I study English everyday / Every day I study English|every day는 보통 문장 끝에 놓습니다.
그는 은행에서 일해요.|He works in a bank / He works at a bank|he 뒤이므로 works입니다.`,
      `Write about your day: morning and evening.|아침과 저녁에 하는 일을 쓰세요.|10|get up, eat, go, drink, wake up, start, leave, work, study => 하루의 동작; at => at과 시각|I get up at seven. I go to work at nine. I go to bed at eleven.|시각을 넣어 순서대로 썼습니다.`),
  ]),

  unit("Time and days", "시간과 날짜", "시각, 요일, 달을 말하고 약속을 잡습니다.", [
    pattern("What time is it?", "몇 시예요?", "시각을 묻고 말합니다.",
      `숫자 두 개를 나란히: 7:10은 seven ten입니다. ‘시’와 ‘분’을 따로 말하지 않습니다.
딱 몇 시일 때만 o'clock: 7:00은 seven o'clock입니다. 7:10에는 o'clock을 붙이지 않습니다.
시간은 it으로: 시각을 말할 때는 It's로 시작합니다. 여기서 it은 뜻이 없습니다.`,
      "It's + 시 + 분. / It's + 시 + o'clock.", "시, 분의 순서로 숫자만 차례로 읽으세요.",
      `What {time} is it?|몇 시예요?|what time이 ‘몇 시’입니다.|!clock: clock은 ‘시계’라는 물건입니다.; color: ‘무슨 색’이라는 질문이 됩니다.
{It's} seven o'clock.|일곱 시예요.|시각은 it으로 말합니다.|!Its: 점이 없는 its는 ‘그것의’입니다.; !I'm: ‘나는 일곱 시다’라는 말이 됩니다.
It's ten {thirty}.|열 시 삼십 분이에요.|시와 분을 나란히 말합니다.|!thirty o'clock: o'clock은 딱 떨어지는 시각에만 씁니다.; !and hour thirty: ‘시’라는 말을 따로 넣지 않습니다.
It's three {o'clock}.|세 시예요.|딱 세 시이므로 o'clock을 붙입니다.|!clock: 앞의 o'까지 있어야 합니다.; !hour: hour는 시간의 길이를 말합니다.
{Is it} nine o'clock?|아홉 시인가요?|is를 앞으로 보내면 질문이 됩니다.|!It: is가 빠졌습니다.; !Are it: it의 짝은 is입니다.`),
    words("Days of the week 1", "요일 1", "월요일부터 금요일까지 익힙니다.",
      `언제나 대문자: 요일 이름은 문장 가운데에 있어도 첫 글자를 크게 씁니다. 모두 day로 끝납니다.`,
      `Monday|월요일|먼데이|o를 ‘어’로 읽습니다.|I work on Monday.|저는 월요일에 일해요.
Tuesday|화요일|튜즈데이|s가 z처럼 울립니다.|See you on Tuesday.|화요일에 봐요.
Wednesday|수요일|웬즈데이|첫 번째 d는 읽지 않습니다. 쓸 때는 Wed-nes-day로 외우세요.|Today is Wednesday.|오늘은 수요일이에요.
Thursday|목요일|써즈데이|th에서 혀끝을 내미세요.|My lesson is on Thursday.|제 수업은 목요일이에요.
Friday|금요일|프라이데이|i를 [아이]로 읽습니다.|I love Friday!|저는 금요일이 정말 좋아요!`),
    words("Days of the week 2", "요일 2와 주말", "주말과 때를 나타내는 말을 익힙니다.",
      `주말 인사: 금요일에 헤어질 때는 Have a nice weekend!라고 합니다.`,
      `Saturday|토요일|쌔러데이|a에서 입을 크게 벌립니다.|We play soccer on Saturday.|우리는 토요일에 축구를 해요.
Sunday|일요일|썬데이|sun(해)에 day를 붙인 말입니다.|I relax on Sunday.|저는 일요일에 편히 쉬어요.
weekend|주말|위켄드|week(주)와 end(끝)를 합친 말입니다.|Have a nice weekend!|좋은 주말 보내세요!
week|일주일, 주|윅|weak(약한)과 소리가 같습니다.|There are seven days in a week.|일주일은 7일이에요.
now|지금|나우|know와 달리 [아우]로 읽습니다.|I'm busy now.|저는 지금 바빠요.`),
    pattern("On, at, in", "요일, 시각, 달", "때를 나타내는 말 앞에 무엇을 쓰는지 배웁니다.",
      `크기로 기억하세요: 시각처럼 좁은 때는 at, 하루는 on, 달이나 해처럼 넓은 때는 in입니다. at 7, on Monday, in May.
아침, 오후, 저녁은 in the: in the morning이라고 합니다. 하지만 밤은 at night입니다.`,
      "at + 시각 / on + 요일 / in + 달", "시각은 at, 요일은 on, 달은 in으로 짝지어 외우세요.",
      `I work {on} Monday.|저는 월요일에 일해요.|요일 앞에는 on입니다.|!at: at은 시각 앞에 씁니다.; !in: in은 달이나 해 앞에 씁니다.
See you {at} six.|여섯 시에 봐요.|시각 앞에는 at입니다.|!on: on은 요일 앞에 씁니다.; !in: in은 달이나 해 앞에 씁니다.
My birthday is {in} May.|제 생일은 5월이에요.|달 앞에는 in입니다.|!at: at은 시각 앞에 씁니다.; !on: 날짜 없이 달만 말할 때는 in입니다.
I drink coffee {in the} morning.|저는 아침에 커피를 마셔요.|아침은 in the morning이 한 덩어리입니다.|!at: at은 시각이나 night 앞에 씁니다.; !on the: 아침 전체는 in the로 말합니다.
We are at home on {Sunday}.|우리는 일요일에 집에 있어요.|on이 있으므로 요일이 와야 합니다.|!June: 달 앞에는 in을 씁니다.; !seven: 시각 앞에는 at을 씁니다.`),
    talk("When is the lesson?", "듣기: 수업이 언제예요?", "요일과 시각을 묻는 대화를 듣습니다.",
      `When은 ‘언제’: 요일이나 시각을 모두 물을 수 있습니다. What time은 시각만 묻습니다.`,
      "When is …? - It's on + 요일 at + 시각.", "요일과 시각을 따로 두 번에 나누어 들으세요.",
      `W|When is the English lesson?|영어 수업이 언제예요?
M|It's on Tuesday.|화요일이에요.
W|What time?|몇 시요?
M|At ten thirty.|열 시 삼십 분이에요.
W|Great. See you on Tuesday!|좋아요. 화요일에 봐요!`,
      `When is the lesson?|수업이 언제예요?|when은 ‘언제’입니다.
It's on Tuesday.|화요일이에요.|요일 앞에 on을 씁니다.
At ten thirty.|열 시 삼십 분이에요.|시각만 짧게 답했습니다.
See you on Tuesday!|화요일에 봐요!|약속을 확인하며 헤어집니다.`,
      `수업은 무슨 요일인가요?|화요일|목요일: 목요일은 Thursday입니다. Tuesday와 첫소리가 비슷하니 조심하세요.; 월요일: Monday라는 말은 나오지 않습니다.|It's on Tuesday.라고 했습니다.
수업은 몇 시인가요?|열 시 삼십 분|열세 시: thirteen이 아니라 thirty입니다.; 두 시 삼십 분: ten을 two로 잘못 들으면 안 됩니다.|At ten thirty.라고 했습니다.`,
      `When is your birthday?|생일이 언제예요?|It's in March.|It's five o'clock.: 지금 시각을 말하는 대답입니다.; I'm twenty.: 나이를 말하는 대답입니다.|언제인지 물었으니 달이나 날짜로 답합니다.`),
    words("Months 1", "달 이름 1", "1월부터 5월까지 익힙니다.",
      `숫자가 아니라 이름: 한국어는 1월, 2월처럼 숫자로 부르지만 영어는 달마다 이름이 있습니다. 요일처럼 언제나 대문자로 시작합니다.`,
      `January|1월|재뉴어리|앞쪽 [재]에 힘을 줍니다.|It is cold in January.|1월은 추워요.
February|2월|페브러리|첫 번째 r은 거의 들리지 않습니다.|February is short.|2월은 짧아요.
March|3월|마치|ch로 짧게 끝냅니다.|School starts in March.|학교는 3월에 시작해요.
April|4월|에이프럴|a를 [에이]로 읽습니다.|My birthday is in April.|제 생일은 4월이에요.
May|5월|메이|가장 짧은 달 이름입니다.|May is beautiful.|5월은 아름다워요.`),
    words("Months 2", "달 이름 2", "6월부터 10월까지 익힙니다.",
      `내 달부터: 열두 달을 한꺼번에 외우기 어렵다면 내 생일, 가족의 생일이 있는 달부터 외우세요.`,
      `June|6월|준|oo처럼 길게 ‘우우’로 읽습니다.|It rains in June.|6월에는 비가 와요.
July|7월|줄라이|뒤쪽 [라이]에 힘을 줍니다.|July is very hot.|7월은 아주 더워요.
August|8월|오거스트|au를 ‘오’로 읽습니다.|We go to the sea in August.|우리는 8월에 바다에 가요.
September|9월|쎕템버|가운데 [템]에 힘을 줍니다.|The weather is nice in September.|9월은 날씨가 좋아요.
October|10월|악토버|앞의 o를 ‘아’로 읽습니다.|October is my favorite month.|10월은 제가 가장 좋아하는 달이에요.`),
    words("Months 3 and dates", "달 이름 3과 날짜", "11월, 12월과 날짜 말을 익힙니다.",
      `연말에 만나는 말: birthday(생일)와 holiday(휴일)는 모두 day로 끝납니다. ‘어떤 날’이라는 뜻이 들어 있습니다.`,
      `November|11월|노벰버|가운데 [벰]에 힘을 줍니다.|It is cool in November.|11월은 서늘해요.
December|12월|디쎔버|가운데 [쎔]에 힘을 줍니다.|Christmas is in December.|크리스마스는 12월이에요.
month|달, 월|먼쓰|끝의 th에서 혀끝을 내미세요.|There are twelve months in a year.|일 년은 열두 달이에요.
year|해, 년|이어|y를 짧은 ‘이’로 시작합니다. ear(귀)와 구별하세요.|Happy New Year!|새해 복 많이 받으세요!
birthday|생일|버쓰데이|th에서 혀끝을 내미세요.|Today is my birthday.|오늘은 제 생일이에요.`),
    pattern("When and what day", "언제, 무슨 요일", "때를 묻는 여러 가지 질문을 구별합니다.",
      `묻는 말에 따라 답이 정해집니다: What day는 요일, What time은 시각, When은 둘 다를 묻습니다.
오늘의 요일: What day is it today? - It's Friday.라고 묻고 답합니다. 요일도 시각처럼 It's로 말합니다.`,
      "What day? 요일 / What time? 시각 / When? 언제", "질문의 첫 두 낱말을 듣고 요일로 답할지 시각으로 답할지 정하세요.",
      `What {day} is it today?|오늘은 무슨 요일이에요?|요일을 물을 때는 what day입니다.|time: ‘오늘 몇 시’라는 어색한 말이 됩니다.; !days: 오늘 하루이므로 day입니다.
{When} is your birthday?|생일이 언제예요?|때를 물으므로 when입니다.|Where: where는 ‘어디’입니다.; !Who: who는 ‘누구’입니다.
{It's} Friday today.|오늘은 금요일이에요.|요일도 it으로 말합니다.|!I'm: ‘나는 금요일이다’라는 말이 됩니다.; !On: on Friday는 ‘금요일에’라서 이 문장에는 is가 빠집니다.
Tomorrow {is} Saturday.|내일은 토요일이에요.|tomorrow도 하나의 날이므로 is입니다.|!are: 하루이므로 is입니다.; !on: 다리 역할을 하는 is가 필요합니다.
The store opens {at} ten.|가게는 열 시에 열어요.|시각이므로 at입니다.|!on: on은 요일 앞에 씁니다.; !in: in은 달 앞에 씁니다.`),
    story("Mina's week", "읽기: 미나의 일주일", "일주일 계획표를 읽습니다.",
      `계획표 읽는 법: 요일을 먼저 찾고, 그 옆의 시각과 할 일을 봅니다. 문장이 아니어도 뜻은 충분히 통합니다.`,
      "요일: 할 일 + 시각", "묻는 요일의 줄만 찾아 읽으면 됩니다.",
      `Mina's week
Monday: English lesson, 7:00
Wednesday: dinner with Mom, 6:30
Friday: movie with Tom, 8:00
Saturday: soccer in the park, 10:00
Sunday: relax at home!`,
      `She has a lesson on Monday.|그녀는 월요일에 수업이 있어요.|요일 앞에 on을 씁니다.
The movie is at eight.|영화는 여덟 시예요.|시각 앞에 at을 씁니다.
She plays soccer on Saturday.|그녀는 토요일에 축구를 해요.|she 뒤이므로 plays입니다.
She relaxes on Sunday.|그녀는 일요일에 편히 쉬어요.|x로 끝나므로 es를 붙입니다.`,
      `미나는 금요일에 무엇을 하나요?|영화를 본다|축구를 한다: 축구는 토요일입니다.; 엄마와 저녁을 먹는다: 엄마와의 저녁은 수요일입니다.|Friday: movie with Tom이라고 쓰여 있습니다.
미나가 집에서 쉬는 날은?|일요일|월요일: 월요일에는 영어 수업이 있습니다.; 토요일: 토요일에는 공원에서 축구를 합니다.|Sunday: relax at home이라고 쓰여 있습니다.`),
    talk("Are you free on Friday?", "듣기: 금요일에 시간 있어요?", "약속을 잡는 대화를 듣습니다.",
      `free는 ‘한가한’: 가게에서는 ‘공짜’, 약속에서는 ‘시간이 있는’입니다. Are you free?는 ‘시간 있어요?’라는 뜻입니다.`,
      "Are you free on …? - Sorry, I'm busy. / Yes, I am.", "처음 말한 요일에서 바뀌는지 끝까지 들으세요.",
      `M|Are you free on Friday?|금요일에 시간 있어요?
W|Sorry, I'm busy on Friday.|미안해요, 금요일은 바빠요.
M|How about Saturday?|토요일은 어때요?
W|Saturday is good. What time?|토요일 좋아요. 몇 시요?
M|At two o'clock.|두 시요.`,
      `Are you free on Friday?|금요일에 시간 있어요?|약속을 잡을 때 쓰는 첫 질문입니다.
Sorry, I'm busy.|미안해요, 바빠요.|거절할 때 sorry를 먼저 말합니다.
How about Saturday?|토요일은 어때요?|다른 제안을 할 때 how about을 씁니다.
Saturday is good.|토요일 좋아요.|제안을 받아들이는 말입니다.`,
      `두 사람은 언제 만나나요?|토요일 두 시|금요일 두 시: 금요일은 여자가 바쁘다고 했습니다.; 토요일 열두 시: twelve가 아니라 two라고 했습니다.|Saturday is good.과 At two o'clock.을 합치면 됩니다.`,
      `How about Monday?|월요일은 어때요?|Monday is good.|I'm Monday.: ‘나는 월요일이다’라는 말이 됩니다.; It's Monday today.: 오늘의 요일을 말하는 대답입니다.|좋으면 요일 뒤에 is good을 붙입니다.
What time is it now?|지금 몇 시예요?|It's four o'clock.|It's on Thursday.: 요일을 말하는 대답입니다.; At home.: 장소를 말하는 대답입니다.|시각으로 답합니다.`),
    speakUp("Make a plan", "말하기: 약속 잡기", "요일과 시각을 정해 약속합니다.",
      `두 가지만 확인하세요: 요일과 시각을 한 번 더 말하며 확인하면 실수가 없습니다. Friday at seven?처럼요.`,
      "Are you free on …? / How about … at …?", "요일은 on, 시각은 at으로 자동으로 나올 때까지 반복하세요.",
      `Are you free on Sunday?|일요일에 시간 있어요?|free에 힘을 줍니다.
How about three o'clock?|세 시는 어때요?|끝을 살짝 올립니다.
My birthday is in June.|제 생일은 6월이에요.|달 앞에는 in입니다.
What day is it today?|오늘은 무슨 요일이에요?|day에 힘을 줍니다.`,
      `When do you study English?|언제 영어를 공부해요?|On Monday and Friday.|In my room.: 어디에서인지에 대한 대답입니다.; With my friend.: 누구와인지에 대한 대답입니다.|언제인지 물었으니 요일로 답합니다.`,
      `When is your birthday?|생일이 있는 달을 말하세요.|in => in과 달; my birthday, it's, it is => 문장으로 말하기|My birthday is in April.|제 생일은 4월이에요.|달 앞에 in을 썼습니다.
When are you free?|시간 있는 요일을 말하세요.|on => on과 요일; i'm, i am => I am 문장|I'm free on Saturday.|저는 토요일에 시간이 있어요.|요일 앞에 on을 썼습니다.`),
    write("An invitation", "쓰기: 초대 메시지", "만날 날과 시간을 정하는 메시지를 씁니다.",
      `메시지에 꼭 들어갈 것: 무엇을, 무슨 요일에, 몇 시에. 하나라도 빠지면 상대가 다시 물어야 합니다.`,
      "on + 요일, at + 시각", "보내기 전에 요일과 시각이 모두 있는지 확인하세요.",
      `Are you free {on} Sunday?|일요일에 시간 있어요?|요일 앞에는 on입니다.|!at: at은 시각 앞에 씁니다.
Let's meet {at} five.|다섯 시에 만나요.|시각 앞에는 at입니다.|!on: on은 요일 앞에 씁니다.
{When} is the party?|파티가 언제예요?|때를 묻는 말은 when입니다.|Where: where는 장소를 묻습니다.`,
      `몇 시예요?|What time is it? / What time is it now?|what time으로 시각을 묻습니다.
오늘은 월요일이에요.|Today is Monday / It is Monday today / It is Monday|요일의 첫 글자는 대문자로 씁니다.`,
      `Invite a friend. Write the day and the time.|친구를 초대하는 메시지를 쓰세요. 요일과 시각을 넣으세요.|9|on, tomorrow, today => 날; at => at과 시각|Hi, Tom! Are you free on Saturday? Let's have lunch at twelve.|시간이 있는지 묻고 요일과 시각을 알려 주었습니다.`),
  ]),

  unit("Weather and clothes", "날씨와 옷", "날씨를 말하고 옷에 대해 이야기합니다.", [
    words("Weather", "날씨", "날씨를 나타내는 말을 익힙니다.",
      `y를 붙이면 날씨: rain(비)에 y를 붙이면 rainy(비 오는), sun(해)은 sunny(맑은), cloud(구름)는 cloudy(흐린)가 됩니다.`,
      `weather|날씨|웨더|th에서 혀끝을 내밀고 울립니다.|The weather is nice.|날씨가 좋아요.
sunny|맑은, 해가 나는|써니|sun의 n을 하나 더 씁니다.|It is sunny today.|오늘은 맑아요.
cloudy|흐린|클라우디|ou를 [아우]로 읽습니다.|It is cloudy.|날이 흐려요.
rainy|비 오는|레이니|r에서 혀끝을 대지 마세요.|I like rainy days.|저는 비 오는 날을 좋아해요.
windy|바람 부는|윈디|w에서 입술을 내미세요.|It is very windy.|바람이 많이 불어요.`),
    pattern("It's cold", "날씨가 추워요", "날씨를 말합니다.",
      `날씨도 it으로: 시각처럼 날씨도 It's로 시작합니다. The weather is cold.보다 It's cold.가 훨씬 자주 쓰입니다.
나와 날씨: It's cold.는 날씨가 춥다는 말, I'm cold.는 내가 춥다는 말입니다.`,
      "It's + 날씨. / How's the weather?", "날씨는 It's, 내 느낌은 I'm으로 시작하세요.",
      `{It's} cold today.|오늘은 추워요.|날씨는 it으로 말합니다.|!Its: 점이 없는 its는 ‘그것의’입니다.; !Is: 질문이 아니므로 it이 먼저 와야 합니다.
How is the {weather}?|날씨가 어때요?|weather는 ‘날씨’입니다.|!whether: 소리는 같지만 ‘~인지 아닌지’라는 다른 낱말입니다.; !winter: 겨울은 how로 이렇게 묻지 않습니다.
It is {rainy} today.|오늘은 비가 와요.|is 뒤에는 날씨를 나타내는 rainy가 옵니다.|!rain: ‘비’라는 이름입니다. is 뒤에는 rainy를 씁니다.; !a rainy: 뒤에 day가 없으므로 a를 쓰지 않습니다.
It {isn't} hot.|덥지 않아요.|isn't로 아니라고 말합니다.|!don't: hot은 상태이므로 isn't입니다.; !no: 문장 안에서는 not이나 isn't를 씁니다.
{Is it} sunny in Busan?|부산은 맑아요?|is를 앞으로 보내 물었습니다.|!It: is가 빠졌습니다.; !Does it: sunny는 상태이므로 is로 묻습니다.`),
    words("Seasons", "계절", "계절과 자연을 나타내는 말을 익힙니다.",
      `가을은 두 가지: 미국에서는 fall, 영국에서는 autumn이라고 합니다. fall에는 ‘떨어지다’라는 뜻도 있어 낙엽을 떠올리면 쉽습니다.`,
      `spring|봄|스프링|한 박자로 빠르게 읽습니다.|Spring is warm.|봄은 따뜻해요.
summer|여름|써머|u를 ‘어’로 읽습니다.|I swim in summer.|저는 여름에 수영해요.
fall|가을, 떨어지다|폴|a를 ‘오’로 읽습니다.|Fall is my favorite season.|가을은 제가 가장 좋아하는 계절이에요.
snow|눈 (하늘에서 내리는)|스노우|얼굴의 눈은 eye입니다.|I love snow.|저는 눈을 정말 좋아해요.
sky|하늘|스카이|y를 [아이]로 읽습니다.|Look at the sky!|하늘을 보세요!`),
    talk("How's the weather?", "듣기: 날씨가 어때요?", "전화로 날씨를 묻는 대화를 듣습니다.",
      `날씨는 가장 안전한 대화 주제: 모르는 사람과도 날씨 이야기로 시작하면 편합니다. Nice day!라고만 해도 훌륭한 인사입니다.`,
      "How's the weather? - It's + 날씨.", "두 도시의 날씨가 다릅니다. 도시와 날씨를 짝지어 들으세요.",
      `W|Hi, Dad! How's the weather in Seoul?|아빠! 서울 날씨는 어때요?
M|It's cold and windy.|춥고 바람이 불어.
W|Really? It's sunny here in Jeju.|정말요? 여기 제주는 맑아요.
M|Oh, that's nice!|오, 좋겠다!`,
      `How's the weather in Seoul?|서울 날씨는 어때요?|How's는 How is를 줄인 말입니다.
It's cold and windy.|춥고 바람이 불어요.|and로 두 가지 날씨를 이었습니다.
It's sunny here.|여기는 맑아요.|here는 말하는 사람이 있는 곳입니다.
That's nice!|좋네요!|상대의 말에 맞장구치는 말입니다.`,
      `서울의 날씨는 어떤가요?|춥고 바람이 분다|맑다: 맑은 곳은 제주입니다.; 비가 온다: rainy라는 말은 나오지 않습니다.|아빠가 It's cold and windy.라고 했습니다.
여자는 어디에 있나요?|제주|서울: 서울에는 아빠가 있습니다.; 부산: Busan이라는 말은 나오지 않습니다.|here in Jeju라고 했습니다.`,
      `How's the weather?|날씨가 어때요?|It's cloudy.|I'm fine.: 안부를 물었을 때의 대답입니다.; It's Monday.: 요일을 말하는 대답입니다.|날씨는 It's로 답합니다.`),
    words("Clothes", "옷", "입는 것의 이름을 익힙니다.",
      `shirt, coat, shoes, pants는 이미 배웠습니다: 이제 나머지를 채워 옷장을 완성합니다.`,
      `clothes|옷|클로우즈|th는 거의 들리지 않습니다. 언제나 s가 붙습니다.|I need new clothes.|저는 새 옷이 필요해요.
jacket|재킷, 짧은 외투|재킷|coat보다 짧습니다.|This jacket is warm.|이 재킷은 따뜻해요.
skirt|치마|스커트|shirt와 첫소리만 다릅니다.|She has a long skirt.|그녀는 긴 치마가 있어요.
jeans|청바지|진즈|바지이므로 언제나 s가 붙습니다.|I like blue jeans.|저는 파란 청바지를 좋아해요.
cap|앞에 챙이 있는 모자|캡|hat은 모자 전체, cap은 야구 모자입니다.|He has a black cap.|그는 검은 모자가 있어요.`),
    pattern("I'm wearing", "저는 ~을 입고 있어요", "지금 입고 있는 것을 말합니다.",
      `지금 하고 있는 일은 ing: 동작 말에 ing를 붙이고 앞에 am, are, is를 놓으면 ‘~하고 있다’입니다. wear(입다)는 I'm wearing이 됩니다.
wear 하나로 다 됩니다: 한국어는 옷은 입고, 신발은 신고, 모자는 쓰지만 영어는 모두 wear입니다.`,
      "am / are / is + 동작 말ing", "am, are, is와 ing는 언제나 함께 다닙니다. 하나만 있으면 틀린 문장입니다.",
      `I'm {wearing} a coat.|저는 외투를 입고 있어요.|I'm이 있으므로 ing를 붙입니다.|!wear: I'm 뒤에는 wearing이 와야 합니다.; !wears: I'm 뒤에는 ing가 붙은 모양이 옵니다.
She {is} wearing a hat.|그녀는 모자를 쓰고 있어요.|she에는 is를 씁니다.|!are: she의 짝은 is입니다.; !does: ing와 함께 쓰는 것은 is입니다.
{Are} you wearing socks?|양말을 신고 있어요?|you에는 are를 씁니다.|!Do: ing가 있으므로 are로 묻습니다.; !Is: is는 you와 쓰지 않습니다.
He is wearing {jeans}.|그는 청바지를 입고 있어요.|jeans에는 a를 붙이지 않습니다.|!a jeans: jeans는 언제나 여럿으로 봅니다.; !jean: 바지는 언제나 s가 붙습니다.
I'm {not} wearing gloves.|저는 장갑을 끼고 있지 않아요.|am 뒤에 not을 넣습니다.|!no: 문장 안에서는 not을 씁니다.; !don't: am이 있으므로 not만 씁니다.`),
    words("Actions right now", "지금 하는 동작", "ing를 붙여 말하기 좋은 동작을 익힙니다.",
      `창밖을 보며 연습: 보이는 사람마다 He is running. She is talking.이라고 말해 보세요. 가장 좋은 ing 연습입니다.`,
      `wear|입다, 신다, 쓰다|웨어|where와 소리가 같습니다.|I wear glasses.|저는 안경을 써요.
swim|수영하다|스윔|한 박자로 읽습니다.|I can swim.|저는 수영할 수 있어요.
dance|춤추다|댄스|a에서 입을 크게 벌립니다.|We dance together.|우리는 함께 춤춰요.
smile|미소 짓다|스마일|i를 [아이]로 읽습니다.|Smile, please!|웃어 주세요!
cry|울다|크라이|y를 [아이]로 읽습니다.|Don't cry.|울지 마세요.`),
    pattern("What are you doing?", "뭐 하고 있어요?", "지금 하고 있는 일을 묻고 답합니다.",
      `지금과 매일: I read.는 ‘(늘) 읽어요’, I'm reading.은 ‘(지금) 읽고 있어요’입니다. 한국어의 ‘~고 있어요’가 ing입니다.
What are you doing?은 전화할 때 자주: ‘뭐 해?’에 해당하는 말입니다.`,
      "What are you doing? - I'm + 동작 말ing.", "‘지금’이라는 뜻이 있으면 ing를 떠올리세요.",
      `What are you {doing}?|뭐 하고 있어요?|are가 있으므로 doing입니다.|!do: are 뒤에는 ing가 붙은 모양이 옵니다.; !does: does는 are와 함께 쓰지 않습니다.
I {am} reading a book.|저는 책을 읽고 있어요.|ing 앞에는 am이 필요합니다.|!do: ing와 함께 쓰는 것은 am입니다.; !is: I의 짝은 am입니다.
They are {eating} dinner.|그들은 저녁을 먹고 있어요.|are 뒤이므로 eating입니다.|!eat: are 뒤에는 eating이 와야 합니다.; !eats: they와 eats는 짝이 아닙니다.
He {is sleeping} now.|그는 지금 자고 있어요.|now는 ‘지금’이므로 ing를 씁니다.|!sleeping: 다리가 되는 is가 빠졌습니다.; !is sleep: sleep에 ing가 필요합니다.
{Is} she working today?|그녀는 오늘 일하고 있어요?|she에는 is를 씁니다.|!Does: working에 ing가 있으므로 is입니다.; !Are: she의 짝은 is입니다.`),
    words("Dressing for the weather", "날씨와 준비물", "날씨에 맞춰 준비하는 말을 익힙니다.",
      `외출 전에: Take an umbrella.(우산 챙기세요) 여기서 take는 ‘가지고 가다’입니다.`,
      `boots|장화, 부츠|부츠|oo를 길게 읽습니다.|I wear boots in the snow.|저는 눈 올 때 부츠를 신어요.
scarf|목도리|스카프|ar에서 혀를 맙니다.|This scarf is so soft.|이 목도리는 정말 부드러워요.
take|가지고 가다, 타다|테익|뜻이 아주 많은 낱말입니다.|Take your umbrella.|우산을 가지고 가세요.
outside|밖에, 바깥|아웃싸이드|out(밖)과 side(쪽)를 합친 말입니다.|It is cold outside.|밖이 추워요.
inside|안에, 안쪽|인싸이드|outside의 반대입니다.|Let's go inside.|안으로 들어가요.`),
    story("A snowy day", "읽기: 눈 오는 날", "날씨와 지금 하는 일에 대한 글을 읽습니다.",
      `ing를 찾으세요: 이 글은 지금 눈앞에서 일어나는 일을 말합니다. ing가 붙은 낱말마다 누가 하는지 확인하세요.`,
      "It is + 날씨. / 사람 + is / are + 동작ing.", "사람마다 무엇을 하고 있는지 짝지어 보세요.",
      `It is cold today. Look! It is snowing!
The children are playing outside.
My sister is wearing a red scarf. She is so happy.
My dad is making hot tea.
I am inside. I am looking out the window.`,
      `The children are playing outside.|아이들이 밖에서 놀고 있어요.|children은 여럿이므로 are입니다.
She is wearing a red scarf.|그녀는 빨간 목도리를 하고 있어요.|목도리에도 wear를 씁니다.
My dad is making hot tea.|아빠는 뜨거운 차를 만들고 있어요.|make에서 e를 빼고 ing를 붙입니다.
It is snowing!|눈이 와요!|snow도 동작 말로 써서 ing를 붙일 수 있습니다.`,
      `아빠는 무엇을 하고 있나요?|차를 만들고 있다|밖에서 놀고 있다: 밖에서 노는 것은 아이들입니다.; 창밖을 보고 있다: 창밖을 보는 것은 글쓴이입니다.|My dad is making hot tea.라고 했습니다.
글쓴이는 어디에 있나요?|집 안|밖: 밖에는 아이들이 있습니다.; 학교: school이라는 말은 나오지 않습니다.|I am inside.라고 했습니다.`),
    talk("What are you wearing?", "듣기: 뭐 입고 있어요?", "처음 만날 사람을 찾는 대화를 듣습니다.",
      `사람을 찾을 때: 옷의 색과 종류를 말하면 쉽게 알아볼 수 있습니다. 색과 옷 이름을 함께 들으세요.`,
      "I'm wearing + (a) + 색 + 옷.", "색과 옷을 한 덩어리로 기억하며 들으세요.",
      `M|Hello? I'm at the station. Where are you?|여보세요? 저 역에 있어요. 어디세요?
W|I'm in front of the bank. What are you wearing?|은행 앞이에요. 뭐 입고 계세요?
M|I'm wearing a blue jacket and a white cap.|파란 재킷이랑 흰 모자요.
W|Oh, I see you!|아, 보이네요!`,
      `What are you wearing?|뭐 입고 있어요?|지금 입은 것을 물으므로 ing입니다.
I'm wearing a blue jacket.|저는 파란 재킷을 입고 있어요.|a, 색, 옷의 순서입니다.
I'm in front of the bank.|저는 은행 앞에 있어요.|in front of는 ‘~ 앞에’입니다.
Oh, I see you!|아, 보이네요!|상대를 찾았을 때 하는 말입니다.`,
      `남자의 재킷은 무슨 색인가요?|파란색|흰색: 흰색은 모자입니다.; 검은색: black이라는 말은 나오지 않습니다.|a blue jacket이라고 했습니다.
여자는 어디에 있나요?|은행 앞|역 안: 역에 있는 사람은 남자입니다.; 가게 뒤: 대화에 나오지 않는 장소입니다.|in front of the bank라고 했습니다.`,
      `What are you doing?|뭐 하고 있어요?|I'm watching TV.|I'm a teacher.: 직업을 묻는 What do you do?의 대답입니다.; I watch TV every day.: 지금이 아니라 늘 하는 일을 말했습니다.|지금 하는 일은 ing로 답합니다.`),
    speakUp("Weather talk", "말하기: 날씨와 옷 이야기", "오늘의 날씨와 입은 옷을 말합니다.",
      `창밖을 보고 거울을 보세요: 날씨 한 문장, 옷 한 문장이면 오늘의 말하기 연습이 끝납니다.`,
      "It's + 날씨. I'm wearing + 옷.", "It's와 I'm을 구별해서 시작하세요.",
      `It's sunny and warm today.|오늘은 맑고 따뜻해요.|sunny와 warm에 힘을 줍니다.
I'm wearing a white shirt.|저는 흰 셔츠를 입고 있어요.|wearing의 끝은 받침 ㅇ입니다.
What are you doing now?|지금 뭐 하고 있어요?|doing에 힘을 줍니다.
Take your umbrella, please.|우산을 가지고 가세요.|챙겨 주는 다정한 말입니다.`,
      `It's very cold outside.|밖이 아주 추워요.|I need a coat.|I'm a coat.: ‘나는 외투다’라는 말이 됩니다.; It's hot, too.: 춥다는 말과 어울리지 않습니다.|추우니 외투가 필요하다고 답했습니다.`,
      `How's the weather today?|오늘의 날씨를 말하세요.|it's, it is => It's로 시작; sunny, cloudy, rainy, windy, cold, hot, warm, cool, snowing, raining, nice, good => 날씨 말|It's cloudy and cool today.|오늘은 흐리고 시원해요.|It's 뒤에 날씨 두 가지를 이었습니다.
What are you wearing?|입고 있는 옷을 말하세요.|wearing => wearing 쓰기; i'm, i am => I am 쓰기|I'm wearing jeans and a black shirt.|저는 청바지와 검은 셔츠를 입고 있어요.|jeans에는 a가 없고 shirt에는 a가 있습니다.`),
    write("A postcard", "쓰기: 엽서 쓰기", "날씨와 지금 하는 일을 엽서에 씁니다.",
      `엽서의 틀: 인사, 지금 있는 곳, 날씨, 하고 있는 일, 끝인사. 한 가지에 한 문장이면 됩니다.`,
      "I'm in … It's … I'm …ing.", "ing 앞에 am, are, is가 있는지 확인하세요.",
      `{It's} hot today.|오늘은 더워요.|날씨는 it으로 말합니다.|!Its: 점이 있어야 It is의 뜻이 됩니다.
I {am} drinking juice.|저는 주스를 마시고 있어요.|ing 앞에는 am이 필요합니다.|!do: ing와는 am을 씁니다.
She is {wearing} a hat.|그녀는 모자를 쓰고 있어요.|is 뒤이므로 ing입니다.|!wear: is 뒤에는 wearing이 와야 합니다.`,
      `날씨가 어때요?|How is the weather? / What is the weather like?|how is 뒤에 the weather를 씁니다.
저는 책을 읽고 있어요.|I am reading a book|지금 하는 일은 am과 ing를 씁니다.`,
      `Write a postcard: where you are, the weather, what you are doing.|지금 있는 곳, 날씨, 하고 있는 일을 엽서에 쓰세요.|10|it is, it's => 날씨 문장; i am, i'm => I am 문장|Hi, Mom! I'm in Jeju. It's sunny and warm. I'm eating oranges!|있는 곳, 날씨, 하는 일을 차례로 썼습니다.`),
  ]),

  unit("Getting around", "길 찾기와 교통", "길을 묻고, 표를 사고, 표지판을 읽습니다.", [
    words("Transport", "탈것", "교통수단 이름을 익힙니다.",
      `by로 말하기: ‘버스로’는 by bus, ‘기차로’는 by train입니다. a나 the를 쓰지 않습니다. 걸어서만은 on foot입니다.`,
      `subway|지하철|써브웨이|영국에서는 underground라고 합니다.|I take the subway to work.|저는 지하철로 일하러 가요.
taxi|택시|택시|cab이라고도 합니다.|Let's take a taxi.|택시를 타요.
plane|비행기|플레인|airplane을 줄인 말입니다.|The plane is late.|비행기가 늦어요.
ticket|표|티킷|앞쪽 [티]에 힘을 줍니다.|Two tickets, please.|표 두 장 주세요.
drive|운전하다|쥬라이브|dr을 ‘쥬’에 가깝게 붙여 읽습니다.|I drive to work.|저는 운전해서 일하러 가요.`),
    pattern("How do I get to …?", "~에 어떻게 가요?", "길을 묻습니다.",
      `get to는 ‘~에 닿다’: How do I get to the station?은 ‘역에 어떻게 가요?’입니다. 장소 이름만 바꾸면 어디든 물을 수 있습니다.
먼저 Excuse me: 모르는 사람에게 길을 물을 때는 반드시 Excuse me로 시작하세요.`,
      "Excuse me. How do I get to + 장소?", "How do I get to까지 한 덩어리로 외우고 장소만 바꾸세요.",
      `{How} do I get to the park?|공원에 어떻게 가요?|방법을 물으므로 how입니다.|!Who: who는 ‘누구’입니다.; When: ‘언제’를 묻는 말이 됩니다.
How do I get {to} the station?|역에 어떻게 가요?|get to가 ‘~에 도착하다’입니다.|!at: 가는 방향에는 to를 씁니다.; !on: 가는 방향에는 to를 씁니다.
How {do} I get to the bank?|은행에 어떻게 가요?|동작 말 get이 있으므로 do로 묻습니다.|!am: get 앞에서는 do를 씁니다.; !does: I와는 do를 씁니다.
{Excuse} me. Where is the hotel?|실례합니다. 호텔이 어디예요?|말을 걸 때는 Excuse me입니다.|!Sorry: Sorry me라고는 하지 않습니다.; !Thank: Thank me는 ‘나에게 고맙다’는 말이 됩니다.
Is it {far} from here?|여기서 멀어요?|far는 ‘먼’입니다.|!for: 철자가 비슷하지만 ‘~을 위해’입니다.; !fur: ‘동물의 털’이라는 다른 낱말입니다.`),
    words("Directions", "방향", "길을 알려 주는 말을 익힙니다.",
      `손과 함께 외우기: 왼손을 들며 left, 오른손을 들며 right라고 말해 보세요. 왼손 엄지와 검지를 펴면 L 모양이 됩니다. L은 left의 첫 글자입니다.`,
      `left|왼쪽|레프트|혀끝을 대고 l로 시작합니다.|Turn left here.|여기서 왼쪽으로 도세요.
straight|똑바로|스츄레잇|gh는 읽지 않습니다.|Go straight, please.|똑바로 가 주세요.
turn|돌다|턴|ur에서 혀를 뒤로 당깁니다.|Turn right at the bank.|은행에서 오른쪽으로 도세요.
corner|모퉁이|코너|or에서 혀를 맙니다.|The store is on the corner.|가게는 모퉁이에 있어요.
far|먼|파|ar에서 입을 크게 벌리고 혀를 맙니다.|It is not far.|멀지 않아요.`),
    pattern("Go straight, turn left", "똑바로 가서 왼쪽으로", "길을 알려 줍니다.",
      `동작 말로 바로 시작: 길을 알려 줄 때도 Go, Turn처럼 동작 말로 시작합니다. 명령이 아니라 친절한 안내입니다.
at은 도는 지점: Turn left at the bank.는 ‘은행에서 왼쪽으로 도세요’입니다.`,
      "Go straight. / Turn left / right at + 장소.", "움직임(go, turn), 방향, 지점의 순서로 말하세요.",
      `{Turn} right at the corner.|모퉁이에서 오른쪽으로 도세요.|turn은 ‘돌다’입니다.|!Turns: 안내할 때는 s를 붙이지 않습니다.; !Return: return은 ‘돌아오다’라서 right와 쓰지 않습니다.
Go {straight}.|똑바로 가세요.|straight는 ‘똑바로’입니다.|!street: street는 ‘길’이라는 이름입니다.; !strong: strong은 ‘힘센’입니다.
Turn left {at} the bank.|은행에서 왼쪽으로 도세요.|도는 지점에는 at을 씁니다.|!of: of는 ‘~의’입니다.; !to: 도는 지점을 말하므로 at입니다.
It is on {your} right.|오른쪽에 있어요.|on your right는 ‘당신의 오른쪽에’입니다.|!you: ‘당신의’는 your입니다.; !the your: the와 your를 함께 쓰지 않습니다.
{Don't} turn left.|왼쪽으로 돌지 마세요.|하지 말라는 말은 Don't로 시작합니다.|!No: 동작 말 앞에는 Don't를 씁니다.; !Isn't: turn은 동작 말이므로 Don't입니다.`),
    talk("Asking the way", "듣기: 길 묻기", "길을 묻고 안내를 따라가는 대화를 듣습니다.",
      `되풀이해서 확인하기: 안내를 들은 뒤 Go straight, then left?처럼 짧게 되말하면 틀리지 않습니다.`,
      "How do I get to …? - Go … Turn …", "방향이 나오면 손가락으로 허공에 길을 그리며 들으세요.",
      `M|Excuse me. How do I get to the library?|실례합니다. 도서관에 어떻게 가요?
W|Go straight and turn left at the bank.|똑바로 가다가 은행에서 왼쪽으로 도세요.
M|Turn left at the bank. Is it far?|은행에서 왼쪽이요. 멀어요?
W|No, it's five minutes on foot.|아니요, 걸어서 5분이에요.`,
      `Go straight and turn left.|똑바로 가다가 왼쪽으로 도세요.|and로 두 동작을 이었습니다.
Turn left at the bank.|은행에서 왼쪽으로 도세요.|at 뒤에 도는 지점을 말합니다.
Is it far?|멀어요?|거리를 묻는 말입니다.
It's five minutes on foot.|걸어서 5분이에요.|on foot은 ‘걸어서’입니다.`,
      `남자가 가려는 곳은 어디인가요?|도서관|은행: 은행은 도는 지점입니다.; 역: station이라는 말은 나오지 않습니다.|How do I get to the library?라고 물었습니다.
은행에서 어느 쪽으로 가야 하나요?|왼쪽|오른쪽: right라는 말은 나오지 않습니다.; 똑바로: 은행까지는 똑바로 가고, 은행에서는 돕니다.|turn left at the bank라고 했습니다.`,
      `Is the station far?|역이 멀어요?|No, it's near here.|No, I'm not far.: 역은 it으로 말합니다.; Yes, turn right.: 거리를 묻는 질문의 대답이 아닙니다.|가깝다고 답했습니다.`),
    words("Signs", "표지판", "거리와 건물에서 보는 표지판 말을 익힙니다.",
      `표지판은 대문자로: EXIT, PUSH처럼 전부 대문자로 쓰는 일이 많습니다. 소문자로 배운 낱말을 대문자로도 알아볼 수 있어야 합니다.`,
      `exit|출구|엑짓|x가 [ㄱㅈ]처럼 울립니다.|Where is the exit?|출구가 어디예요?
push|미세요|푸쉬|문에 가장 많이 붙어 있는 말입니다.|Push the door.|문을 미세요.
pull|당기세요|풀|full(가득 찬)과 달리 입술을 붙였다 떼며 시작합니다.|Pull the door, please.|문을 당기세요.
danger|위험|데인저|a를 [에이]로 읽습니다.|Danger! Don't swim here.|위험! 여기서 수영하지 마세요.
closed|닫힌, 영업 끝|클로우즈드|open의 반대로 가게 문에 걸려 있습니다.|The bank is closed today.|은행은 오늘 닫았어요.`),
    pattern("You can't park here", "여기 ~하면 안 돼요", "해도 되는 일과 안 되는 일을 말합니다.",
      `can은 허락도 됩니다: You can sit here.는 ‘여기 앉아도 돼요’입니다. can't는 ‘~하면 안 돼요’입니다.
표지판의 No …ing: NO SMOKING은 ‘담배 피우지 마세요’, NO PARKING은 ‘주차하지 마세요’입니다. No 뒤에 ing가 옵니다.`,
      "You can / can't + 동작 말. / No + 동작ing", "can과 can't 뒤에는 언제나 원래 모양의 동작 말이 옵니다.",
      `You {can't} park here.|여기 주차하면 안 돼요.|can't는 ‘~하면 안 된다’입니다.|!aren't: park는 여기서 동작 말이므로 can't입니다.; !not: can이 빠졌습니다.
You can {sit} here.|여기 앉아도 돼요.|can 뒤에는 원래 모양이 옵니다.|!sits: can 뒤에는 s를 붙이지 않습니다.; !sitting: can 뒤에는 ing를 붙이지 않습니다.
{Can} I take a picture?|사진 찍어도 돼요?|허락을 구할 때 Can I로 묻습니다.|!Am: 뒤에 동작 말이 있으므로 can입니다.; !Does: I와는 쓰지 않습니다.
No {smoking}.|담배 피우지 마세요.|표지판에서는 No 뒤에 ing가 붙은 말을 씁니다.|!smoke don't: 순서와 모양이 모두 틀렸습니다.; !smoked: No 뒤에는 smoking을 씁니다.
You {can} eat inside.|안에서 먹어도 돼요.|허락하는 말이므로 can입니다.|!are: 뒤에 eat이 있으므로 can입니다.; !cans: can은 모양이 바뀌지 않습니다.`),
    words("At the station", "역과 정류장", "대중교통을 탈 때 필요한 말을 익힙니다.",
      `get on과 get off: 버스나 기차에 ‘타다’는 get on, ‘내리다’는 get off입니다. on과 off는 전등의 켜짐, 꺼짐과 같은 말입니다.`,
      `get on|타다|게론|버스, 기차, 비행기에 씁니다.|Get on the bus here.|여기서 버스를 타세요.
get off|내리다|게로프|off에서 윗니를 쓰세요.|Get off at the next stop.|다음 정류장에서 내리세요.
next|다음의|넥스트|끝의 t는 가볍게 냅니다.|The next train is at five.|다음 기차는 다섯 시예요.
minute|분|미닛|둘 이상이면 minutes입니다.|Wait a minute, please.|잠깐만 기다려 주세요.
line|노선, 줄|라인|지하철 노선은 Line 2처럼 말합니다.|Take Line 2.|2호선을 타세요.`),
    words("Travel words", "여행에 필요한 말", "여행할 때 꼭 필요한 낱말을 익힙니다.",
      `몸에 지니는 것들: passport와 bag은 언제나 가까이에 두세요. 잃어버렸을 때는 I lost my passport.라고 말합니다.`,
      `passport|여권|패스포트|a에서 입을 크게 벌립니다.|Here is my passport.|여기 제 여권이에요.
suitcase|여행 가방|숫케이스|큰 여행 가방입니다. 한국어의 ‘캐리어’입니다.|My suitcase is very heavy.|제 여행 가방은 아주 무거워요.
travel|여행하다|츄래블|tr을 ‘츄’에 가깝게 읽습니다.|I travel by train.|저는 기차로 여행해요.
trip|여행|츄립|짧은 여행에 씁니다.|Have a good trip!|여행 잘 다녀오세요!
lost|길을 잃은, 잃어버린|로스트|‘길을 잃었어요’는 I'm lost.입니다.|Excuse me, I'm lost.|실례합니다, 길을 잃었어요.`),
    story("Getting to Anna's house", "읽기: 애나의 집 가는 길", "길 안내 메시지를 읽습니다.",
      `그림으로 바꾸기: 한 문장을 읽을 때마다 종이에 선을 하나씩 그으세요. 마지막에 집이 나타납니다.`,
      "Take … / Get off at … / Turn …", "Take, Get off, Turn처럼 동작 말로 시작하는 문장을 차례로 따라가세요.",
      `Hi! This is the way to my house.
Take Line 3. Get off at City Park Station.
Go to Exit 2. Go straight and turn right at the bank.
My house is next to the flower shop.
See you at six! Anna`,
      `Get off at City Park Station.|시티 파크 역에서 내리세요.|내리는 곳에는 at을 씁니다.
Go to Exit 2.|2번 출구로 가세요.|출구 번호는 Exit 뒤에 말합니다.
Turn right at the bank.|은행에서 오른쪽으로 도세요.|도는 지점에 at을 씁니다.
It is next to the flower shop.|그것은 꽃집 옆에 있어요.|next to는 ‘~ 옆에’입니다.`,
      `몇 번 출구로 나가야 하나요?|2번|3번: 3은 지하철 노선(Line 3)입니다.; 6번: six는 만나는 시각입니다.|Go to Exit 2.라고 했습니다.
애나의 집은 어디에 있나요?|꽃집 옆|은행 옆: 은행은 오른쪽으로 도는 지점입니다.; 역 안: 역에서는 내리기만 합니다.|next to the flower shop이라고 했습니다.`),
    talk("Buying a ticket", "듣기: 표 사기", "역에서 표를 사는 대화를 듣습니다.",
      `One way or round trip?: 편도인지 왕복인지 묻는 말입니다. one way는 가는 것만, round trip은 갔다 오는 것입니다.`,
      "A ticket to …, please.", "어디로, 몇 장, 몇 시인지 세 가지를 잡으세요.",
      `W|Next, please!|다음 분이요!
M|Two tickets to Busan, please.|부산 가는 표 두 장 주세요.
W|One way or round trip?|편도요, 왕복이요?
M|One way. What time is the next train?|편도요. 다음 기차는 몇 시예요?
W|It's at four fifteen.|4시 15분이에요.`,
      `Two tickets to Busan, please.|부산 가는 표 두 장 주세요.|표, to, 갈 곳의 순서입니다.
One way or round trip?|편도요, 왕복이요?|둘 중 하나를 골라 답합니다.
What time is the next train?|다음 기차는 몇 시예요?|next는 ‘다음의’입니다.
It's at four fifteen.|4시 15분이에요.|시와 분을 나란히 읽습니다.`,
      `남자는 표를 몇 장 샀나요?|두 장|한 장: one way의 one은 편도라는 뜻입니다.; 네 장: four는 시각입니다.|Two tickets라고 했습니다.
다음 기차는 몇 시인가요?|4시 15분|4시 50분: fifty가 아니라 fifteen이라고 했습니다.; 5시 4분: 순서가 바뀌었습니다.|at four fifteen이라고 했습니다.`,
      `One way or round trip?|편도요, 왕복이요?|Round trip, please.|Yes, please.: 하나를 고르는 질문에는 yes로 답하지 않습니다.; By bus.: 무엇을 타는지에 대한 대답입니다.|or로 물으면 하나를 고릅니다.`),
    speakUp("Ask for directions", "말하기: 길 물어보기", "길을 묻고 알려 줍니다.",
      `말이 막히면 지도를 보여 주세요: 전화기의 지도를 가리키며 How do I get here?라고 하면 됩니다. 말은 짧아도 통합니다.`,
      "How do I get to …? / Go straight. Turn …", "장소 이름을 가장 크고 분명하게 말하세요.",
      `How do I get to the airport?|공항에 어떻게 가요?|airport에 힘을 줍니다.
Go straight and turn right.|똑바로 가다가 오른쪽으로 도세요.|두 동작을 and로 잇습니다.
Is this seat free?|이 자리 비었어요?|free는 여기서 ‘비어 있는’입니다.
Excuse me, I'm lost.|실례합니다, 길을 잃었어요.|도움을 구하는 첫마디입니다.`,
      `How do you go to school?|학교에 어떻게 가요?|By bus.|At eight.: 몇 시인지에 대한 대답입니다.; To school.: 어떻게인지를 묻는 말입니다.|방법을 물었으니 by와 탈것으로 답합니다.`,
      `Excuse me. How do I get to the bank?|은행까지 가는 길을 자유롭게 알려 주세요.|go, turn, take => 움직임; straight, left, right, next to, line, bus => 방향이나 탈것|Go straight and turn left. It's next to the hotel.|똑바로 가다가 왼쪽으로 도세요. 호텔 옆에 있어요.|움직임을 말하고 마지막에 위치를 알려 주었습니다.`),
    write("Directions", "쓰기: 길 안내 쓰기", "우리 집에 오는 길을 씁니다.",
      `한 문장에 한 동작: 길 안내는 짧게 끊어 쓸수록 좋습니다. 한 문장에 여러 동작을 넣으면 헷갈립니다.`,
      "Take … Get off at … Turn …", "문장마다 동작 말로 시작했는지 확인하세요.",
      `Turn {left} at the corner.|모퉁이에서 왼쪽으로 도세요.|왼쪽은 left입니다.|right: right는 ‘오른쪽’입니다.
Take the bus {to} the station.|역까지 버스를 타세요.|향하는 곳에는 to를 씁니다.|!at: 향하는 곳에는 to입니다.
You {can't} park here.|여기 주차하면 안 돼요.|안 된다는 말은 can't입니다.|!don't can: can은 don't와 함께 쓰지 않습니다.`,
      `역에 어떻게 가요?|How do I get to the station? / How can I get to the station? / How do I go to the station?|How do I get to를 통째로 씁니다.
똑바로 가세요.|Go straight|동작 말로 바로 시작합니다.`,
      `Write how to get to your house or school.|집이나 학교에 오는 길을 쓰세요.|9|go, take, turn, get off, walk => 움직임; left, right, straight, next to, near, at => 방향이나 위치|Take Line 2. Get off at the park. Go straight and turn right.|타고, 내리고, 걷는 순서대로 썼습니다.`),
  ]),

  unit("Shopping", "쇼핑", "값을 묻고, 고르고, 물건을 삽니다.", [
    pattern("How much is it?", "얼마예요?", "값을 묻고 답합니다.",
      `How much는 ‘얼마’: 물건을 가리키며 How much is this?라고 하면 됩니다. 여러 개이면 How much are these?입니다.
How many와의 차이: How many는 개수, How much는 값이나 양을 묻습니다.`,
      "How much is …? - It's + 숫자 + dollars.", "물건이 하나이면 is, 여럿이면 are를 쓰세요.",
      `How {much} is it?|얼마예요?|값을 물을 때는 how much입니다.|!many: many는 개수를 물을 때 씁니다.; !old: ‘몇 살’이라는 질문이 됩니다.
How much {are} these shoes?|이 신발은 얼마예요?|shoes가 여럿이므로 are입니다.|!is: these와 is는 짝이 아닙니다.; !do: 값을 물을 때는 are를 씁니다.
It's ten {dollars}.|10달러예요.|둘 이상이면 dollars입니다.|!dollar: ten 뒤에는 s가 필요합니다.; !a dollar: a는 하나일 때만 씁니다.
How much is {this} shirt?|이 셔츠는 얼마예요?|하나를 가리키므로 this입니다.|!these: these 뒤에는 shirts가 옵니다.; !is: is가 두 번 들어갑니다.
{They're} twenty dollars.|그것들은 20달러예요.|여러 개의 값은 they're로 답합니다.|!Their: 소리는 같지만 ‘그들의’입니다.; !There: 소리는 같지만 ‘저기’입니다.`),
    words("Buying things", "사고파는 말", "물건을 살 때 쓰는 말을 익힙니다.",
      `just looking: 점원이 도와주겠다고 할 때 구경만 하고 싶으면 I'm just looking, thanks.라고 하면 됩니다. 아주 자연스러운 대답입니다.`,
      `buy|사다|바이|bye(잘 가)와 소리가 같습니다.|I want to buy a hat.|저는 모자를 사고 싶어요.
sell|팔다|쎌|buy의 반대입니다.|Do you sell umbrellas?|우산 파세요?
price|값, 가격|프라이스|i를 [아이]로 읽습니다.|The price is good.|가격이 좋네요.
cheap|싼|칩|ea를 길게 읽습니다.|This bag is cheap.|이 가방은 싸요.
expensive|비싼|익스펜씨브|가운데 [펜]에 힘을 줍니다.|It is too expensive.|너무 비싸요.`),
    pattern("Too big, too small", "너무 커요", "too로 맞지 않는 점을 말합니다.",
      `앞에 오면 ‘너무’, 뒤에 오면 ‘~도’: too big은 ‘너무 큰’, Me too는 ‘나도’입니다. 자리로 뜻이 갈립니다.
very와 too: very big은 ‘아주 큰’으로 문제가 없다는 뜻이고, too big은 ‘너무 커서 곤란하다’는 뜻입니다.`,
      "It's too + 상태.", "마음에 들지 않는 이유를 말할 때 too를 쓰세요.",
      `This shirt is {too} big.|이 셔츠는 너무 커요.|곤란할 만큼 크다는 뜻이므로 too입니다.|!to: 소리는 같지만 ‘~로’라는 뜻입니다.; !two: 소리는 같지만 숫자 2입니다.
It's too {expensive}.|너무 비싸요.|too 뒤에는 상태를 나타내는 말이 옵니다.|!price: price는 ‘값’이라는 이름입니다.; !an expensive: too 뒤에는 a나 an을 쓰지 않습니다.
These shoes {are} too small.|이 신발은 너무 작아요.|shoes는 여럿이므로 are입니다.|!is: 여럿이므로 are입니다.; !have: 상태는 are로 말합니다.
Do you have a {small}?|작은 것 있어요?|가게에서는 크기 이름만 말해도 ‘그 크기의 것’이 됩니다.|!smalls: a 뒤에는 하나를 말합니다.; !too: too 뒤에는 상태를 나타내는 말이 더 필요합니다.
The coffee is {very} good.|커피가 아주 맛있어요.|칭찬이므로 very입니다.|too: ‘너무 좋아서 곤란하다’는 이상한 느낌이 됩니다.; !many: many는 개수에 씁니다.`),
    words("At the store", "가게 안에서", "가게에서 자주 듣고 쓰는 말을 익힙니다.",
      `입어 봐도 돼요?: Can I try it on? 옷 가게에서 꼭 필요한 문장입니다. try on이 ‘입어 보다, 신어 보다’입니다.`,
      `size|크기, 사이즈|싸이즈|z 소리를 떨리게 내세요.|What size are you?|사이즈가 어떻게 되세요?
color|색깔|컬러|o를 ‘어’로 읽습니다.|I like this color.|저는 이 색이 좋아요.
try on|입어 보다|츄라이온|신발과 모자에도 씁니다.|Can I try on this jacket?|이 재킷 입어 봐도 돼요?
sale|할인 판매|쎄일|on sale이 ‘할인 중인’입니다.|These boots are on sale.|이 부츠는 할인 중이에요.
gift|선물|기프트|present라고도 합니다.|It's a gift for my mom.|엄마 드릴 선물이에요.`),
    talk("In a clothes shop", "듣기: 옷 가게에서", "옷을 고르는 대화를 듣습니다.",
      `Can I help you?: 점원의 첫마디입니다. ‘도와드릴까요?’라는 뜻이고, 찾는 것이 있으면 Yes, I'm looking for …라고 답합니다.`,
      "I'm looking for … / How much is it? / I'll take it.", "마지막에 사는지 안 사는지를 끝까지 들으세요.",
      `W|Hello. Can I help you?|안녕하세요. 도와드릴까요?
M|Yes, please. How much is this jacket?|네. 이 재킷은 얼마예요?
W|It's sixty dollars.|60달러예요.
M|Hmm, it's too expensive.|음, 너무 비싸네요.
W|This one is on sale. It's thirty.|이것은 할인 중이에요. 30달러예요.
M|Great! I'll take it.|좋네요! 이걸로 할게요.`,
      `Can I help you?|도와드릴까요?|점원이 가장 먼저 하는 말입니다.
How much is this jacket?|이 재킷은 얼마예요?|하나이므로 is와 this입니다.
This one is on sale.|이것은 할인 중이에요.|one은 앞에 나온 재킷을 대신합니다.
I'll take it.|이걸로 할게요.|사겠다고 정했을 때 하는 말입니다.`,
      `남자가 산 재킷은 얼마인가요?|30달러|60달러: 처음 본 재킷의 값입니다. 너무 비싸다고 했습니다.; 13달러: thirteen이 아니라 thirty입니다.|할인 중인 재킷이 It's thirty.라고 했습니다.`,
      `Can I help you?|도와드릴까요?|I'm just looking, thanks.|Yes, you're welcome.: 고맙다는 말에 하는 대답입니다.; No, you can't.: ‘안 돼요’라는 차가운 말이 됩니다.|구경만 하고 있다고 부드럽게 답합니다.
It's fifty dollars.|50달러예요.|Okay, I'll take it.|I'm fifty.: 쉰 살이라는 뜻이 됩니다.; It's five o'clock.: 시각을 말하는 대답입니다.|사겠다는 뜻으로 I'll take it이라고 합니다.`),
    words("Useful things", "장보기 물건", "장을 볼 때 필요한 물건을 익힙니다.",
      `목록을 영어로: 장 볼 때 적는 목록을 영어로 써 보세요. 매주 쓰는 낱말이라 금방 외워집니다.`,
      `paper|종이|페이퍼|a를 [에이]로 읽습니다. 셀 수 없는 말입니다.|I need some paper.|저는 종이가 좀 필요해요.
toothbrush|칫솔|투쓰브러시|tooth(이)와 brush(솔)를 합친 말입니다.|I need a new toothbrush.|저는 새 칫솔이 필요해요.
flower|꽃|플라워|flour(밀가루)와 소리가 같습니다.|These flowers are beautiful.|이 꽃들은 아름다워요.
toy|장난감|토이|oy를 [오이]로 읽습니다.|This is my son's toy.|이것은 제 아들의 장난감이에요.
list|목록|리스트|혀끝을 대고 l로 시작합니다.|I have a shopping list.|저는 장보기 목록이 있어요.`),
    pattern("This one, that one", "이것, 저것 (고르기)", "one으로 물건을 고릅니다.",
      `one은 ‘것’: 같은 물건 이름을 되풀이하지 않으려고 one을 씁니다. the red one은 ‘빨간 것’입니다. 여럿이면 ones입니다.
Which는 ‘어느’: 몇 가지 가운데 고르게 할 때 Which one?(어느 것?)이라고 묻습니다.`,
      "Which one? - This one. / The red one.", "물건 이름을 두 번 말하고 싶을 때 one으로 바꿔 보세요.",
      `I like this {one}.|저는 이것이 좋아요.|앞에 나온 물건을 one으로 대신합니다.|!ones: this는 하나이므로 one입니다.; !won: 소리는 같지만 ‘이겼다’라는 뜻입니다.
{Which} one do you want?|어느 것을 원하세요?|여럿 가운데 고를 때는 which입니다.|!Who: who는 사람을 물을 때 씁니다.; !Witch: 소리는 같지만 ‘마녀’입니다.
I'd like the {blue} one.|파란 것으로 주세요.|색을 one 앞에 놓습니다.|!blues: 색에는 s를 붙이지 않습니다.; !blew: 소리는 같지만 ‘불었다’입니다.
Do you have {another} color?|다른 색 있어요?|another는 ‘또 다른 하나의’입니다.|!an other: 한 낱말로 붙여 씁니다.; !others: 뒤에 낱말이 올 때는 쓰지 않습니다.
I like the red {ones}.|저는 빨간 것들이 좋아요. (신발)|신발은 여럿이므로 ones입니다.|one: 하나일 때 씁니다. 신발은 여럿입니다.; !once: once는 ‘한 번’입니다.`),
    words("Choosing", "고르고 결정하기", "고를 때 쓰는 말을 익힙니다.",
      `천천히 결정해도 됩니다: 고민될 때는 Let me see.(어디 보자) 또는 I'll think about it.(생각해 볼게요)이라고 하면 부담 없이 나올 수 있습니다.`,
      `choose|고르다|츄즈|oo를 길게 읽습니다.|You can choose one.|하나를 고르세요.
need|필요하다|니드|want는 원하는 것, need는 꼭 있어야 하는 것입니다.|I need new shoes.|저는 새 신발이 필요해요.
favorite|가장 좋아하는|페이버릿|v에서 윗니를 쓰세요.|Blue is my favorite color.|파란색은 제가 가장 좋아하는 색이에요.
different|다른|디퍼런트|same(같은)의 반대입니다.|I want a different color.|저는 다른 색을 원해요.
free|공짜의, 한가한|프리|값에 쓰면 ‘공짜’, 사람에게 쓰면 ‘한가한’입니다.|This water is free.|이 물은 공짜예요.`),
    story("Big sale!", "읽기: 할인 광고", "가게의 할인 광고를 읽습니다.",
      `광고에서 볼 것: 무엇이, 얼마에, 언제까지. 큰 글씨와 숫자부터 보면 됩니다. off는 ‘할인’입니다. 50% off는 절반 값입니다.`,
      "물건: 값 / 요일과 시간", "숫자마다 값인지, 시각인지, 할인율인지 구별하세요.",
      `BIG SALE at Star Store!
This Saturday and Sunday only
Shoes: 50% off
T-shirts: $8 (buy two, get one free!)
All hats: $5
Open 10 to 9. See you there!`,
      `All hats are five dollars.|모든 모자가 5달러예요.|all은 ‘모든’입니다.
The shoes are on sale.|신발이 할인 중이에요.|on sale은 ‘할인 중인’입니다.
Buy two, get one free.|두 개 사면 하나는 공짜예요.|한국의 ‘2+1’과 같습니다.
The store opens at ten.|가게는 열 시에 열어요.|시각 앞에 at을 씁니다.`,
      `할인은 언제 하나요?|주말|금요일: Friday라는 말은 나오지 않습니다.; 매일: Saturday and Sunday only, 이틀만이라고 했습니다.|토요일과 일요일이므로 주말입니다.
모자는 얼마인가요?|5달러|8달러: 8달러는 티셔츠입니다.; 절반 값: 50% 할인은 신발입니다.|All hats: $5라고 쓰여 있습니다.`),
    pattern("I'm going to buy", "~할 거예요", "앞으로 할 일을 말합니다.",
      `계획은 going to: ‘~할 거예요’는 I'm going to 뒤에 동작 말을 놓습니다. 여기서 going은 ‘가다’가 아니라 ‘~할 예정’입니다.
빨리 말하면 gonna: 영화에서 들리는 [거너]가 바로 going to입니다. 쓸 때는 going to라고 씁니다.`,
      "am / are / is + going to + 동작 말", "going to 뒤에는 언제나 원래 모양의 동작 말이 옵니다.",
      `I'm {going to} buy a hat.|저는 모자를 살 거예요.|앞으로 할 일이므로 going to입니다.|!go to: I'm 뒤에는 going이 와야 합니다.; !going: 동작 말 앞에는 to가 필요합니다.
She {is} going to call you.|그녀가 당신에게 전화할 거예요.|she에는 is를 씁니다.|!are: she의 짝은 is입니다.; !does: going to는 is와 함께 씁니다.
We are going to {eat} out.|우리는 외식할 거예요.|to 뒤에는 원래 모양이 옵니다. eat out은 ‘밖에서 먹다’입니다.|!eating: to 뒤에는 ing를 붙이지 않습니다.; !eats: to 뒤에는 s를 붙이지 않습니다.
{Are} you going to come?|올 거예요?|you에는 are로 묻습니다.|!Do: going to는 are와 함께 씁니다.; !Is: is는 you와 쓰지 않습니다.
I'm {not} going to buy it.|저는 그것을 사지 않을 거예요.|am 뒤에 not을 넣습니다.|!no: 문장 안에서는 not을 씁니다.; !don't: am이 있으므로 not만 씁니다.`),
    talk("A gift for Mom", "듣기: 엄마 선물", "선물을 고르는 대화를 듣습니다.",
      `What about …?: 제안할 때 쓰는 말입니다. How about과 똑같습니다. ‘~은 어때?’`,
      "What about …? - She has … / She likes …", "처음 제안과 마지막 결정이 다를 수 있습니다.",
      `W|It's Mom's birthday tomorrow!|내일이 엄마 생신이야!
M|What about a scarf?|목도리는 어때?
W|She has many scarves.|엄마는 목도리가 많아.
M|What about flowers? She loves flowers.|꽃은 어때? 꽃을 정말 좋아하시잖아.
W|Good idea! Let's buy flowers.|좋은 생각이야! 꽃을 사자.`,
      `What about a scarf?|목도리는 어때요?|제안하는 말입니다.
She loves flowers.|그녀는 꽃을 정말 좋아해요.|she 뒤이므로 loves입니다.
Good idea!|좋은 생각이에요!|제안이 마음에 들 때 하는 말입니다.
Let's buy flowers.|꽃을 사요.|let's는 ‘함께 ~하자’입니다.`,
      `두 사람은 무엇을 사기로 했나요?|꽃|목도리: 엄마에게 이미 많다고 했습니다.; 케이크: cake라는 말은 나오지 않습니다.|Let's buy flowers.라고 했습니다.
생일은 언제인가요?|내일|오늘: today라는 말은 나오지 않습니다.; 이번 주말: weekend라는 말은 나오지 않습니다.|It's Mom's birthday tomorrow!라고 했습니다.`,
      `What about this one?|이건 어때요?|It's nice, but it's too big.|I'm too nice.: 내가 아니라 물건에 대해 묻는 말입니다.; It's one o'clock.: one만 듣고 시각으로 답했습니다.|좋은 점을 먼저 말하고 but으로 이유를 붙이면 부드럽습니다.`),
    speakUp("Go shopping", "말하기: 물건 사기", "값을 묻고 물건을 삽니다.",
      `네 문장이면 쇼핑 끝: Do you have …? How much is it? Can I try it on? I'll take it. 이 순서로 연습하세요.`,
      "How much is this? / I'll take it.", "How much를 [하우머치]로 한 번에 이어 말하세요.",
      `How much is this bag?|이 가방은 얼마예요?|much에 힘을 줍니다.
It's too expensive for me.|저한테는 너무 비싸요.|for me는 ‘저에게는’입니다.
Can I try this on?|이거 입어 봐도 돼요?|try와 on에 힘을 줍니다.
I'll take the black one.|검은 것으로 할게요.|one은 앞에 나온 물건입니다.`,
      `What size are you?|사이즈가 어떻게 되세요?|I'm a medium.|I'm a nurse.: 직업을 말하는 대답입니다.; It's a gift.: 크기를 묻는 말이었습니다.|크기를 물었으니 크기로 답합니다.`,
      `Can I help you?|찾는 물건을 말하거나 값을 물어보세요.|i want, i need, i'd like, do you have, how much, i'm looking, can i => 부탁이나 질문|Yes, please. Do you have this in blue?|네. 이거 파란색으로 있어요?|Do you have로 원하는 색이 있는지 물었습니다.
Which color do you like?|좋아하는 색을 고르세요.|i like, i want, i'd like, i love, my favorite => 고르는 말; red, blue, green, black, white, yellow, pink, brown, gray, orange => 색|I like the green one.|저는 초록색이 좋아요.|색 뒤에 one을 붙였습니다.`),
    write("A shopping list", "쓰기: 장보기 목록과 계획", "살 것과 계획을 씁니다.",
      `목록은 짧게, 계획은 문장으로: 목록에는 two onions, milk처럼 물건만 쓰고, 계획은 I'm going to buy …로 씁니다.`,
      "I need … / I'm going to buy …", "둘 이상인 물건에 s를 썼는지 확인하세요.",
      `How {much} are these?|이것들은 얼마예요?|값을 물을 때는 much입니다.|!many: 개수가 아니라 값을 묻습니다.
It is {too} small.|그것은 너무 작아요.|곤란할 만큼 작다는 뜻입니다.|!to: 글자 o가 두 개인 too입니다.
I'm going to {buy} shoes.|저는 신발을 살 거예요.|going to 뒤에는 원래 모양이 옵니다.|!buying: to 뒤에는 ing를 붙이지 않습니다.`,
      `이거 얼마예요?|How much is this? / How much is it? / How much is this one?|하나이므로 is를 씁니다.
저는 새 가방이 필요해요.|I need a new bag|a, new, bag의 순서입니다.`,
      `You are going shopping. Write what you need and what you are going to buy.|필요한 것과 살 것을 쓰세요.|9|need, want => 필요한 것; going to, buy => 살 것|I need new shoes. I'm going to buy black shoes and a hat.|필요한 것과 계획을 두 문장으로 나누었습니다.`),
  ]),

  unit("I can speak English!", "영어로 말할 수 있어요", "할 수 있는 일을 말하고, 지금까지 배운 것으로 첫 대화를 완성합니다.", [
    pattern("I can", "저는 ~할 수 있어요", "할 수 있는 일을 말합니다.",
      `can은 누구에게나 똑같이: I can, he can, they can. s가 붙지 않습니다. 뒤의 동작 말도 언제나 원래 모양입니다.
can과 can't의 소리: can은 약하고 짧게 [큰], can't는 강하고 길게 [캔트]입니다. 힘의 세기로 구별합니다.`,
      "누구든 + can + 동작 말", "can이 보이면 뒤의 동작 말에서 s와 to를 모두 떼세요.",
      `I {can} swim.|저는 수영할 수 있어요.|할 수 있는 일은 can입니다.|!am: swim은 동작 말이므로 can입니다.; !cans: can은 모양이 바뀌지 않습니다.
She can {sing} very well.|그녀는 노래를 아주 잘해요.|can 뒤에는 원래 모양이 옵니다.|!sings: can 뒤에는 s를 붙이지 않습니다.; !to sing: can 뒤에는 to를 쓰지 않습니다.
I {can't} drive.|저는 운전을 못 해요.|할 수 없는 일은 can't입니다.|!don't can: can은 don't와 함께 쓰지 않습니다.; !am not: drive는 동작 말이므로 can't입니다.
{Can} you speak English?|영어 할 수 있어요?|can을 앞으로 보내면 질문이 됩니다.|!Do: ‘늘 영어를 써요?’가 아니라 능력을 묻고 있으며, Do도 쓰이지만 여기서는 ‘할 수 있어요’이므로 Can입니다.; !Are: speak는 동작 말이므로 are로 묻지 않습니다.
Yes, I {can}.|네, 할 수 있어요.|can으로 물으면 can으로 답합니다.|!am: can으로 물었으므로 can입니다.; !do: can으로 물었으므로 can입니다.`),
    words("Things I can do", "할 수 있는 일", "능력을 말할 때 쓰는 동작을 익힙니다.",
      `조금만 할 수 있어도 can: a little(조금)을 붙이면 됩니다. I can speak English a little. 이제 이 말을 자신 있게 하세요.`,
      `speak|말하다|스픽|언어를 말할 때는 talk이 아니라 speak를 씁니다.|I speak Korean.|저는 한국어를 해요.
draw|그림을 그리다|쥬로|dr을 ‘쥬’에 가깝게 읽습니다.|She can draw animals.|그녀는 동물을 그릴 수 있어요.
piano|피아노|피애노우|가운데 [애]에 힘을 줍니다. ‘연주하다’는 play the piano입니다.|I can play the piano.|저는 피아노를 칠 수 있어요.
soccer|축구|싸커|play soccer에는 the를 쓰지 않습니다.|He can play soccer well.|그는 축구를 잘할 수 있어요.
understand|이해하다|언더스탠드|뒤쪽 [스탠드]에 힘을 줍니다.|I don't understand.|이해를 못 했어요.`),
    words("Classroom English", "배울 때 쓰는 말", "영어를 배울 때 꼭 필요한 말을 익힙니다.",
      `모르는 것은 부끄러운 일이 아닙니다: How do you say … in English?(~은 영어로 뭐라고 해요?)와 What does … mean?(~은 무슨 뜻이에요?) 두 문장만 있으면 혼자서도 계속 배울 수 있습니다.`,
      `English|영어|잉글리쉬|언제나 대문자로 시작합니다.|I am learning English.|저는 영어를 배우고 있어요.
Korean|한국어, 한국 사람|커리언|나라는 Korea, 말과 사람은 Korean입니다.|I can speak Korean.|저는 한국어를 할 수 있어요.
word|낱말|워드|world(세계)와 구별하세요. l이 없습니다.|What does this word mean?|이 낱말은 무슨 뜻이에요?
question|질문|퀘스쳔|qu를 [ㅋ우]로 읽습니다.|I have a question.|질문이 있어요.
learn|배우다|런|run(달리다)보다 혀를 더 당기고 l로 시작합니다.|I learn new words every day.|저는 매일 새 낱말을 배워요.`),
    pattern("Let's go!", "~해요, 같이!", "함께 하자고 제안합니다.",
      `let's는 ‘함께 ~하자’: Let's go.(가자), Let's eat.(먹자)처럼 뒤에 동작 말이 바로 옵니다.
대답하는 법: 좋으면 Okay! / Good idea!, 싫으면 Sorry, I can't.(미안하지만 안 돼요)라고 합니다.`,
      "Let's + 동작 말.", "let's 뒤에는 to도 ing도 없이 동작 말만 놓으세요.",
      `{Let's} go home.|집에 가요.|함께 하자고 할 때는 Let's입니다.|!Let: 뒤에 's가 있어야 ‘우리 함께’가 됩니다.; !Lets: 점이 빠지면 다른 낱말이 됩니다.
Let's {eat} lunch.|점심 먹어요.|let's 뒤에는 원래 모양이 옵니다.|!eating: let's 뒤에는 ing를 붙이지 않습니다.; !to eat: let's 뒤에는 to를 쓰지 않습니다.
Let's {meet} at three.|세 시에 만나요.|meet은 ‘만나다’입니다.|!meets: s를 붙이지 않습니다.; !meat: 소리는 같지만 ‘고기’입니다.
Good {idea}!|좋은 생각이에요!|제안이 마음에 들 때 하는 말입니다.|!ideas are: 짧게 감탄하는 말이므로 idea 하나면 됩니다.; !eye: ‘눈’이라는 다른 낱말입니다.
Sorry, I {can't}.|미안하지만 안 돼요.|제안을 거절할 때는 can't라고 합니다.|can: ‘미안하지만 돼요’라는 이상한 말이 됩니다.; !not: can이 빠졌습니다.`),
    talk("Let's play together", "듣기: 같이 해요", "함께 할 일을 정하는 대화를 듣습니다.",
      `can과 can't를 구별하세요: 약하게 스쳐 가면 can, 힘이 들어가면 can't입니다. 뒤에 이어지는 말로도 확인할 수 있습니다.`,
      "Can you …? - Yes, I can. / No, I can't.", "can't가 들리면 무엇을 못 하는지, 그 대신 무엇을 하는지 들으세요.",
      `M|Can you play tennis?|테니스 칠 줄 알아요?
W|No, I can't. But I can swim.|아니요. 그런데 수영은 할 수 있어요.
M|Me too! Let's go swimming on Sunday.|저도요! 일요일에 수영하러 가요.
W|Good idea!|좋은 생각이에요!`,
      `Can you play tennis?|테니스 칠 줄 알아요?|능력을 묻는 말입니다.
No, I can't.|아니요, 못 해요.|can't에 힘을 줍니다.
Let's go swimming.|수영하러 가요.|go 뒤에 동작ing를 쓰면 ‘~하러 가다’입니다.
But I can swim.|그런데 수영은 할 수 있어요.|but 뒤에 할 수 있는 것을 말했습니다.`,
      `두 사람은 일요일에 무엇을 하나요?|수영|테니스: 여자가 칠 줄 모른다고 했습니다.; 축구: soccer라는 말은 나오지 않습니다.|Let's go swimming on Sunday.라고 했습니다.
여자가 할 수 없는 것은?|테니스|수영: But I can swim.이라고 했습니다.; 영어: 영어에 대한 이야기는 나오지 않습니다.|Can you play tennis?에 No, I can't.라고 답했습니다.`,
      `Let's have dinner together.|같이 저녁 먹어요.|Good idea!|Yes, I am dinner.: ‘나는 저녁 식사다’라는 말이 됩니다.; It's delicious.: 아직 먹기 전입니다.|제안을 받아들이는 말입니다.
Can you cook?|요리할 줄 알아요?|Yes, a little.|Yes, I am.: can으로 물었으므로 Yes, I can.이어야 합니다.; At six.: 몇 시인지 묻는 말이 아닙니다.|‘조금요’라고 겸손하게 답했습니다.`),
    pattern("I was, I went", "~했어요 (맛보기)", "지난 일을 말하는 말을 처음 만납니다.",
      `지난 일은 모양이 바뀝니다: 한국어의 ‘-았/었-’처럼 영어도 동작 말의 모양이 바뀝니다. am은 was, are는 were, go는 went, eat은 ate입니다.
여기서는 맛만 보세요: 자세한 규칙은 다음 과정에서 배웁니다. 지금은 아래 네 낱말만 알아보면 충분합니다.`,
      "am → was, are → were, go → went, eat → ate", "yesterday(어제)가 보이면 지난 일의 모양을 떠올리세요.",
      `I {was} tired yesterday.|저는 어제 피곤했어요.|am의 지난 일 모양은 was입니다.|!am: yesterday는 ‘어제’이므로 지난 일의 모양이 필요합니다.; !were: were는 you, we, they와 씁니다.
I {went} to the park yesterday.|저는 어제 공원에 갔어요.|go의 지난 일 모양은 went입니다.|!go: 어제 일이므로 모양이 바뀝니다.; !goed: go는 규칙을 따르지 않아 went가 됩니다.
We {ate} pizza yesterday.|우리는 어제 피자를 먹었어요.|eat의 지난 일 모양은 ate입니다.|!eat: 어제 일이므로 ate입니다.; !eight: 소리는 같지만 숫자 8입니다.
You {were} late.|당신은 늦었어요.|are의 지난 일 모양은 were입니다.|!was: you와는 were를 씁니다.; !where: 소리가 비슷하지만 ‘어디’입니다.
It was {fun}!|재미있었어요!|was 뒤에 느낌을 바로 말합니다.|!a fun: fun 앞에는 a를 쓰지 않습니다.; !fan: 철자가 비슷하지만 ‘선풍기’입니다.`),
    words("Yesterday", "지난 일과 관련된 말", "지난 일을 말할 때 필요한 낱말을 익힙니다.",
      `일기의 첫 낱말: Yesterday, I …로 시작하면 바로 일기가 됩니다. 짧아도 매일 쓰면 큰 힘이 됩니다.`,
      `yesterday|어제|예스터데이|앞쪽 [예]에 힘을 줍니다.|I was busy yesterday.|저는 어제 바빴어요.
great|아주 좋은, 훌륭한|그레잇|ea를 [에이]로 읽는 특별한 낱말입니다.|It was a great day.|아주 좋은 날이었어요.
party|파티|파티|ar에서 입을 크게 벌립니다.|The party was fun.|파티는 재미있었어요.
visit|방문하다|비짓|v에서 윗니를 쓰세요. s는 z처럼 울립니다.|I visit my grandmother on Sundays.|저는 일요일마다 할머니를 찾아뵈어요.
think|생각하다|씽크|th에서 혀끝을 내미세요. s로 하면 sink(가라앉다)가 됩니다.|I think so.|저는 그렇게 생각해요.`),
    words("Joining ideas", "이어 주는 말", "문장을 이어 더 길게 말합니다.",
      `짧은 문장 두 개를 잇기: I'm tired.와 I can't sleep.을 but으로 이으면 I'm tired, but I can't sleep.이 됩니다. 이제 한 문장에 두 가지 생각을 담을 수 있습니다.`,
      `and|그리고|앤드|빨리 말하면 [은]처럼 들립니다.|I like tea and coffee.|저는 차와 커피를 좋아해요.
but|하지만, 그런데|벗|u를 ‘어’로 읽습니다.|I'm tired but happy.|저는 피곤하지만 행복해요.
because|~ 때문에, 왜냐하면|비커즈|뒤쪽 [커]에 힘을 줍니다.|I'm happy because it's Friday.|금요일이라서 행복해요.
then|그다음에, 그러면|덴|th에서 혀끝을 내밀고 울립니다.|I eat, and then I read.|저는 먹고, 그다음에 책을 읽어요.
very|아주|베리|v에서 윗니를 쓰세요. b로 하면 berry(딸기류)가 됩니다.|Thank you very much.|정말 고맙습니다.`),
    pattern("Why? Because …", "왜요? ~라서요", "이유를 묻고 답합니다.",
      `Why와 Because는 짝: why는 ‘왜’, because는 ‘왜냐하면’입니다. because 뒤에는 ‘누가 어떻다’는 완전한 문장이 옵니다.
질문의 낱말을 모두 배웠습니다: who 누구, what 무엇, where 어디, when 언제, why 왜, how 어떻게. 이 여섯이면 무엇이든 물을 수 있습니다.`,
      "Why …? - Because + 문장.", "because 뒤에 ‘누가’에 해당하는 말이 있는지 확인하세요.",
      `{Why} are you happy?|왜 행복해요?|이유를 묻는 말은 why입니다.|Where: where는 ‘어디’입니다.; !Who: who는 ‘누구’입니다.
{Because} it's my birthday.|제 생일이라서요.|이유를 말할 때 because로 시작합니다.|!Why: why는 묻는 말입니다.; !But why: 대답에는 because를 씁니다.
I'm tired because I {work} a lot.|저는 일을 많이 해서 피곤해요.|because 뒤에도 보통 문장의 모양을 그대로 씁니다.|!am work: am과 work를 함께 쓰지 않습니다.; !works: I 뒤에는 s를 붙이지 않습니다.
Why {do} you learn English?|왜 영어를 배워요?|learn이 동작 말이므로 do로 묻습니다.|!are: learn 앞에서는 do를 씁니다.; !does: you와는 do를 씁니다.
I like it because {it} is fun.|재미있어서 좋아해요.|because 뒤에도 ‘무엇이’에 해당하는 it이 필요합니다.|!its: its는 ‘그것의’입니다.; !is: is가 두 번 들어갑니다.`),
    story("My English diary", "읽기: 나의 영어 일기", "지금까지 배운 말로 쓴 일기를 읽습니다.",
      `이제 이만큼 읽을 수 있습니다: 처음에는 A, B, C부터 시작했습니다. 이 글의 낱말은 거의 모두 이 과정에서 배운 것입니다.`,
      "I can … because …", "한 번에 끝까지 읽고, 모르는 낱말은 앞뒤를 보고 짐작하세요.",
      `Today is Sunday. It's sunny and warm.
I am learning English. I study every day.
I can say my name. I can order coffee. I can ask, "Where is the station?"
Sometimes it is hard, but I like it because it is fun.
Tomorrow I'm going to learn new words!`,
      `I study every day.|저는 매일 공부해요.|every day는 문장 끝에 옵니다.
I can order coffee.|저는 커피를 주문할 수 있어요.|can 뒤에 원래 모양이 옵니다.
I like it because it is fun.|재미있어서 좋아해요.|because 뒤에 완전한 문장이 왔습니다.
Sometimes it is hard.|가끔은 어려워요.|sometimes는 문장 앞에도 올 수 있습니다.`,
      `글쓴이가 영어를 좋아하는 이유는?|재미있어서|쉬워서: Sometimes it is hard.라고 했습니다.; 선생님이라서: teacher라는 말은 나오지 않습니다.|because it is fun이라고 했습니다.
글쓴이는 내일 무엇을 할까요?|새 낱말을 배운다|커피를 산다: 주문할 수 있다고 했을 뿐 내일의 계획이 아닙니다.; 역에 간다: 물을 수 있는 말의 예로 나온 것입니다.|I'm going to learn new words!라고 했습니다.`),
    talk("Making a new friend", "듣기: 새 친구 사귀기", "처음 만난 두 사람의 긴 대화를 듣습니다.",
      `지금까지 배운 것이 모두 나옵니다: 인사, 이름, 나라, 할 수 있는 일, 약속. 한 줄씩 들으면 전부 아는 문장입니다.`,
      "인사 → 이름 → 나라 → 할 수 있는 일 → 약속", "길어도 겁내지 말고 아는 낱말을 하나씩 이으세요.",
      `W|Hi! I'm Emma. What's your name?|안녕하세요! 저는 에마예요. 이름이 뭐예요?
M|I'm Joon. Nice to meet you. Where are you from?|저는 준이에요. 만나서 반가워요. 어디에서 왔어요?
W|I'm from Canada. Can you speak English?|저는 캐나다에서 왔어요. 영어 할 수 있어요?
M|Yes, a little. I'm learning now.|네, 조금요. 지금 배우고 있어요.
W|You're very good! Let's have coffee.|정말 잘하시네요! 커피 마셔요.
M|Great! I know a nice café near here.|좋아요! 이 근처에 좋은 카페를 알아요.`,
      `I'm learning now.|지금 배우고 있어요.|지금 하는 일이므로 ing입니다.
Yes, a little.|네, 조금요.|할 수 있는지 물었을 때 겸손한 대답입니다.
You're very good!|정말 잘하시네요!|칭찬을 들으면 Thank you!라고 하세요.
I know a nice café.|저는 좋은 카페를 알아요.|know의 k는 읽지 않습니다.`,
      `에마는 어디에서 왔나요?|캐나다|한국: 준에 대해서도 나라는 나오지 않습니다.; 미국: America라는 말은 나오지 않습니다.|I'm from Canada.라고 했습니다.
두 사람은 무엇을 하러 가나요?|커피를 마시러|영화를 보러: movie라는 말은 나오지 않습니다.; 영어 수업을 들으러: 영어를 배운다고만 했습니다.|Let's have coffee.라고 했습니다.`,
      `Your English is very good!|영어 정말 잘하시네요!|Thank you! I'm learning.|No, bad.: 너무 딱딱한 거절처럼 들립니다.; Yes, please.: 무엇을 권할 때의 대답입니다.|고맙다고 하고 배우고 있다고 답했습니다.`),
    speakUp("Your first conversation", "말하기: 첫 대화", "배운 말로 처음부터 끝까지 대화합니다.",
      `완벽하지 않아도 됩니다: 틀려도 상대는 알아듣습니다. 말이 막히면 Sorry?(네?) 또는 Say it again, please.라고 하면 됩니다.
마지막 연습: 아래 질문에 모두 답할 수 있으면 A1 과정을 시작할 준비가 된 것입니다.`,
      "짧게 답하고, 한 문장을 더 붙이기", "대답 뒤에 And you?를 붙이면 대화가 이어집니다.",
      `I can speak English a little.|저는 영어를 조금 할 수 있어요.|이제 자신 있게 할 수 있는 말입니다.
Say it again, please.|다시 말해 주세요.|못 알아들었을 때 꼭 쓰세요.
I'm learning English because it's fun.|재미있어서 영어를 배우고 있어요.|because로 이유를 붙였습니다.
Let's talk again soon.|곧 다시 이야기해요.|다음을 약속하는 인사입니다.`,
      `What does this word mean?|이 낱말은 무슨 뜻이에요?|Sorry, I don't know.|Sorry, I'm not know.: know는 동작 말처럼 don't와 씁니다.; It's nine words.: 개수를 묻는 말이 아닙니다.|모를 때는 솔직하게 말하면 됩니다.`,
      `Hi! Tell me about you.|이름, 나라, 할 수 있는 일을 말하세요.|i'm, i am, my name => 소개; can, like => can이나 like|I'm Jisu. I'm from Korea. I can cook.|저는 지수예요. 한국에서 왔어요. 요리할 수 있어요.|소개 두 문장에 할 수 있는 일을 더했습니다.
Why are you learning English?|이유를 말하세요.|because, i want, i like, i need => 이유|Because I want to travel.|여행하고 싶어서요.|because 뒤에 완전한 문장을 썼습니다.`),
    write("A letter to myself", "쓰기: 나에게 쓰는 글", "지금까지 배운 말로 나를 소개하는 글을 완성합니다.",
      `처음과 비교해 보세요: 첫 단원에서는 글자 하나를 골랐습니다. 이제 여러 문장을 스스로 쓸 수 있습니다.
쓰는 순서: 이름과 나라, 좋아하는 것, 할 수 있는 것, 앞으로 할 일의 차례로 쓰면 글이 저절로 완성됩니다.`,
      "I am … I like … I can … I'm going to …", "다 쓴 뒤 소리 내어 읽으면 빠진 낱말이 귀로 들립니다.",
      `I can {speak} English.|저는 영어를 할 수 있어요.|can 뒤에는 원래 모양이 옵니다.|!speaks: can 뒤에는 s를 붙이지 않습니다.
{Let's} study together.|함께 공부해요.|함께 하자는 말은 Let's입니다.|!Lets: 점을 빼면 안 됩니다.
I like English {because} it is fun.|재미있어서 영어를 좋아해요.|이유는 because로 잇습니다.|but: ‘하지만’이라서 뜻이 맞지 않습니다.`,
      `저는 수영할 수 있어요.|I can swim|can 뒤에 동작 말을 바로 씁니다.
저는 영어를 배우고 있어요.|I am learning English / I'm studying English|지금 하는 일은 am과 ing입니다.`,
      `Write about you: who you are, what you like, what you can do.|나를 소개하고, 좋아하는 것과 할 수 있는 것을 쓰세요.|14|i am, i'm, my name => 소개; i like, i love => 좋아하는 것; i can => 할 수 있는 것|I am Minji. I am from Korea. I like music and coffee. I can cook and speak English a little.|소개, 좋아하는 것, 할 수 있는 것을 모두 담았습니다. 축하합니다!`),
  ]),
];
