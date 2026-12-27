import { pattern, speakUp, story, talk, unit, words, write } from "./build";

export const firstSentences = [
  unit("Colors and sizes", "색과 모양", "색, 크기, 상태를 나타내는 말로 물건을 설명합니다.", [
    words("More colors", "색깔", "아직 배우지 않은 색 이름을 익힙니다.",
      `이미 아는 색: red 빨간색, blue 파란색, green 초록색, yellow 노란색, white 흰색은 앞에서 배웠습니다.
색은 물건 앞에: ‘검은 가방’은 black bag입니다. 한국어와 순서가 같아서 쉽습니다.`,
      `black|검은색, 검은|블랙|끝의 ck는 ㅋ 하나로 짧게 멈춥니다.|My bag is black.|제 가방은 검은색이에요.
brown|갈색, 갈색의|브라운|r에서 혀끝을 대지 마세요.|The dog is brown.|그 개는 갈색이에요.
orange|주황색, 오렌지|오린지|과일 이름이자 색 이름입니다. 모음으로 시작해 an을 씁니다.|I have an orange.|저는 오렌지가 하나 있어요.
pink|분홍색, 분홍색의|핑크|p에서 바람을 터뜨립니다.|I like pink shoes.|저는 분홍색 신발을 좋아해요.
gray|회색, 회색의|그레이|영국에서는 grey라고 씁니다.|The cat is gray.|그 고양이는 회색이에요.`),
    pattern("It is red", "그것은 빨간색이에요", "색으로 물건을 설명합니다.",
      `is 뒤에 색 하나: 색만 말할 때는 a를 붙이지 않습니다. It is red.가 맞고 It is a red.는 틀립니다.
물건까지 말하면 a가 돌아옵니다: It is a red bag.처럼 끝에 물건이 있으면 a가 필요합니다. 순서는 a, 색, 물건입니다.`,
      "It is + 색. / It is a + 색 + 물건.", "끝에 물건 이름이 있는지 먼저 보세요. 있으면 a, 없으면 a가 없습니다.",
      `My car is {red}.|제 차는 빨간색이에요.|끝에 물건이 없으므로 색만 씁니다.|!a red: 색만 있을 때는 a를 붙이지 않습니다.; !reds: 색에는 s를 붙이지 않습니다.
It is {a blue} bag.|그것은 파란 가방이에요.|bag이 있으므로 a가 맨 앞에 옵니다.|!blue a: a는 색보다 앞에 놓습니다.; !blue: 물건 하나를 말하므로 a가 필요합니다.
The sky {is} blue.|하늘이 파래요.|색을 말할 때도 다리가 되는 is가 필요합니다.|!are: 하늘은 하나이므로 is입니다.; !has: 색은 has가 아니라 is로 말합니다.
{What color} is it?|그것은 무슨 색이에요?|색을 물을 때는 What color로 시작합니다.|!How color: 색은 how가 아니라 what으로 묻습니다.; !Color what: what이 먼저, color가 뒤입니다.
It is {an} orange cup.|그것은 주황색 컵이에요.|바로 뒤의 orange가 모음 소리로 시작하므로 an입니다.|!a: 모음 소리 앞에서는 an입니다. 컵이 아니라 바로 뒤의 낱말을 봅니다.; !and: and는 ‘그리고’입니다.`),
    words("Big and small", "크기와 모양", "크기와 모양을 나타내는 말을 익힙니다.",
      `반대말로 함께 외우기: big과 small, long과 short처럼 짝으로 외우면 두 배로 빨리 늘어납니다.`,
      `small|작은|스몰|sm을 ‘으’ 없이 붙여 읽습니다.|I have a small room.|저는 작은 방이 있어요.
little|작은, 귀여운|리틀|small보다 귀여운 느낌이 있습니다. 미국에서는 [리를]처럼 들립니다.|It is a little bird.|그것은 작은 새예요.
round|둥근|라운드|ou를 [아우]로 읽습니다.|The table is round.|그 탁자는 둥글어요.
heavy|무거운|헤비|ea를 짧은 ‘에’로 읽습니다.|This box is heavy.|이 상자는 무거워요.
fast|빠른, 빨리|패스트|a에서 입을 크게 벌립니다.|The train is fast.|기차는 빨라요.`),
    talk("What color is it?", "듣기: 무슨 색이에요?", "잃어버린 가방을 설명하는 대화를 듣습니다.",
      `물건을 찾을 때: 색과 크기를 말하면 거의 찾을 수 있습니다. What color?와 Is it big?이 핵심 질문입니다.`,
      "What color is it? - It's + 색.", "색 이름과 크기를 나타내는 낱말 두 가지를 잡으세요.",
      `M|Excuse me. Where is my bag?|실례합니다. 제 가방이 어디 있죠?
W|What color is it?|무슨 색이에요?
M|It's black. It's a small bag.|검은색이에요. 작은 가방이에요.
W|Is this your bag?|이게 당신 가방인가요?
M|Yes! Thank you!|네! 고맙습니다!`,
      `What color is it?|무슨 색이에요?|색을 묻는 말입니다.
It's black.|검은색이에요.|색 앞에는 a를 붙이지 않습니다.
It's a small bag.|작은 가방이에요.|물건 이름이 있으므로 a를 붙입니다.
Where is my bag?|제 가방이 어디 있죠?|where는 ‘어디’입니다.`,
      `가방은 무슨 색인가요?|검은색|파란색: 파란색은 blue입니다. b로 시작하지만 다른 색입니다.; 갈색: 갈색은 brown입니다.|It's black.이라고 했습니다.
가방의 크기는 어떤가요?|작다|크다: 크다는 big입니다.; 길다: 길다는 long입니다.|a small bag이라고 했습니다.`,
      `What color is your car?|당신 차는 무슨 색이에요?|It's white.|It's small.: 색이 아니라 크기를 말한 대답입니다.; It's my car.: 누구의 차인지 묻는 말이 아닙니다.|색을 물었으니 색으로 답합니다.`),
    words("Good, bad, clean", "상태를 나타내는 말", "물건의 상태를 말하는 낱말을 익힙니다.",
      `상태도 is 뒤에: The room is clean.처럼 색과 똑같은 자리에 넣으면 됩니다. 자리 하나를 배우면 수백 가지 말을 할 수 있습니다.`,
      `clean|깨끗한|클린|ea를 길게 ‘이이’로 읽습니다.|The room is clean.|방이 깨끗해요.
dirty|더러운|더티|ir에서 혀를 뒤로 당깁니다.|My shoes are dirty.|제 신발은 더러워요.
beautiful|아름다운|뷰티풀|철자가 길지만 소리는 세 박자입니다.|The moon is beautiful.|달이 아름다워요.
easy|쉬운|이지|s가 z처럼 울립니다.|English is easy.|영어는 쉬워요.
hard|어려운, 딱딱한|하드|easy의 반대이자 ‘딱딱한’이라는 뜻도 있습니다.|This book is hard.|이 책은 어려워요.`),
    pattern("A big red bag", "크고 빨간 가방", "설명하는 말 두 개를 순서대로 놓습니다.",
      `크기가 색보다 먼저: ‘큰 빨간 가방’은 a big red bag입니다. 크기, 색, 물건의 순서로 놓으면 자연스럽습니다.
very는 더 세게: very big은 ‘아주 큰’입니다. 설명하는 말 바로 앞에 놓습니다.`,
      "a + 크기 + 색 + 물건", "물건 이름은 언제나 맨 끝에 놓습니다.",
      `It is a {big red} bag.|그것은 크고 빨간 가방이에요.|크기를 나타내는 말이 색보다 먼저 옵니다.|!red big: 크기가 색보다 앞에 와야 자연스럽습니다.; !bigs red: 설명하는 말에는 s를 붙이지 않습니다.
I have a {small} dog.|저는 작은 개가 있어요.|설명하는 말은 물건이나 동물 바로 앞에 놓습니다.|big: big은 ‘큰’이라 뜻이 반대입니다.; !smalls: 설명하는 말에는 s를 붙이지 않습니다.
This is a new {phone}.|이것은 새 전화기예요.|new는 ‘새로운’이고 그 뒤에 물건이 옵니다.|!a phone: a는 이미 new 앞에 있습니다.; !phones: a가 있으니 하나입니다.
The bag is {very} heavy.|그 가방은 아주 무거워요.|very는 설명하는 말 바로 앞에 놓습니다.|!many: many는 개수가 많다는 뜻입니다.; not: ‘무겁지 않다’는 반대 뜻이 됩니다.
She has {a long} coat.|그녀는 긴 외투가 있어요.|a가 먼저, 설명하는 말이 다음입니다.|!long a: a는 설명하는 말보다 앞에 옵니다.; !long: 외투 하나를 말하므로 a가 필요합니다.`),
    words("Opposites", "반대말", "자주 쓰는 반대말을 익힙니다.",
      `짝을 채우세요: hot과 cold, fast와 slow, right와 wrong. 한쪽을 알면 다른 쪽도 바로 말할 수 있게 연습하세요.`,
      `slow|느린|슬로우|fast의 반대입니다.|The bus is slow.|버스가 느려요.
warm|따뜻한|웜|cool의 반대입니다. a를 ‘오’에 가깝게 읽습니다.|My coat is warm.|제 외투는 따뜻해요.
dry|마른|드라이|wet(젖은)의 반대입니다.|The towel is dry.|수건이 말랐어요.
wrong|틀린|롱|w를 읽지 않습니다. right(맞는)의 반대입니다.|This number is wrong.|이 번호는 틀렸어요.
same|같은|쎄임|a를 [에이]로 읽습니다.|We have the same bag.|우리는 같은 가방이 있어요.`),
    pattern("Is it big?", "커요?", "상태를 묻고 답합니다.",
      `질문은 앞의 두 낱말만 바꾸기: It is big.에서 It과 is의 자리를 바꾸면 Is it big?이 됩니다.
물건 이름을 넣어서: Is the room clean?처럼 it 자리에 물건 이름을 그대로 넣어도 됩니다.`,
      "Is + 물건 + 상태? - Yes, it is. / No, it isn't.", "is를 맨 앞에 놓으면 질문의 절반은 끝난 것입니다.",
      `{Is} it heavy?|그것은 무거운가요?|is로 시작하면 질문이 됩니다.|!Are: it은 하나이므로 is입니다.; !Has: 상태는 is로 묻습니다.
{Is the room} clean?|방이 깨끗한가요?|is, 물건, 상태의 순서입니다.|!The room: 다리가 되는 is가 빠졌습니다.; !Are the room: 방은 하나이므로 is입니다.
Yes, {it is}.|네, 그래요.|물건에 대한 대답이므로 it입니다.|!it's: Yes 뒤에서 끝날 때는 줄이지 않습니다.; !is it: 이것은 질문의 순서입니다.
No, it is {not} dirty.|아니요, 더럽지 않아요.|is 바로 뒤에 not을 놓습니다.|!no: 문장 안에서는 not을 씁니다.; very: ‘아주 더럽다’는 반대 뜻이 됩니다.
Is your phone {new}?|당신 전화기는 새것인가요?|상태를 나타내는 말은 끝에 옵니다.|!a new: 뒤에 물건이 없으므로 a를 쓰지 않습니다.; !newer than: 비교하는 말은 뒤에 비교할 것이 더 필요합니다.`),
    words("Animals", "동물", "가까이에서 보는 동물 이름을 익힙니다.",
      `cat, dog, pig, duck, fish는 이미 배웠습니다: 이제 색과 크기를 붙여 a big brown dog처럼 말해 보세요.`,
      `bird|새|버드|ir에서 혀를 뒤로 당깁니다.|I see a red bird.|빨간 새가 보여요.
horse|말|호스|or에서 혀를 말아 줍니다.|The horse is fast.|그 말은 빨라요.
cow|소|카우|ow를 [아우]로 읽습니다.|The cow is black and white.|그 소는 검은색과 흰색이에요.
rabbit|토끼|래빗|r에서 혀끝을 대지 마세요.|The rabbit has long ears.|그 토끼는 귀가 길어요.
animal|동물|애니멀|모음 소리로 시작하므로 an animal입니다.|A cow is a big animal.|소는 큰 동물이에요.`),
    story("My room", "읽기: 내 방", "방과 물건을 설명하는 글을 읽습니다.",
      `눈으로 그려 보기: 색과 크기가 나올 때마다 머릿속으로 방을 그려 보세요. 그림이 그려지면 이해한 것입니다.`,
      "물건 + is + 색·크기·상태", "물건 이름을 찾고, 그 옆의 설명하는 말을 짝지으세요.",
      `This is my room. It is small and clean.
My bed is white. My desk is brown.
I have a big window.
My cat is on the bed. She is black.`,
      `My room is small and clean.|제 방은 작고 깨끗해요.|and로 상태 두 가지를 이었습니다.
My desk is brown.|제 책상은 갈색이에요.|is 뒤에 색을 바로 말합니다.
I have a big window.|저는 큰 창문이 있어요.|a, 크기, 물건의 순서입니다.
My cat is on the bed.|제 고양이는 침대 위에 있어요.|on은 ‘~ 위에’입니다.`,
      `침대는 무슨 색인가요?|흰색|갈색: 갈색은 책상입니다.; 검은색: 검은색은 고양이입니다.|My bed is white.라고 했습니다.
방은 어떤가요?|작고 깨끗하다|크고 더럽다: 큰 것은 창문이고, dirty라는 말은 나오지 않습니다.; 춥고 어둡다: 온도나 밝기 이야기는 나오지 않습니다.|It is small and clean.이라고 했습니다.`),
    talk("A new coat", "듣기: 새 외투", "옷을 칭찬하는 대화를 듣습니다.",
      `칭찬에는 Thank you: 한국어로는 ‘아니에요’라고 겸손하게 답하지만, 영어로는 Thank you!라고 기쁘게 받으면 됩니다.`,
      "Your … is so …! - Thank you!", "칭찬하는 말 앞의 so나 very에 힘이 들어가는 것을 들어 보세요.",
      `W|Your coat is so nice! Is it new?|외투 정말 멋지네요! 새것이에요?
M|Thank you! Yes, it is.|고마워요! 네, 새것이에요.
W|Is it warm?|따뜻해요?
M|Yes, but it's heavy.|네, 그런데 무거워요.`,
      `Your coat is so nice!|외투가 정말 멋져요!|so는 ‘정말’입니다.
Is it new?|새것이에요?|물건의 상태를 묻습니다.
Yes, but it's heavy.|네, 그런데 무거워요.|but은 ‘그런데, 하지만’입니다.
Is it warm?|따뜻해요?|warm은 ‘따뜻한’입니다.`,
      `외투에 대해 맞는 것은?|따뜻하지만 무겁다|춥고 가볍다: Is it warm?에 Yes라고 했습니다.; 오래되고 따뜻하다: Is it new?에 Yes라고 했으므로 새것입니다.|Yes, but it's heavy.라고 했습니다.`,
      `Your bag is beautiful!|가방이 아름다워요!|Thank you!|No, it isn't.: 칭찬을 딱 잘라 거절하는 말처럼 들립니다.; I'm sorry.: 사과할 일이 아닙니다.|칭찬에는 고맙다고 답합니다.
Is your room clean?|방이 깨끗해요?|Yes, it is.|Yes, I am.: 내가 깨끗하다는 뜻이 됩니다. 방은 it입니다.; Yes, he is.: 방에는 he를 쓰지 않습니다.|방에 대한 질문이므로 it으로 답합니다.`),
    speakUp("Describe it", "말하기: 물건 설명하기", "색과 크기로 물건을 설명합니다.",
      `이름을 몰라도 설명할 수 있습니다: ‘그 크고 파란 것’처럼 색과 크기만으로도 충분히 통합니다. It's big and blue.라고 해 보세요.`,
      "It's + 색. It's + 크기.", "하나씩 짧은 문장으로 나누어 말하면 훨씬 쉽습니다.",
      `It's big and blue.|크고 파란색이에요.|and로 두 가지를 잇습니다.
What color is your bag?|당신 가방은 무슨 색이에요?|color에 힘을 줍니다.
This is very easy.|이거 아주 쉬워요.|very를 길게 말하면 더 강조됩니다.
I like your red shoes.|당신의 빨간 신발이 마음에 들어요.|칭찬할 때 쓰는 말입니다.`,
      `What color is it?|무슨 색이에요?|It's brown.|It's big.: 크기를 말하는 대답입니다.; It's a bag.: 무엇인지 말하는 대답입니다.|색을 물었으니 색으로 답합니다.`,
      `Tell me about your phone.|내 전화기의 색과 크기나 상태를 말하세요.|it's, it is, my phone is => It is 문장; black, white, blue, red, pink, green, gray, yellow, brown, orange => 색|My phone is black. It's new.|제 전화기는 검은색이에요. 새것이에요.|색을 먼저 말하고 상태를 하나 더했습니다.`),
    write("Describe a thing", "쓰기: 물건 설명 쓰기", "색, 크기, 상태로 물건을 설명하는 글을 씁니다.",
      `같은 문장 틀을 두 번: It is … 문장을 두세 번 이어 쓰면 훌륭한 설명 글이 됩니다.`,
      "It is a + 크기 + 색 + 물건.", "a, 크기, 색, 물건의 순서를 확인하세요.",
      `It is a {small} black bag.|그것은 작고 검은 가방이에요.|크기가 색보다 앞에 옵니다.|!smalls: 설명하는 말에는 s를 붙이지 않습니다.
What {color} is it?|무슨 색이에요?|색은 color입니다.|!colors: 하나의 색을 묻습니다. is와 맞추어 color입니다.
My room {is} clean.|제 방은 깨끗해요.|상태를 말할 때는 is가 필요합니다.|!has: 상태는 has가 아니라 is로 말합니다.`,
      `그 개는 커요.|The dog is big|상태 앞에는 a를 쓰지 않습니다.
저는 빨간 차가 있어요.|I have a red car|a, 색, 물건의 순서입니다.`,
      `Describe one thing you have: color and size.|가진 물건 하나의 색과 크기를 쓰세요.|8|i have, my, this is => 물건 소개; it is, it's, is => is로 설명하기|I have a bag. It is black. It is very big.|물건을 먼저 소개하고 It is로 설명을 더했습니다.`),
  ]),

  unit("One and many", "하나와 여럿", "여러 개를 말하는 법과 these, there are를 익힙니다.", [
    pattern("Cats and dogs", "여러 개의 s", "둘 이상일 때 s를 붙입니다.",
      `한국어에서는 안 해도 되는 일: ‘고양이 세 마리’에는 ‘들’을 붙이지 않지만, 영어는 둘 이상이면 반드시 s를 붙입니다.
s의 소리 세 가지: cats는 [캐츠], dogs는 [도그즈], buses는 [버씨즈]처럼 앞소리에 따라 달라집니다.`,
      "하나: a cat / 둘 이상: two cats", "숫자나 many를 보면 뒤의 낱말 끝에 s가 있는지 확인하세요.",
      `I have two {dogs}.|저는 개가 두 마리 있어요.|two 뒤에는 dogs입니다.|!dog: 둘 이상이면 s를 붙입니다.; !a dogs: a는 하나일 때만 씁니다.
She has {a} cat.|그녀는 고양이가 한 마리 있어요.|cat에 s가 없으므로 하나입니다.|!three: three 뒤에는 cats여야 합니다.; !many: many 뒤에는 cats여야 합니다.
Two {buses} are here.|버스 두 대가 여기 있어요.|s로 끝나는 말에는 es를 붙입니다.|!bus: 둘이므로 buses입니다.; !buss: s로 끝나는 말에는 es를 붙입니다.
I see three {boxes}.|상자 세 개가 보여요.|x로 끝나는 말에도 es를 붙입니다.|!box: 셋이므로 boxes입니다.; !boxs: x 뒤에는 s가 아니라 es입니다.
I have many {friends}.|저는 친구가 많아요.|many 뒤에는 언제나 여러 개를 나타내는 모양이 옵니다.|!friend: many 뒤에는 s가 필요합니다.; !a friend: a는 하나라는 뜻이라 many와 맞지 않습니다.`),
    words("Things in pairs", "짝으로 있는 것", "늘 둘이 한 짝이라 s가 붙는 물건을 익힙니다.",
      `언제나 s가 붙는 물건: 바지, 가위, 안경처럼 두 부분으로 된 물건은 하나라도 pants, scissors, glasses라고 합니다. 이때는 is가 아니라 are를 씁니다.`,
      `shoes|신발|슈즈|한 짝은 shoe, 두 짝은 shoes입니다.|My shoes are new.|제 신발은 새것이에요.
socks|양말|싹쓰|한 켤레면 socks입니다.|These socks are warm.|이 양말은 따뜻해요.
pants|바지|팬츠|바지 하나도 pants입니다. 다리가 두 개이기 때문입니다.|Your pants are long.|당신 바지가 길어요.
gloves|장갑|글러브즈|야구의 ‘글러브’도 같은 낱말입니다.|I need gloves.|저는 장갑이 필요해요.
scissors|가위|씨저즈|c는 읽지 않습니다.|The scissors are on the desk.|가위가 책상 위에 있어요.`),
    pattern("These and those", "이것들과 저것들", "여러 개를 가리킵니다.",
      `this의 여럿은 these: 가까운 것 여러 개는 these, 먼 것 여러 개는 those입니다. 짝이 되는 말은 are입니다.
소리의 차이: this는 짧은 ‘이’, these는 긴 ‘이이’입니다. 끝의 s도 z처럼 울립니다.`,
      "this is → these are / that is → those are", "뒤에 are나 s가 보이면 these 또는 those입니다.",
      `{These} are my keys.|이것들은 제 열쇠예요.|are와 keys가 있으므로 여러 개를 가리키는 these입니다.|!This: this는 하나이고 is와 씁니다.; !That: that은 하나이고 is와 씁니다.
Those {are} his books.|저것들은 그의 책이에요.|여러 개이므로 are입니다.|!is: 여러 개에는 are를 씁니다.; !am: am은 I와만 씁니다.
These {shoes} are nice.|이 신발은 멋져요.|these 뒤에는 s가 붙은 낱말이 옵니다.|!shoe: these 뒤에는 여러 개를 나타내는 모양이 옵니다.; !a shoe: a는 하나일 때만 씁니다.
Are {those} your socks?|저것들은 당신 양말인가요?|are와 socks가 있으므로 여러 개입니다.|!that: that은 하나이고 is와 씁니다.; !this: this는 하나이고 is와 씁니다.
{What are} these?|이것들은 뭐예요?|여러 개를 물을 때는 What are입니다.|!What is: these와 is는 짝이 아닙니다.; !What: are가 빠졌습니다.`),
    words("In the kitchen", "부엌 물건", "부엌에서 쓰는 물건을 익힙니다.",
      `하나인지 여럿인지: 부엌에는 물건이 여러 개 있습니다. 배우면서 plate, plates처럼 여러 개일 때의 모양도 함께 말해 보세요.`,
      `kitchen|부엌|키친|t는 거의 들리지 않습니다. 닭고기 chicken과 헷갈리지 마세요.|My mom is in the kitchen.|엄마는 부엌에 계세요.
plate|접시|플레잇|pl을 ‘으’ 없이 붙입니다.|I need two plates.|접시 두 개가 필요해요.
spoon|숟가락|스푼|oo를 길게 읽습니다.|Here is a spoon.|여기 숟가락이 있어요.
glass|유리컵, 유리|글래스|유리로 만든 컵입니다. 손잡이가 있는 것은 cup입니다.|I want a glass of water.|물 한 잔 주세요.
bowl|그릇|보울|밥이나 국을 담는 움푹한 그릇입니다.|The bowl is hot.|그릇이 뜨거워요.`),
    talk("Whose shoes are these?", "듣기: 누구 신발이에요?", "신발의 주인을 찾는 대화를 듣습니다.",
      `they도 물건에: 물건 여러 개를 다시 말할 때는 they를 씁니다. 사람에게만 쓰는 말이 아닙니다.`,
      "Are these yours? - Yes, they are. / No, they aren't.", "these와 they를 들으면 여러 개 이야기라고 생각하세요.",
      `W|Are these your shoes?|이거 당신 신발이에요?
M|No, they aren't. My shoes are brown.|아니요. 제 신발은 갈색이에요.
W|Are those your gloves?|저건 당신 장갑이에요?
M|Yes, they are. Thanks!|네, 맞아요. 고마워요!`,
      `Are these your shoes?|이거 당신 신발이에요?|여러 개이므로 these와 are입니다.
No, they aren't.|아니요, 안 그래요.|aren't는 are not을 줄인 말입니다.
My shoes are brown.|제 신발은 갈색이에요.|신발은 짝이므로 are입니다.
Are those your gloves?|저건 당신 장갑이에요?|멀리 있는 여러 개는 those입니다.`,
      `남자의 물건은 무엇인가요?|장갑|처음 보여 준 신발: No, they aren't.라고 했습니다. 남자의 신발은 갈색입니다.; 양말: 대화에 나오지 않습니다.|Are those your gloves?에 Yes, they are.라고 답했습니다.`,
      `Are these your keys?|이거 당신 열쇠예요?|Yes, they are.|Yes, it is.: 여러 개이므로 they are로 답합니다.; Yes, I am.: 나에 대한 질문이 아닙니다.|these로 물으면 they로 답합니다.
What are those?|저것들은 뭐예요?|They're birds.|It's a bird.: 여러 개를 물었으므로 they로 답합니다.; I'm a student.: 나에 대한 질문이 아닙니다.|여러 개이므로 They're입니다.`),
    pattern("There is, there are", "~이 있어요", "무엇이 있는지 말합니다.",
      `존재를 말하는 틀: ‘탁자 위에 컵이 있어요’는 There is a cup on the table.입니다. 여기서 there는 ‘저기’라는 뜻이 거의 없습니다.
have와의 차이: 내가 가지고 있으면 I have, 어떤 장소에 있으면 There is입니다.
하나면 is, 여럿이면 are: 뒤에 오는 물건의 수에 맞춥니다.`,
      "There is a … / There are + 여러 개", "뒤에 오는 물건이 하나인지 여럿인지 먼저 보세요.",
      `There {is} a cup on the table.|탁자 위에 컵이 하나 있어요.|a cup, 하나이므로 is입니다.|!are: 하나이므로 is입니다.; !has: there와 has는 함께 쓰지 않습니다.
There {are} two chairs.|의자가 두 개 있어요.|two chairs, 여럿이므로 are입니다.|!is: 둘이므로 are입니다.; !have: there와 have는 함께 쓰지 않습니다.
{There} is a dog in the park.|공원에 개가 한 마리 있어요.|무엇이 있다고 말할 때 there로 시작합니다.|!Their: 소리는 같지만 their는 ‘그들의’입니다.; !Here have: here와 have를 이렇게 쓰지 않습니다.
There are many {people}.|사람이 많아요.|people은 이미 여러 사람을 뜻해서 s를 붙이지 않습니다.|!person: person은 한 사람입니다.; !a people: a와 people은 함께 쓰지 않습니다.
{Is there} a bank here?|여기 은행이 있나요?|is를 앞으로 보내면 질문이 됩니다.|!Are there: a bank, 하나이므로 is입니다.; !Have there: there와 have는 함께 쓰지 않습니다.`),
    words("Places to go", "동네의 장소", "동네에서 자주 가는 장소를 익힙니다.",
      `There is a … 와 함께: 장소 이름을 배우면 바로 There is a bank.처럼 말해 보세요.`,
      `store|가게|스토어|shop과 거의 같은 뜻입니다. 미국에서는 store를 더 많이 씁니다.|There is a store here.|여기 가게가 있어요.
bank|은행|뱅크|a에서 입을 크게 벌립니다.|The bank is open.|은행이 열려 있어요.
hospital|병원|하스피털|앞쪽 [하]에 힘을 줍니다.|My sister is in the hospital.|제 언니는 병원에 있어요.
hotel|호텔|호우텔|뒤쪽 [텔]에 힘을 줍니다.|The hotel is very big.|그 호텔은 아주 커요.
restaurant|식당|레스터런트|가운데 au는 거의 들리지 않습니다.|This is a good restaurant.|여기는 좋은 식당이에요.`),
    words("Special plurals", "모양이 바뀌는 여러 개", "s를 붙이지 않고 모양이 바뀌는 낱말을 익힙니다.",
      `규칙을 어기는 친구들: man은 men, woman은 women, foot은 feet입니다. 아주 자주 쓰는 낱말이라 옛날 모양이 그대로 남았습니다.`,
      `men|남자들|멘|man의 여럿입니다. 입을 man보다 작게 벌립니다.|There are two men.|남자 두 명이 있어요.
women|여자들|위민|o를 ‘이’로 읽는 특별한 낱말입니다.|The women are doctors.|그 여자들은 의사예요.
feet|발 (두 개)|핏|foot(발 하나)의 여럿입니다.|My feet are cold.|발이 시려요.
teeth|이 (여러 개)|티쓰|tooth(이 하나)의 여럿입니다. 끝의 th에서 혀끝을 내미세요.|Brush your teeth, please.|이를 닦으세요.
person|사람 한 명|퍼슨|여러 명은 people입니다.|She is a nice person.|그녀는 좋은 사람이에요.`),
    pattern("Some and any", "몇 개, 조금", "정확한 수를 말하지 않고 여러 개를 말합니다.",
      `some은 ‘몇 개, 조금’: 정확한 수를 모르거나 중요하지 않을 때 some을 씁니다. 한국어로는 ‘좀’에 가깝습니다.
질문과 not에는 any: Do you have any …? / I don't have any … 처럼 묻거나 없다고 할 때는 any로 바뀝니다.`,
      "I have some … / I don't have any …", "not이나 물음표가 있으면 any, 아니면 some입니다.",
      `I have {some} apples.|저는 사과가 몇 개 있어요.|있다고 말하는 문장이므로 some입니다.|!any: any는 질문이나 not과 함께 씁니다.; !a: a는 하나라서 apples와 맞지 않습니다.
I don't have {any} pens.|저는 펜이 하나도 없어요.|not이 있으므로 any입니다.|!some: 없다고 할 때는 any를 씁니다.; !a: a는 하나라서 pens와 맞지 않습니다.
Do you have {any} questions?|질문이 있으세요?|묻는 문장이므로 any입니다.|!a: questions에 s가 있으므로 a는 쓸 수 없습니다.; !an: an은 하나일 때 씁니다.
There are some {eggs}.|달걀이 몇 개 있어요.|are와 some이 있으므로 여러 개입니다.|!egg: 여러 개이므로 eggs입니다.; !an egg: some과 an은 함께 쓰지 않습니다.
I want {some} water.|저는 물을 좀 원해요.|물은 셀 수 없어서 a 대신 some을 씁니다.|!a: 물은 하나, 둘로 세지 않습니다.; !many: many는 셀 수 있는 것에 씁니다.`),
    story("My street", "읽기: 우리 동네", "동네에 무엇이 있는지 읽습니다.",
      `지도를 그리듯이: There is가 나올 때마다 장소가 하나씩 늘어납니다. 손으로 작은 지도를 그려 보면 더 재미있습니다.`,
      "There is a … / There are …", "There is와 There are 바로 뒤의 낱말을 찾으세요.",
      `I live on a small street.
There is a bank. There are two restaurants.
There is a park, too. There are many trees.
There isn't a hospital here.
I like my street!`,
      `I live on a small street.|저는 작은 길에 살아요.|street는 ‘길, 거리’입니다.
There are two restaurants.|식당이 두 곳 있어요.|둘이므로 are와 s가 필요합니다.
There are many trees.|나무가 많아요.|many 뒤에는 trees입니다.
There isn't a hospital here.|여기에는 병원이 없어요.|isn't로 ‘없다’고 말합니다.`,
      `이 길에 둘 있는 것은 무엇인가요?|식당|은행: There is a bank. 하나입니다.; 공원: There is a park. 하나입니다.|two restaurants라고 했습니다.
이 길에 없는 것은 무엇인가요?|병원|나무: many trees라고 했습니다.; 공원: There is a park, too.라고 했습니다.|There isn't a hospital here.라고 했습니다.`),
    talk("Is there a bank here?", "듣기: 여기 은행이 있어요?", "가까운 장소를 묻는 대화를 듣습니다.",
      `near here는 ‘이 근처에’: Is there a … near here?는 여행할 때 가장 유용한 질문입니다. 빈칸에 가고 싶은 곳을 넣으면 됩니다.`,
      "Is there a … near here?", "No를 듣더라도 뒤에 다른 곳을 알려 줄 수 있으니 끝까지 들으세요.",
      `M|Excuse me. Is there a bank near here?|실례합니다. 이 근처에 은행이 있나요?
W|No, there isn't. But there is a store.|아니요, 없어요. 그런데 가게는 있어요.
M|Is there an ATM in the store?|가게에 현금인출기가 있나요?
W|Yes, there are two.|네, 두 대 있어요.`,
      `Is there a bank near here?|이 근처에 은행이 있나요?|near here는 ‘이 근처에’입니다.
No, there isn't.|아니요, 없어요.|there로 물으면 there로 답합니다.
There is a store.|가게가 있어요.|하나이므로 is입니다.
Yes, there are two.|네, 두 개 있어요.|둘이므로 are입니다.`,
      `근처에 없는 곳은 어디인가요?|은행|가게: there is a store라고 했습니다.; 현금인출기: 가게 안에 두 대 있다고 했습니다.|Is there a bank?에 No, there isn't.라고 답했습니다.
현금인출기는 몇 대인가요?|두 대|한 대: Yes, there are two.라고 했습니다.; 열 대: ten이라는 말은 나오지 않습니다.|there are two라고 했습니다.`,
      `Is there a hotel near here?|이 근처에 호텔이 있나요?|Yes, there is.|Yes, it has.: there로 물으면 there로 답합니다.; Yes, I am.: 나에 대한 질문이 아닙니다.|Is there로 물었으므로 there is로 답합니다.`),
    speakUp("What is in the room?", "말하기: 방에 무엇이 있어요?", "주변에 있는 것을 여러 개로 말합니다.",
      `지금 있는 방을 둘러보세요: 하나인 것은 There is a …, 여럿인 것은 There are … 로 말하면 됩니다.`,
      "There is a … / There are two …", "물건 끝의 s까지 분명하게 소리 내세요.",
      `There are two windows.|창문이 두 개 있어요.|windows의 끝소리는 z처럼 울립니다.
These are my shoes.|이것은 제 신발이에요.|these를 길게 ‘디이즈’처럼 말합니다.
Is there a restaurant here?|여기 식당이 있나요?|끝을 살짝 올립니다.
I have some books.|저는 책이 몇 권 있어요.|some은 약하게 말합니다.`,
      `What are these?|이것들은 뭐예요?|They're spoons.|It's a spoon.: 하나일 때의 대답입니다.; There is spoons.: 여러 개이므로 there are라고 해야 합니다.|these로 물었으니 they로 답합니다.`,
      `What is in your room?|방에 있는 물건을 두 가지 이상 말하세요.|there is, there are, there's, i have => There is / are 문장; and, two, three, four, some, many, a, an => 수를 나타내는 말|There is a bed and there are two chairs.|침대가 하나 있고 의자가 두 개 있어요.|하나에는 is, 여럿에는 are를 썼습니다.`),
    write("What is there?", "쓰기: 있는 것 쓰기", "장소에 있는 것을 씁니다.",
      `is와 are는 뒤를 보고 정합니다: There 다음에 바로 쓰지 말고, 뒤에 올 물건이 하나인지 여럿인지 먼저 생각하세요.`,
      "There is a … / There are + 여러 개", "are를 썼다면 뒤의 낱말에 s가 있는지 확인하세요.",
      `There {are} three cats.|고양이가 세 마리 있어요.|셋이므로 are입니다.|!is: 셋이므로 are입니다.
There is {a} chair.|의자가 하나 있어요.|하나이므로 a를 씁니다.|!two: two 뒤에는 chairs가 와야 합니다.
{These} are my books.|이것들은 제 책이에요.|여러 개이므로 these입니다.|!This: this는 is와 씁니다.`,
      `은행이 하나 있어요.|There is a bank|하나이므로 is와 a를 씁니다.
이것들은 제 열쇠예요.|These are my keys|keys이므로 these are입니다.`,
      `Write about your street or your room.|동네나 방에 무엇이 있는지 쓰세요.|9|there is, there are, there's => There is / are 문장; and, two, three, many, some => 수를 나타내는 말|There is a park. There are two stores and many trees.|하나와 여럿을 섞어 쓰면 글이 자연스러워집니다.`),
  ]),

  unit("Food I like", "좋아하는 음식", "음식 이름을 배우고 좋아하는 것과 싫어하는 것을 말합니다.", [
    words("Fruit", "과일", "과일 이름을 익힙니다.",
      `좋아하는 것을 말할 때는 여러 개로: ‘사과를 좋아해요’는 I like apples.입니다. 사과 전체를 말하므로 s를 붙입니다.`,
      `apple|사과|애플|모음 소리로 시작하므로 an apple입니다.|I eat an apple.|저는 사과를 하나 먹어요.
banana|바나나|버내너|가운데 [내]에만 힘을 줍니다.|The banana is yellow.|바나나는 노란색이에요.
grape|포도|그레이프|보통 여러 알이므로 grapes라고 합니다.|I like green grapes.|저는 청포도를 좋아해요.
strawberry|딸기|스트로베리|여러 개는 y를 ies로 바꿔 strawberries입니다.|This is a big strawberry.|이것은 큰 딸기예요.
lemon|레몬|레먼|l에서 혀끝을 윗니 뒤에 대세요.|I want tea with lemon.|저는 레몬 차를 원해요.`),
    pattern("I like", "저는 ~을 좋아해요", "좋아하는 것을 말합니다.",
      `am이 필요 없습니다: like(좋아하다)는 동작을 나타내는 말이라 I like로 바로 씁니다. I am like라고 하지 않습니다.
좋아하는 것은 뒤에: 한국어는 ‘커피를 좋아해요’이지만 영어는 ‘좋아해요 커피를’의 순서입니다.`,
      "I like + 좋아하는 것.", "I 다음에 like가 바로 오는지, 사이에 am이 끼지 않았는지 확인하세요.",
      `I {like} coffee.|저는 커피를 좋아해요.|I 뒤에 like를 바로 씁니다.|!am like: am과 like를 함께 쓰지 않습니다.; !likes: likes는 he나 she와 씁니다.
I like {apples}.|저는 사과를 좋아해요.|사과 전체를 말하므로 s를 붙입니다.|!apple: 종류 전체를 좋아한다고 할 때는 여러 개로 말합니다.; !a apples: a는 하나일 때만 쓰고, 모음 앞에서는 an입니다.
{I like} fish.|저는 생선을 좋아해요.|‘누가, 어떻게 하다, 무엇을’의 순서입니다.|!Like I: 누가가 먼저 와야 합니다.; !I'm like: am과 like를 함께 쓰지 않습니다.
You {like} milk.|당신은 우유를 좋아해요.|you 뒤에도 like를 그대로 씁니다.|!are like: are와 like를 함께 쓰면 ‘~와 비슷하다’는 뜻이 됩니다.; !likes: likes는 he나 she와 씁니다.
I like {it} very much.|저는 그것을 아주 좋아해요.|이미 말한 음식은 it으로 다시 말합니다.|!its: its는 ‘그것의’입니다.; !he: 음식에는 he를 쓰지 않습니다.`),
    words("Meals", "밥과 반찬", "식사 때 먹는 음식을 익힙니다.",
      `rice는 밥도 되고 쌀도 됩니다: 영어에는 ‘밥’과 ‘쌀’의 구별이 없습니다. 셀 수 없어서 a를 붙이지 않습니다.`,
      `rice|밥, 쌀|라이스|r에서 혀끝을 대면 lice(이, 벌레)로 들립니다. 조심하세요.|I eat rice every day.|저는 매일 밥을 먹어요.
bread|빵|브레드|ea를 짧은 ‘에’로 읽습니다. 셀 수 없는 말입니다.|I like warm bread.|저는 따뜻한 빵을 좋아해요.
soup|국, 수프|숩|ou를 ‘우’로 읽습니다.|The soup is hot.|국이 뜨거워요.
meat|고기|밋|meet(만나다)과 소리가 같습니다.|I don't eat meat.|저는 고기를 먹지 않아요.
egg|달걀|에그|모음 소리로 시작하므로 an egg입니다.|I want two eggs.|저는 달걀 두 개를 원해요.`),
    pattern("I don't like", "저는 ~을 좋아하지 않아요", "don't로 싫어하는 것을 말합니다.",
      `동작 말에는 don't: am, are, is 뒤에는 not을 붙였지만 like, eat, want 같은 동작 말에는 그 앞에 don't를 놓습니다.
don't는 do not: 줄인 말이 don't입니다. 발음은 [도운트]이고 끝의 t는 거의 들리지 않습니다.`,
      "I don't + 동작 말", "am이 있으면 not, 동작 말이면 don't를 고르세요.",
      `I {don't} like fish.|저는 생선을 좋아하지 않아요.|like는 동작 말이므로 don't입니다.|!am not: am not은 상태나 직업을 말할 때 씁니다.; !not: not만으로는 안 되고 do가 필요합니다.
I don't {like} coffee.|저는 커피를 좋아하지 않아요.|don't 뒤에는 동작 말이 그대로 옵니다.|!likes: don't 뒤에서는 모양을 바꾸지 않습니다.; !am like: am은 필요 없습니다.
I {don't eat} meat.|저는 고기를 먹지 않아요.|don't, 동작 말의 순서입니다.|!eat don't: don't가 먼저 옵니다.; !no eat: no는 동작 말 앞에 쓰지 않습니다.
You {don't} like soup.|당신은 국을 좋아하지 않아요.|you에도 don't를 씁니다.|!aren't: aren't는 상태를 말할 때 씁니다.; !doesn't: doesn't는 he나 she와 씁니다.
I {am not} hungry.|저는 배고프지 않아요.|hungry는 상태를 나타내므로 am not입니다.|!don't: 상태를 나타내는 말에는 don't를 쓰지 않습니다.; !not am: am이 먼저, not이 뒤입니다.`),
    talk("Do you like pizza?", "듣기: 피자 좋아해요?", "좋아하는 음식을 묻는 대화를 듣습니다.",
      `Do you like …?: 상대의 취향을 묻는 말입니다. 대답은 Yes, I do. 또는 No, I don't.로 짧게 합니다.`,
      "Do you like …? - Yes, I do. / No, I don't.", "do로 물었으면 do로 답하는 것을 귀로 확인하세요.",
      `W|Do you like pizza?|피자 좋아해요?
M|Yes, I do! I love pizza.|네! 정말 좋아해요.
W|Do you like fish?|생선 좋아해요?
M|No, I don't. I like chicken.|아니요. 저는 닭고기를 좋아해요.`,
      `Do you like pizza?|피자 좋아해요?|do로 시작하는 질문입니다.
Yes, I do.|네, 좋아해요.|like를 다시 말하지 않고 do로 답합니다.
No, I don't.|아니요, 안 좋아해요.|don't로 짧게 답합니다.
I love pizza.|저는 피자를 정말 좋아해요.|love는 like보다 훨씬 좋아한다는 뜻입니다.`,
      `남자가 좋아하지 않는 것은?|생선|피자: I love pizza.라고 했습니다.; 닭고기: I like chicken.이라고 했습니다.|Do you like fish?에 No, I don't.라고 답했습니다.`,
      `Do you like bananas?|바나나 좋아해요?|Yes, I do.|Yes, I am.: do로 물으면 do로 답합니다.; Yes, it is.: 물건의 상태를 묻는 말이 아닙니다.|do로 물었으니 I do입니다.
Do you like coffee?|커피 좋아해요?|No, I like tea.|No, I'm not.: do로 물었으므로 No, I don't.여야 합니다.; I'm coffee.: ‘나는 커피다’라는 뜻이 됩니다.|아니라고 하고 좋아하는 것을 말하면 친절한 대답입니다.`),
    words("Vegetables and more", "채소와 재료", "채소와 자주 쓰는 재료를 익힙니다.",
      `salty와 sweet: 재료를 배우면 맛도 말하고 싶어집니다. 소금(salt)에 y를 붙이면 salty(짠)가 됩니다.`,
      `potato|감자|포테이토우|가운데 [테이]에 힘을 줍니다. 여러 개는 potatoes입니다.|I like hot potatoes.|저는 뜨거운 감자를 좋아해요.
tomato|토마토|토메이토우|가운데 [메이]에 힘을 줍니다.|This tomato is red.|이 토마토는 빨간색이에요.
onion|양파|어니언|o를 ‘어’로 읽습니다.|I don't like onions.|저는 양파를 좋아하지 않아요.
salt|소금|쏠트|a를 ‘오’에 가깝게 읽습니다.|Salt, please.|소금 좀 주세요.
sugar|설탕|슈거|s를 sh처럼 읽는 특별한 낱말입니다.|I don't want sugar.|저는 설탕을 원하지 않아요.`),
    pattern("Do you like it?", "좋아해요?", "Do you로 묻고 답합니다.",
      `맨 앞에 Do를 놓기: You like coffee.를 질문으로 만들려면 앞에 Do만 놓으면 됩니다. 나머지 순서는 그대로입니다.
are와 헷갈리지 마세요: 뒤에 동작 말(like, eat, want)이 있으면 Do, 상태나 직업(happy, a student)이면 Are입니다.`,
      "Do you + 동작 말 …? / Are you + 상태 …?", "뒤에 오는 말이 동작인지 상태인지 보고 Do와 Are를 고르세요.",
      `{Do} you like tea?|차를 좋아해요?|like는 동작 말이므로 Do입니다.|!Are: like 앞에서는 are로 묻지 않습니다.; !Does: does는 he나 she와 씁니다.
{Do you} eat meat?|고기를 먹어요?|Do, you, 동작 말의 순서입니다.|!You do: 질문에서는 Do가 먼저 옵니다.; !Are you: eat은 동작 말이므로 Do입니다.
Yes, I {do}.|네, 그래요.|do로 물으면 do로 답합니다.|!am: am은 are로 물었을 때 씁니다.; !like: 짧게 답할 때는 do를 씁니다.
{Are} you hungry?|배고파요?|hungry는 상태이므로 Are입니다.|!Do: 상태를 물을 때는 are를 씁니다.; !Is: is는 you와 쓰지 않습니다.
What {do} you like?|무엇을 좋아해요?|what이 있어도 그 뒤에 do you가 옵니다.|!are: like가 있으므로 do입니다.; !is: is는 you와 쓰지 않습니다.`),
    words("Taste", "맛", "맛을 나타내는 말을 익힙니다.",
      `맛있다는 한마디: 음식을 대접받으면 It's delicious! 또는 It's good!이라고 말하세요. 가장 좋은 인사입니다.`,
      `delicious|맛있는|딜리셔스|가운데 [리]에 힘을 줍니다.|This soup is delicious!|이 국 맛있어요!
sweet|단|스윗|ee를 길게 읽습니다.|The cake is sweet.|케이크가 달아요.
spicy|매운|스파이씨|‘뜨거운’의 hot도 맵다는 뜻으로 씁니다.|I like spicy food.|저는 매운 음식을 좋아해요.
sour|신|싸워|레몬의 맛입니다.|This lemon is sour.|이 레몬은 셔요.
salty|짠|쏠티|salt(소금)에 y를 붙인 말입니다.|It is too salty.|너무 짜요.`),
    words("Breakfast, dinner", "식사와 마실 것", "식사 이름과 마실 것을 익힙니다.",
      `식사 앞에는 a를 쓰지 않습니다: I eat breakfast.처럼 바로 씁니다. ‘아침을 먹다’는 have breakfast라고도 합니다.`,
      `breakfast|아침 식사|브렉퍼스트|ea를 짧은 ‘에’로 읽습니다.|I eat breakfast at seven.|저는 일곱 시에 아침을 먹어요.
dinner|저녁 식사|디너|짧은 i로 읽습니다.|Dinner is ready.|저녁이 준비됐어요.
water|물|워터|미국에서는 [워러]처럼 들립니다.|I drink water.|저는 물을 마셔요.
coffee|커피|커피|f에서 윗니를 아랫입술에 대세요. p로 하면 copy(복사)로 들립니다.|I drink coffee every morning.|저는 매일 아침 커피를 마셔요.
juice|주스|주스|ui를 ‘우’로 읽습니다.|I like orange juice.|저는 오렌지 주스를 좋아해요.`),
    story("What we eat", "읽기: 우리가 먹는 것", "좋아하는 음식에 대한 글을 읽습니다.",
      `but을 만나면 방향이 바뀝니다: but은 ‘하지만’입니다. 앞에 좋아한다는 말이 있으면 뒤에는 싫어한다는 말이 나올 때가 많습니다.`,
      "I like … but I don't like …", "but 앞과 뒤를 따로 나누어 읽으세요.",
      `My name is Hana. I like fruit.
I like bananas and grapes, but I don't like lemons.
For breakfast, I eat eggs and bread.
I drink milk. I don't drink coffee.
What do you like?`,
      `I like bananas and grapes.|저는 바나나와 포도를 좋아해요.|and로 두 가지를 이었습니다.
I don't like lemons.|저는 레몬을 좋아하지 않아요.|동작 말 앞에 don't를 놓았습니다.
I eat eggs and bread.|저는 달걀과 빵을 먹어요.|bread는 셀 수 없어 s가 없습니다.
What do you like?|당신은 무엇을 좋아해요?|what 뒤에 do you가 옵니다.`,
      `하나가 좋아하지 않는 과일은?|레몬|포도: bananas and grapes를 좋아한다고 했습니다.; 바나나: 좋아하는 과일로 나옵니다.|but I don't like lemons라고 했습니다.
하나가 아침에 마시는 것은?|우유|커피: I don't drink coffee.라고 했습니다.; 주스: juice라는 말은 나오지 않습니다.|I drink milk.라고 했습니다.`),
    talk("Dinner time", "듣기: 저녁 시간", "식탁에서 나누는 대화를 듣습니다.",
      `더 권할 때: Do you want some more?는 ‘더 줄까요?’입니다. 받으려면 Yes, please., 사양하려면 No, thank you.입니다.`,
      "It's delicious! / Do you want some more?", "Yes, please와 No, thank you 가운데 어느 쪽인지 들으세요.",
      `M|This soup is delicious!|이 국 정말 맛있어요!
W|Thank you! Do you want some more?|고마워요! 더 줄까요?
M|Yes, please. Is it spicy?|네, 주세요. 이거 매운가요?
W|No, it isn't. Here you are.|아니요. 여기 있어요.`,
      `This soup is delicious!|이 국 맛있어요!|음식을 칭찬하는 말입니다.
Do you want some more?|더 드릴까요?|more는 ‘더’입니다.
Yes, please.|네, 주세요.|권하는 것을 받을 때 씁니다.
Here you are.|여기 있어요.|물건을 건네며 하는 말입니다.`,
      `두 사람이 먹는 음식은 무엇인가요?|국|빵: bread라는 말은 나오지 않습니다.; 고기: meat라는 말은 나오지 않습니다.|This soup is delicious!라고 했습니다.
남자는 더 먹고 싶어 하나요?|네, 더 원한다|아니요, 배부르다: 사양할 때는 No, thank you.라고 합니다.; 아니요, 너무 맵다: 맵지 않다고 했습니다.|Yes, please.라고 했습니다.`,
      `Do you want some tea?|차 좀 드릴까요?|No, thank you.|No, I'm not.: do로 물었으므로 맞지 않습니다.; You're welcome.: 고맙다는 말에 하는 대답입니다.|정중하게 사양하는 말입니다.`),
    speakUp("My favorite food", "말하기: 좋아하는 음식", "좋아하는 음식과 싫어하는 음식을 말합니다.",
      `한 가지씩 짧게: I like …. I don't like …. 두 문장이면 됩니다. 한국 음식은 kimchi, bulgogi처럼 그대로 말해도 됩니다.`,
      "I like … / I don't like …", "like의 l에서 혀끝을 윗니 뒤에 대고 시작하세요.",
      `I like spicy food.|저는 매운 음식을 좋아해요.|spicy에 힘을 줍니다.
Do you like fruit?|과일 좋아해요?|끝을 살짝 올립니다.
I don't like onions.|저는 양파를 좋아하지 않아요.|don't의 t는 거의 들리지 않습니다.
What do you like?|무엇을 좋아해요?|what과 like에 힘을 줍니다.`,
      `What do you eat for breakfast?|아침으로 무엇을 먹어요?|I eat rice and soup.|I eat at seven.: 무엇이 아니라 언제에 대한 대답입니다.; Yes, I do.: what으로 물으면 yes로 답하지 않습니다.|무엇을 물었으니 음식 이름으로 답합니다.`,
      `What food do you like?|좋아하는 음식을 말하세요.|i like, i love => I like 문장|I like chicken and rice.|저는 닭고기와 밥을 좋아해요.|I like 뒤에 음식을 바로 말하고 and로 하나를 더했습니다.
Do you like coffee?|네 또는 아니요로 답하고 한마디 더 하세요.|yes, no => yes나 no; do, don't, like, love, drink => do나 like|Yes, I do. I drink it every day.|네, 좋아해요. 매일 마셔요.|do로 짧게 답한 뒤 한 문장을 더했습니다.`),
    write("I like, I don't like", "쓰기: 좋아하는 것과 싫어하는 것", "음식에 대한 취향을 씁니다.",
      `but으로 한 문장 만들기: 두 문장을 but으로 이으면 더 자연스럽습니다. I like tea, but I don't like coffee.`,
      "I like …, but I don't like …", "like 앞에 am이 들어가지 않았는지 확인하세요.",
      `I {like} apples.|저는 사과를 좋아해요.|I 뒤에 like를 바로 씁니다.|!am like: am은 필요 없습니다.
I {don't} like onions.|저는 양파를 좋아하지 않아요.|동작 말 앞에는 don't입니다.|!am not: 상태가 아니라 동작 말이므로 don't입니다.
{Do} you like tea?|차 좋아해요?|like로 물을 때는 Do로 시작합니다.|!Are: like 앞에서는 Do를 씁니다.`,
      `저는 우유를 좋아해요.|I like milk|milk는 셀 수 없어서 s를 붙이지 않습니다.
저는 고기를 먹지 않아요.|I don't eat meat|don't 뒤에 eat을 그대로 씁니다.`,
      `Write what food you like and what you don't like.|좋아하는 음식과 싫어하는 음식을 쓰세요.|8|i like, i love => 좋아하는 것; don't like, do not like, don't eat => 싫어하는 것|I like rice and eggs, but I don't like fish.|but으로 두 마음을 한 문장에 담았습니다.`),
  ]),

  unit("At the café", "주문하기", "원하는 것을 말하고 공손하게 주문합니다.", [
    pattern("I want", "저는 ~을 원해요", "원하는 것을 말합니다.",
      `want는 솔직한 말: ‘~을 원하다, ~하고 싶다’입니다. 가족이나 친구에게는 괜찮지만 가게에서는 조금 어린아이 같거나 강하게 들릴 수 있습니다.
가게에서는 I'd like: 같은 뜻의 공손한 말은 I'd like입니다. 뒤의 수업에서 배웁니다.`,
      "I want + 물건. / I want to + 동작.", "물건이면 바로, 동작이면 to를 넣으세요.",
      `I {want} some water.|저는 물을 좀 원해요.|I 뒤에 want를 바로 씁니다.|!am want: am과 want를 함께 쓰지 않습니다.; !wants: wants는 he나 she와 씁니다.
I want {to} sleep.|저는 자고 싶어요.|동작을 원할 때는 want 뒤에 to를 넣습니다.|!a: sleep은 여기서 동작이므로 a가 아니라 to입니다.; !some: some은 물건 앞에 씁니다.
Do you {want} some cake?|케이크 좀 드릴까요?|Do you 뒤에는 동작 말이 그대로 옵니다.|!wants: Do you 뒤에서는 모양을 바꾸지 않습니다.; !wanting: Do you 뒤에는 원래 모양이 옵니다.
I {don't} want sugar.|저는 설탕을 원하지 않아요.|동작 말 앞에는 don't입니다.|!am not: want는 동작 말이므로 don't입니다.; !no: no는 동작 말 앞에 쓰지 않습니다.
What do {you} want?|무엇을 원하세요?|what, do, you, 동작 말의 순서입니다.|!your: your는 ‘당신의’입니다.; !are you: do와 are를 함께 쓰지 않습니다.`),
    words("On the menu", "메뉴에 있는 것", "카페 메뉴에서 자주 보는 말을 익힙니다.",
      `카페의 영어는 이미 익숙합니다: 라테, 샌드위치, 아이스크림처럼 많이 쓰는 말입니다. 힘 주는 자리만 바꾸면 바로 통합니다.`,
      `menu|메뉴, 차림표|메뉴|앞쪽에 힘을 줍니다.|Can I see the menu?|메뉴 좀 볼 수 있을까요?
sandwich|샌드위치|쌘드위치|a에서 입을 크게 벌립니다.|I want a chicken sandwich.|저는 닭고기 샌드위치를 원해요.
salad|샐러드|쌜러드|앞쪽에 힘을 줍니다.|The salad is good here.|여기 샐러드가 맛있어요.
ice cream|아이스크림|아이스크림|두 낱말로 띄어 씁니다.|I love ice cream.|저는 아이스크림을 정말 좋아해요.
cookie|쿠키, 과자|쿠키|oo는 짧은 ‘우’입니다.|Two cookies, please.|쿠키 두 개 주세요.`),
    pattern("Can I have …?", "~ 주시겠어요?", "공손하게 주문합니다.",
      `주문의 기본: Can I have a coffee, please?는 직역하면 ‘커피를 가질 수 있을까요?’이고, 뜻은 ‘커피 주시겠어요?’입니다. 어느 가게에서나 통합니다.
Give me는 피하세요: Give me coffee.는 명령처럼 들립니다. 한국어의 ‘주세요’를 그대로 옮기지 마세요.`,
      "Can I have + 주문할 것, please?", "Can I have까지는 언제나 똑같습니다. 한 덩어리로 외우세요.",
      `{Can} I have a coffee, please?|커피 한 잔 주시겠어요?|부탁은 Can I로 시작합니다.|!Am: am은 상태를 말할 때 씁니다.; !Is: is는 I와 함께 쓰지 않습니다.
Can I {have} some water?|물 좀 주시겠어요?|can 뒤에는 동작 말이 그대로 옵니다.|!has: can 뒤에서는 모양을 바꾸지 않습니다.; !am: can과 am을 이렇게 함께 쓰지 않습니다.
Can {I} have the menu?|메뉴 좀 주시겠어요?|내가 받는 것이므로 I입니다.|!me: me는 ‘나를, 나에게’라서 여기 올 수 없습니다.; !my: my는 ‘나의’입니다.
Can I have {a} sandwich, please?|샌드위치 하나 주시겠어요?|하나를 주문하므로 a입니다.|!an: sandwich는 ㅅ 소리로 시작하므로 a입니다.; !two: two 뒤에는 sandwiches가 와야 합니다.
{Can I} sit here?|여기 앉아도 돼요?|‘~해도 돼요?’도 Can I로 묻습니다.|!I can: 질문에서는 Can이 먼저 옵니다.; !Do I can: do와 can을 함께 쓰지 않습니다.`),
    words("Sizes and amounts", "크기와 양", "주문할 때 필요한 크기와 양을 말합니다.",
      `a cup of coffee: 셀 수 없는 커피는 컵으로 셉니다. of는 ‘~의’라는 뜻이고 아주 약하게 [어브]라고 말합니다.
스몰, 미디엄, 라지: 이미 카페에서 쓰는 말이지만 발음을 확인하세요.`,
      `medium|중간 크기의|미디엄|앞쪽 [미]에 힘을 줍니다.|A medium coffee, please.|중간 크기 커피 주세요.
large|큰, 큰 크기의|라지|ar에서 입을 크게 벌리고 혀를 맙니다.|I want a large juice.|저는 큰 주스를 원해요.
more|더|모어|or에서 혀를 말아 줍니다.|One more, please.|하나 더 주세요.
only|오직, ~만|오운리|‘하나만요’는 Only one입니다.|I want only one.|저는 하나만 원해요.
with|~과 함께, ~을 넣은|위드|th에서 혀끝을 내밀고 울립니다.|Coffee with milk, please.|우유 넣은 커피 주세요.`),
    talk("Ordering a coffee", "듣기: 커피 주문", "카페에서 주문하는 대화를 듣습니다.",
      `점원이 꼭 묻는 말: 크기(What size?)와 여기서 마실지(For here or to go?)입니다. 이 두 질문만 예상하면 주문이 쉬워집니다.
to go는 ‘가져갈게요’: 한국에서 쓰는 ‘테이크아웃’을 미국에서는 to go라고 합니다.`,
      "Can I have …, please? - For here or to go?", "점원의 질문 두 개를 미리 알고 들으면 답이 저절로 들립니다.",
      `W|Hello! What do you want today?|안녕하세요! 오늘은 무엇을 드릴까요?
M|Can I have a coffee, please?|커피 한 잔 주시겠어요?
W|Small or large?|작은 거요, 큰 거요?
M|Small, please.|작은 걸로 주세요.
W|For here or to go?|드시고 가세요, 가져가세요?
M|To go, please.|가져갈게요.`,
      `Can I have a coffee, please?|커피 한 잔 주시겠어요?|주문의 기본 문장입니다.
Small or large?|작은 거요, 큰 거요?|or는 ‘또는’입니다.
For here or to go?|드시고 가세요, 가져가세요?|통째로 외워 두어야 할 질문입니다.
To go, please.|가져갈게요.|여기서 먹을 때는 For here, please.입니다.`,
      `남자가 주문한 크기는?|작은 것|큰 것: large는 점원이 물어본 말입니다. 남자는 Small이라고 답했습니다.; 중간 것: medium이라는 말은 나오지 않습니다.|Small, please.라고 했습니다.
남자는 커피를 어떻게 하나요?|가져간다|가게에서 마신다: 그럴 때는 For here라고 답합니다.; 두 잔을 마신다: 한 잔(a coffee)을 주문했습니다.|To go, please.라고 했습니다.`,
      `For here or to go?|드시고 가세요, 가져가세요?|For here, please.|Yes, please.: 둘 중 하나를 고르는 질문이라 yes로 답할 수 없습니다.; I'm here.: ‘저 여기 있어요’라는 뜻입니다.|or로 물으면 둘 중 하나를 말합니다.`),
    pattern("I'd like", "~ 주세요 (공손하게)", "want보다 공손한 I'd like를 익힙니다.",
      `want의 공손한 짝: I'd like는 I would like를 줄인 말로 ‘~하고 싶습니다, ~ 주세요’입니다.
I like와 헷갈리지 마세요: I like coffee.는 ‘커피를 좋아해요’, I'd like a coffee.는 ‘커피 한 잔 주세요’입니다. 작은 'd 하나가 뜻을 바꿉니다.`,
      "I'd like + 주문할 것, please.", "취향을 말하면 like, 지금 달라고 하면 I'd like입니다.",
      `{I'd} like a salad, please.|샐러드 하나 주세요.|주문할 때는 I'd like입니다.|!I'm: I'm like는 이렇게 쓰지 않습니다.; !I'll am: 이런 말은 없습니다.
I'd {like} some tea.|차를 좀 주세요.|I'd 뒤에는 like가 그대로 옵니다.|!likes: I'd 뒤에서는 모양을 바꾸지 않습니다.; !liking: I'd 뒤에는 원래 모양이 옵니다.
I'd like {two} coffees, please.|커피 두 잔 주세요.|coffees에 s가 있으므로 둘입니다. 가게에서는 커피도 이렇게 셉니다.|!a: a 뒤에는 coffee가 와야 합니다.; !too: 소리는 같지만 ‘또한’입니다.
Would {you} like some water?|물 좀 드릴까요?|손님에게 공손하게 권하는 말입니다.|!your: your는 ‘당신의’입니다.; !I'd: would가 이미 앞에 있습니다.
I'd like coffee {with} milk.|우유를 넣은 커피 주세요.|with는 ‘~을 넣은, ~과 함께’입니다.|!width: 철자가 다른 낱말로 ‘너비’입니다.; !white: white는 ‘흰색’입니다.`),
    words("At the counter", "계산대에서", "계산할 때 쓰는 말을 익힙니다.",
      `카드인지 현금인지: Cash or card?라고 물으면 하나를 골라 Card, please.라고 답하세요.`,
      `money|돈|머니|o를 ‘어’로 읽습니다. 셀 수 없는 말입니다.|I don't have any money.|저는 돈이 하나도 없어요.
dollar|달러|달러|둘 이상이면 dollars입니다.|It is five dollars.|5달러예요.
cash|현금|캐쉬|a에서 입을 크게 벌립니다.|Cash or card?|현금이세요, 카드세요?
pay|돈을 내다|페이|ay를 [에이]로 읽습니다.|I want to pay by card.|카드로 내고 싶어요.
bill|계산서|빌|식당에서는 check라고도 합니다.|Can I have the bill?|계산서 주시겠어요?`),
    pattern("Or", "둘 중 하나", "or로 고르고 고르게 합니다.",
      `or는 ‘또는’: 두 가지 중 하나를 고르게 할 때 가운데에 넣습니다. and(그리고)는 둘 다, or는 하나입니다.
yes로 답하지 않습니다: Tea or coffee?에는 Yes가 아니라 Tea, please.처럼 고른 것을 말합니다.`,
      "A or B? - A, please.", "or를 들으면 두 낱말 가운데 하나를 그대로 따라 말하면 됩니다.",
      `Tea {or} coffee?|차요, 커피요?|하나를 고르라는 말이므로 or입니다.|!are: 소리가 비슷하지만 are는 다리 역할을 하는 말입니다.; and: ‘차와 커피 둘 다’라는 뜻이 됩니다.
Do you want milk {or} sugar?|우유를 원하세요, 설탕을 원하세요?|둘 중 하나를 묻습니다.|!of: of는 ‘~의’입니다.; !on: on은 ‘~ 위에’입니다.
I like tea {and} coffee.|저는 차와 커피를 좋아해요.|둘 다 좋아하므로 and입니다.|!an: an은 모음 앞에 붙이는 말입니다.; !end: end는 ‘끝’입니다.
Is it hot {or} cold?|뜨거워요, 차가워요?|반대되는 두 가지 중 하나를 묻습니다.|and: 뜨거우면서 차갑다는 말이 됩니다.; !for: for는 ‘~을 위해’입니다.
Cash, {please}.|현금으로 할게요.|고른 것 뒤에 please를 붙입니다.|!yes: yes는 고르는 질문의 대답이 아닙니다.; !pleases: please는 모양이 바뀌지 않습니다.`),
    words("Eating out", "식당에서", "식당에서 필요한 말을 익힙니다.",
      `자리를 잡고 부탁하기: 식당에 들어가면 A table for two, please.(두 명 자리요)라고 말하면 됩니다.`,
      `order|주문하다, 주문|오더|or에서 혀를 맙니다.|Can I order now?|지금 주문해도 돼요?
hungry|배고픈|헝그리|u를 ‘어’로 읽습니다. angry(화난)와 구별하세요.|I'm so hungry.|너무 배고파요.
thirsty|목마른|써스티|th에서 혀끝을 내미세요.|I'm thirsty.|목이 말라요.
full|배부른, 가득 찬|풀|f에서 윗니를 쓰세요.|I'm full, thank you.|배불러요, 고맙습니다.
ready|준비된|레디|ea를 짧은 ‘에’로 읽습니다.|Are you ready to order?|주문하시겠어요?`),
    story("The menu", "읽기: 메뉴판", "작은 메뉴판을 읽고 고릅니다.",
      `메뉴판은 문장이 아닙니다: 음식 이름과 숫자만 있습니다. 아는 낱말을 찾고 옆의 숫자를 읽으면 됩니다.
$는 달러: $3은 three dollars라고 읽습니다. 쓸 때는 앞에, 읽을 때는 뒤에 말합니다.`,
      "음식 이름 … 값($)", "찾으려는 음식 이름을 먼저 정하고 그 줄만 읽으세요.",
      `SUNNY CAFÉ
Coffee: small $3, large $5
Tea: $2
Chicken sandwich: $7
Salad: $6
Ice cream: $4
Open 8 to 6`,
      `The tea is two dollars.|차는 2달러예요.|값을 말할 때는 is를 씁니다.
I'd like a chicken sandwich.|닭고기 샌드위치 하나 주세요.|주문은 I'd like로 공손하게 합니다.
Can I have a large coffee?|큰 커피 한 잔 주시겠어요?|크기를 음식 앞에 말합니다.
The café is open.|카페가 열려 있어요.|open은 ‘열린’입니다.`,
      `큰 커피는 얼마인가요?|5달러|3달러: 3달러는 작은(small) 커피입니다.; 2달러: 2달러는 차(tea)입니다.|large $5라고 쓰여 있습니다.
가장 비싼 것은 무엇인가요?|닭고기 샌드위치|샐러드: 샐러드는 6달러입니다.; 아이스크림: 아이스크림은 4달러입니다.|7달러로 가장 큰 숫자입니다.`),
    talk("At the restaurant", "듣기: 식당에서", "식당에서 주문하고 부탁하는 대화를 듣습니다.",
      `Anything else?: ‘더 필요한 것 있으세요?’입니다. 없으면 No, thank you. 또는 That's all.(그게 다예요)이라고 합니다.`,
      "I'd like …, please. - Anything else?", "주문한 음식과 음료를 나누어 들으세요.",
      `W|Are you ready to order?|주문하시겠어요?
M|Yes. I'd like the fish, please.|네. 생선으로 주세요.
W|Would you like a drink?|음료 드릴까요?
M|Water, please.|물 주세요.
W|Anything else?|더 필요한 것 있으세요?
M|No, that's all. Thank you.|아니요, 그게 다예요. 고맙습니다.`,
      `Are you ready to order?|주문하시겠어요?|ready는 ‘준비된’입니다.
I'd like the fish, please.|생선으로 주세요.|메뉴에 있는 바로 그 생선이라 the를 씁니다.
Anything else?|더 필요한 것 있으세요?|주문이 끝날 때쯤 꼭 듣는 말입니다.
No, that's all.|아니요, 그게 다예요.|주문을 마칠 때 하는 말입니다.`,
      `남자가 주문한 것은 무엇인가요?|생선과 물|생선과 주스: juice라는 말은 나오지 않습니다.; 닭고기와 물: chicken이라는 말은 나오지 않습니다.|I'd like the fish와 Water, please라고 했습니다.`,
      `Anything else?|더 필요한 것 있으세요?|No, that's all.|No, I'm not.: Are you로 물었을 때의 대답입니다.; Yes, I am.: 주문과 관계없는 대답입니다.|더 없을 때 쓰는 말입니다.
Would you like some coffee?|커피 좀 드릴까요?|Yes, please.|Yes, I'm like.: 이런 말은 쓰지 않습니다.; Here you are.: 물건을 건네는 사람이 하는 말입니다.|권하는 것을 받을 때는 Yes, please.입니다.`),
    speakUp("Order something", "말하기: 주문해 보세요", "직접 음식과 음료를 주문합니다.",
      `please를 끝에: 부탁하는 문장 끝에 please를 붙이는 습관만 들이면 언제나 공손합니다.`,
      "Can I have …, please? / I'd like …, please.", "Can I have를 [캐나이해브]처럼 한 번에 이어 말해 보세요.",
      `Can I have the menu, please?|메뉴 좀 주시겠어요?|자리에 앉아 처음 하는 말입니다.
I'd like a small coffee.|작은 커피 한 잔 주세요.|'d는 아주 약하게 들립니다.
Can I pay by card?|카드로 내도 돼요?|by card는 ‘카드로’입니다.
A table for two, please.|두 명 자리 부탁합니다.|들어가면서 바로 하는 말입니다.`,
      `What size would you like?|어떤 크기로 드릴까요?|Large, please.|Card, please.: 계산 방법에 대한 대답입니다.; To go, please.: 가져간다는 대답입니다.|크기를 물었으니 크기로 답합니다.`,
      `Hello! What would you like?|음식이나 음료를 공손하게 주문하세요.|can i have, i'd like, i would like, can i get => 공손한 주문; please => please|Can I have a tea and a cookie, please?|차 한 잔과 쿠키 하나 주시겠어요?|Can I have로 시작해 please로 끝냈습니다.
Tea or coffee?|하나를 골라 세 낱말 이상으로 답하세요.|tea, coffee => 고른 것; please, i'd like, i want, can i have => 부탁하는 말|I'd like tea, please.|차로 주세요.|둘 중 하나를 골라 공손하게 말했습니다.`),
    write("An order", "쓰기: 주문서 쓰기", "주문하는 문장을 씁니다.",
      `물음표를 잊지 마세요: Can I have …?는 질문이므로 끝에 물음표(?)를 찍습니다. I'd like …는 마침표입니다.`,
      "Can I have …, please? / I'd like …, please.", "please 앞에는 쉼표(,)를 찍습니다.",
      `Can I {have} a juice, please?|주스 한 잔 주시겠어요?|Can I 뒤에 have를 씁니다.|!has: can 뒤에서는 원래 모양을 씁니다.
I {want} to order.|저는 주문하고 싶어요.|동작을 원할 때 want to를 씁니다.|!am want: am은 필요 없습니다.
Tea {or} coffee?|차요, 커피요?|하나를 고르게 하는 말입니다.|!are: 소리는 비슷하지만 다른 낱말입니다.`,
      `물 좀 주시겠어요?|Can I have some water? / Can I have some water, please? / Can I get some water? / Can I get some water, please?|물은 셀 수 없으므로 some을 씁니다.
저는 배고파요.|I'm hungry|상태이므로 am을 씁니다.`,
      `You are at a café. Write your order.|카페에서 먹고 마실 것을 주문하는 글을 쓰세요.|8|can i have, i'd like, i would like, can i get => 공손한 주문; please => please|Hello. Can I have a coffee and a sandwich, please?|인사, 주문, please의 순서로 썼습니다.`),
  ]),

  unit("Body and feelings", "몸과 기분", "몸의 이름을 배우고 아픈 곳과 기분을 말합니다.", [
    words("My face", "얼굴", "얼굴 부분의 이름을 익힙니다.",
      `둘이면 s: 눈과 귀는 두 개라서 보통 eyes, ears라고 합니다. 코와 입은 하나입니다.`,
      `face|얼굴|페이스|a를 [에이]로 읽습니다.|Wash your face.|얼굴을 씻으세요.
eye|눈|아이|글자 I, 낱말 I와 소리가 같습니다.|My eyes are brown.|제 눈은 갈색이에요.
nose|코|노우즈|s가 z처럼 울립니다.|My nose is cold.|코가 시려요.
mouth|입|마우쓰|ou를 [아우]로 읽습니다. 마우스 mouse와 끝소리가 다릅니다.|Open your mouth.|입을 벌리세요.
ear|귀|이어|끝에서 혀를 말아 줍니다.|My ears are small.|제 귀는 작아요.`),
    words("My body", "몸", "몸의 이름을 익힙니다.",
      `손과 다리는 이미 배웠습니다: hand 손, arm 팔, leg 다리, back 등. 몸을 짚으며 큰 소리로 말해 보세요.`,
      `head|머리|헤드|ea를 짧은 ‘에’로 읽습니다. 머리카락은 hair입니다.|My head is hot.|머리가 뜨거워요.
hair|머리카락|헤어|셀 수 없는 말이라 s를 붙이지 않습니다.|Your hair is long.|당신 머리는 길어요.
finger|손가락|핑거|f에서 윗니를 쓰세요.|I have ten fingers.|저는 손가락이 열 개예요.
foot|발 하나|풋|두 발은 feet입니다.|My foot hurts.|발이 아파요.
stomach|배, 위|스터먹|ch를 ㅋ으로 읽습니다.|My stomach is full.|배가 불러요.`),
    pattern("My head hurts", "머리가 아파요", "아픈 곳을 말합니다.",
      `몸 + hurts: 아픈 곳 이름 뒤에 hurts를 붙이면 ‘~이 아파요’입니다. 한 곳이면 hurts, 두 곳이면 hurt입니다.
I am hurt와는 다릅니다: I'm hurt는 ‘나 다쳤어’입니다. 머리나 배가 아플 때는 아픈 곳으로 문장을 시작하세요.`,
      "My + 몸 한 곳 + hurts. / My + 두 곳 + hurt.", "아픈 곳이 하나이면 hurts, eyes처럼 여럿이면 hurt입니다.",
      `My head {hurts}.|머리가 아파요.|머리는 하나이므로 hurts입니다.|!hurt: 하나일 때는 끝에 s가 붙습니다.; !is hurts: is는 필요 없습니다.
My eyes {hurt}.|눈이 아파요.|눈은 둘이므로 s가 없는 hurt입니다.|!hurts: eyes가 여럿이므로 hurt입니다.; !is hurt: 여럿에는 is를 쓰지 않습니다.
{My} back hurts.|등이 아파요.|내 몸이므로 my를 붙입니다.|!I: I는 ‘나는’이라서 back 앞에 올 수 없습니다.; !Me: me는 ‘나를’입니다.
{Where} does it hurt?|어디가 아파요?|의사가 꼭 묻는 말입니다. where는 ‘어디’입니다.|!Who: who는 ‘누구’입니다.; !Were: 철자가 비슷하지만 다른 낱말입니다.
Does your {leg} hurt?|다리가 아파요?|does로 물으므로 한 곳을 말하는 leg입니다.|!legs: 여럿이면 do로 묻습니다.; !a leg: your와 a는 함께 쓰지 않습니다.`),
    words("Sick", "아플 때", "아픈 증상을 말하는 낱말을 익힙니다.",
      `have a cold: ‘감기에 걸렸어요’는 I have a cold.입니다. I am cold.는 ‘추워요’이니 구별하세요.`,
      `sick|아픈|씩|ck로 짧게 끝냅니다.|I am sick today.|저는 오늘 아파요.
fever|열|피버|f와 v 모두 윗니를 씁니다.|I have a fever.|저는 열이 있어요.
cough|기침, 기침하다|커프|gh를 f로 읽는 특별한 낱말입니다.|I have a bad cough.|기침이 심해요.
medicine|약|메디슨|앞쪽 [메]에 힘을 줍니다.|Take this medicine.|이 약을 드세요.
rest|쉬다, 휴식|레스트|r에서 혀끝을 대지 마세요.|You need rest.|당신은 쉬어야 해요.`),
    talk("At the doctor", "듣기: 병원에서", "아픈 곳을 묻고 답하는 대화를 듣습니다.",
      `What's wrong?: ‘어디가 불편하세요?’입니다. wrong이 ‘틀린’이라서 놀라지 마세요. 걱정하며 묻는 말입니다.`,
      "What's wrong? - My … hurts. / I have a …", "몸 이름과 증상을 나타내는 낱말을 잡으세요.",
      `W|Hello. What's wrong?|안녕하세요. 어디가 불편하세요?
M|My head hurts. And I'm hot.|머리가 아파요. 그리고 더워요.
W|You have a fever. Take this medicine.|열이 있네요. 이 약을 드세요.
M|Thank you, doctor.|고맙습니다, 선생님.`,
      `What's wrong?|어디가 불편하세요?|아프거나 힘들어 보이는 사람에게도 씁니다.
My head hurts.|머리가 아파요.|몸 이름으로 문장을 시작합니다.
You have a fever.|열이 있네요.|열도 have로 말합니다.
Take this medicine.|이 약을 드세요.|약은 eat이 아니라 take를 씁니다.`,
      `남자는 어디가 아픈가요?|머리|배: stomach이라는 말은 나오지 않습니다.; 다리: leg라는 말은 나오지 않습니다.|My head hurts.라고 했습니다.
의사가 준 것은 무엇인가요?|약|물: water라는 말은 나오지 않습니다.; 음식: food라는 말은 나오지 않습니다.|Take this medicine.이라고 했습니다.`,
      `What's wrong?|어디가 불편하세요?|My stomach hurts.|I'm a doctor.: 직업을 말하는 대답입니다.; You're welcome.: 고맙다는 말에 하는 대답입니다.|아픈 곳을 말합니다.`),
    pattern("I feel", "기분이 ~해요", "feel로 몸과 마음의 상태를 말합니다.",
      `feel 뒤에 상태 하나: I feel good.은 ‘기분이 좋아요, 몸이 좋아요’입니다. I am good.과 거의 같지만 ‘느낌’을 강조합니다.
How do you feel?: 상대의 몸과 마음을 걱정하며 물을 때 씁니다.`,
      "I feel + 상태. / How do you feel?", "feel 뒤에는 is나 a 없이 상태를 나타내는 말이 바로 옵니다.",
      `I {feel} sick.|몸이 안 좋아요.|I 뒤에 feel을 바로 씁니다.|!am feel: am과 feel을 함께 쓰지 않습니다.; !feels: feels는 he나 she와 씁니다.
How {do} you feel?|기분이 어때요?|feel은 동작 말이므로 do로 묻습니다.|!are: feel 앞에서는 do를 씁니다.; !is: is는 you와 쓰지 않습니다.
I feel {good} today.|오늘은 기분이 좋아요.|상태를 나타내는 말이 바로 옵니다.|!a good: 뒤에 물건이 없으므로 a를 쓰지 않습니다.; !goodbye: goodbye는 인사말입니다.
I {don't} feel well.|몸이 좋지 않아요.|동작 말이므로 don't입니다. well은 ‘건강한’입니다.|!am not: feel 앞에서는 don't를 씁니다.; !not: do가 빠졌습니다.
Do you feel {better}?|좀 나아졌어요?|better는 ‘더 나은’입니다. 아팠던 사람에게 묻습니다.|!gooder: 이런 말은 없습니다. good의 ‘더’는 better입니다.; !butter: 철자가 비슷하지만 ‘버터’입니다.`),
    words("More feelings", "여러 가지 기분", "기분을 나타내는 말을 더 익힙니다.",
      `sad와 happy 사이: 영어에는 기분을 나타내는 말이 많습니다. 하루에 한 번 거울을 보며 I'm …이라고 오늘의 기분을 말해 보세요.`,
      `excited|신난, 들뜬|익싸이티드|가운데 [싸이]에 힘을 줍니다.|I'm so excited!|정말 신나요!
scared|무서워하는|스케어드|한 박자로 빠르게 읽습니다.|Don't be scared.|무서워하지 마세요.
bored|지루해하는|보어드|or에서 혀를 말아 줍니다.|I'm bored at home.|집에 있으니 지루해요.
worried|걱정하는|워리드|or를 ‘어’로 읽습니다.|She is worried about you.|그녀는 당신을 걱정해요.
proud|자랑스러운|프라우드|ou를 [아우]로 읽습니다.|I'm proud of you.|당신이 자랑스러워요.`),
    pattern("Are you okay?", "괜찮아요?", "걱정하며 묻고 도와주겠다고 말합니다.",
      `Are you okay?: 넘어지거나 힘들어 보이는 사람에게 가장 먼저 하는 말입니다. 모르는 사람에게도 씁니다.
Do you need …?: ‘~이 필요해요?’입니다. 도움(help), 물(water), 약(medicine)을 넣으면 됩니다.`,
      "Are you + 상태? / Do you need + 물건?", "상태는 Are you, 필요한 것은 Do you need로 묻습니다.",
      `{Are} you okay?|괜찮아요?|okay는 상태이므로 Are입니다.|!Do: 상태는 are로 묻습니다.; !Is: is는 you와 쓰지 않습니다.
Do you {need} help?|도움이 필요하세요?|need는 ‘필요하다’입니다.|!needs: Do you 뒤에서는 모양을 바꾸지 않습니다.; !are: do와 are를 함께 쓰지 않습니다.
You look {tired}.|피곤해 보여요.|look 뒤에 상태가 오면 ‘~해 보이다’입니다.|!a tired: 상태 앞에는 a를 쓰지 않습니다.; !tire: ‘타이어’ 또는 ‘지치게 하다’라는 다른 말입니다.
{Don't} worry.|걱정하지 마세요.|‘~하지 마세요’는 Don't로 시작합니다.|!No: 동작 말 앞에는 Don't를 씁니다.; !Not: Don't가 필요합니다.
{Can} I help you?|도와드릴까요?|내가 도와도 되는지 묻는 말입니다.|!Am: 뒤에 help라는 동작 말이 있으므로 can입니다.; !Is: is는 I와 쓰지 않습니다.`),
    words("Take care", "몸을 돌보는 말", "건강과 관련된 동작을 익힙니다.",
      `Take care!: ‘몸조심하세요’라는 뜻으로 헤어질 때도 씁니다. 다정한 인사입니다.`,
      `hurt|아프다, 다치게 하다|허트|한 곳이 아프면 hurts입니다.|My hands hurt.|손이 아파요.
brush|솔질하다, 솔|브러시|이를 닦을 때는 wash가 아니라 brush입니다.|I brush my teeth.|저는 이를 닦아요.
walk|걷다|웍|l은 읽지 않습니다. work(일하다)와 구별하세요.|I walk every morning.|저는 매일 아침 걸어요.
drink|마시다, 음료|쥬링크|dr은 ‘쥬’에 가깝게 붙여 읽습니다.|Drink some water.|물을 좀 마시세요.
careful|조심하는|케어풀|a를 [에어]로 읽습니다.|Be careful!|조심하세요!`),
    story("A sick day", "읽기: 아픈 날", "아픈 날의 이야기를 읽습니다.",
      `because 없이도 이해하기: 짧은 문장이 이어질 때는 앞 문장이 이유, 뒤 문장이 결과인 경우가 많습니다. ‘아프다. 그래서 학교에 없다’처럼 이어 보세요.`,
      "I have a … / My … hurts.", "몸, 증상, 하는 일을 나타내는 낱말을 차례로 찾으세요.",
      `I am sick today. I have a cold.
My head hurts and my nose is red.
I am not at school. I am in bed.
My dad has some warm soup for me.
I feel better now. Thank you, Dad!`,
      `I have a cold.|저는 감기에 걸렸어요.|감기는 have a cold라고 합니다.
My nose is red.|코가 빨개요.|색으로 몸의 상태를 말했습니다.
I am in bed.|저는 침대에 누워 있어요.|in bed는 ‘누워 있는’입니다.
I feel better now.|이제 좀 나아졌어요.|better는 ‘더 나은’입니다.`,
      `글쓴이는 지금 어디에 있나요?|침대|학교: I am not at school.이라고 했습니다.; 병원: hospital이라는 말은 나오지 않습니다.|I am in bed.라고 했습니다.
아빠가 준 것은 무엇인가요?|따뜻한 국|차가운 물: water라는 말은 나오지 않습니다.; 약: medicine이라는 말은 나오지 않습니다.|warm soup이라고 했습니다.`),
    talk("You look sad", "듣기: 슬퍼 보여요", "친구를 걱정하는 대화를 듣습니다.",
      `위로는 짧게: Oh no!(저런!), I'm sorry.(안됐네요) 여기서 sorry는 사과가 아니라 안타까운 마음입니다.`,
      "You look … - Yes, … / I'm sorry.", "sorry가 사과인지 위로인지 앞의 말로 판단하세요.",
      `M|You look sad. Are you okay?|슬퍼 보여요. 괜찮아요?
W|No. My cat is sick.|아니요. 제 고양이가 아파요.
M|Oh no. I'm sorry.|저런. 안됐네요.
W|Thank you. I'm very worried.|고마워요. 정말 걱정돼요.`,
      `You look sad.|슬퍼 보여요.|look 뒤에 상태를 바로 말합니다.
My cat is sick.|제 고양이가 아파요.|동물에게도 sick을 씁니다.
I'm very worried.|정말 걱정돼요.|worried는 ‘걱정하는’입니다.
Oh no. I'm sorry.|저런. 안됐네요.|안타까운 마음을 전하는 sorry입니다.`,
      `여자는 왜 슬픈가요?|고양이가 아파서|자기가 아파서: 아픈 것은 고양이입니다.; 배가 고파서: hungry라는 말은 나오지 않습니다.|My cat is sick.이라고 했습니다.
남자의 I'm sorry는 무슨 뜻인가요?|안타깝다는 위로|잘못했다는 사과: 남자는 잘못한 일이 없습니다.; 못 들었다는 말: 못 들었을 때는 끝을 올려 Sorry?라고 합니다.|나쁜 소식을 들었을 때 하는 위로입니다.`,
      `Are you okay?|괜찮아요?|Yes, I'm fine.|Yes, you are.: 상대가 괜찮다는 말이 됩니다.; It's okay red.: 뜻이 이어지지 않는 말입니다.|나에 대해 물었으니 I'm으로 답합니다.`),
    speakUp("How do you feel?", "말하기: 기분과 몸 상태", "몸 상태와 기분을 말합니다.",
      `병원에서 꼭 필요한 한 문장: 아픈 곳을 가리키며 My … hurts.라고만 해도 충분히 통합니다.`,
      "I feel … / My … hurts.", "아픈 곳을 손으로 짚으며 말해 보세요.",
      `I don't feel well.|몸이 좋지 않아요.|well에 힘을 줍니다.
My back hurts a lot.|등이 많이 아파요.|a lot은 ‘많이’입니다.
Are you okay?|괜찮아요?|끝을 올립니다.
I'm so happy today!|오늘 정말 행복해요!|so를 길게 말하면 마음이 더 잘 전해집니다.`,
      `You look tired.|피곤해 보여요.|Yes, I need rest.|Yes, I have a tired.: 상태는 have로 말하지 않습니다.; Thank you, goodbye.: 대화가 갑자기 끊깁니다.|이유나 필요한 것을 말하면 자연스럽습니다.
What's wrong?|무슨 일이에요?|I have a cold.|I'm cold today me.: 순서가 맞지 않는 말입니다.; It's nine o'clock.: 시간을 말하는 대답입니다.|have a cold는 ‘감기에 걸리다’입니다.`,
      `How do you feel today?|오늘의 기분이나 몸 상태를 말하세요.|i feel, i'm, i am, hurts => 상태 말하기|I feel good today. I'm happy.|오늘 기분이 좋아요. 행복해요.|feel과 am을 모두 써서 말했습니다.`),
    write("A note to the teacher", "쓰기: 결석 쪽지", "아파서 못 간다는 짧은 쪽지를 씁니다.",
      `세 부분이면 됩니다: 누구에게, 무슨 일인지, 인사. 짧은 메시지도 이 순서로 쓰면 공손합니다.`,
      "I am sick. / I have a … / My … hurts.", "아픈 곳이 하나이면 hurts인지 확인하세요.",
      `My stomach {hurts}.|배가 아파요.|한 곳이므로 hurts입니다.|!hurt: 하나일 때는 s를 붙입니다.
I {have} a fever.|저는 열이 있어요.|열이나 감기는 have로 말합니다.|!am: ‘나는 열이다’라는 말이 됩니다.
I don't {feel} well.|몸이 좋지 않아요.|don't 뒤에는 원래 모양이 옵니다.|!feels: don't 뒤에서는 s를 붙이지 않습니다.`,
      `저는 오늘 아파요.|I am sick today / Today I am sick|sick은 상태이므로 am을 씁니다.
머리가 아파요.|My head hurts / I have a headache|아픈 곳으로 문장을 시작합니다.`,
      `You are sick. Write a short note to your teacher.|아파서 못 간다고 선생님께 짧은 쪽지를 쓰세요.|8|sick, hurts, fever, cold, cough, don't feel well => 아픈 증상; sorry, thank you, thanks, hello, hi => 인사말|Hello, Ms. Park. I am sick today. My head hurts. I am sorry.|인사, 증상, 미안하다는 말의 순서로 썼습니다.`),
  ]),

  unit("Home and places", "집과 장소", "물건과 사람이 어디에 있는지 묻고 답합니다.", [
    words("Rooms", "집 안의 공간", "집 안의 공간 이름을 익힙니다.",
      `room을 붙이면 방: bed(침대)에 room을 붙이면 bedroom(침실), bath(목욕)에 붙이면 bathroom(욕실, 화장실)입니다.`,
      `room|방|룸|oo를 길게 읽습니다.|My room is small.|제 방은 작아요.
bedroom|침실|베드룸|bed와 room을 합친 말입니다.|The cat is in the bedroom.|고양이는 침실에 있어요.
bathroom|화장실, 욕실|배쓰룸|미국에서는 화장실을 이렇게 부릅니다.|Where is the bathroom?|화장실이 어디예요?
floor|바닥, 층|플로어|방의 바닥도 되고 건물의 층도 됩니다.|My bag is on the floor.|제 가방은 바닥에 있어요.
garden|정원, 뜰|가든|ar에서 입을 크게 벌립니다.|There are trees in the garden.|정원에 나무들이 있어요.`),
    pattern("In, on, under", "안에, 위에, 아래에", "물건의 위치를 말합니다.",
      `위치 말이 물건보다 먼저: 한국어는 ‘탁자 위에’이지만 영어는 on the table, ‘위에 탁자’의 순서입니다. 반대라는 것만 기억하세요.
세 가지 그림: in은 상자 안에 쏙, on은 표면에 딱 붙어서, under는 그 아래에 있는 모습입니다.`,
      "물건 + is + in / on / under + the + 장소", "위치를 나타내는 말을 장소보다 먼저 말하세요.",
      `The book is {on} the desk.|책이 책상 위에 있어요.|책이 책상 표면에 닿아 있으므로 on입니다.|under: under는 ‘아래에’입니다.; !in on: 위치 말은 하나만 씁니다.
The cat is {under} the bed.|고양이가 침대 아래에 있어요.|아래쪽에 있으므로 under입니다.|on: on은 ‘위에’입니다.; !down the: down은 ‘아래쪽으로’라는 방향입니다.
My phone is {in} my bag.|제 전화기는 가방 안에 있어요.|안에 들어 있으므로 in입니다.|on: ‘가방 위에’가 됩니다.; !is: is가 두 번 들어갑니다.
The keys {are} on the table.|열쇠들이 탁자 위에 있어요.|열쇠가 여러 개이므로 are입니다.|!is: 여러 개이므로 are입니다.; !have: 위치를 말할 때는 are를 씁니다.
It is on {the floor}.|그것은 바닥에 있어요.|위치 말, the, 장소의 순서입니다.|!floor the: the가 floor 앞에 옵니다.; !floor: 정해진 장소이므로 the가 필요합니다.`),
    words("Furniture", "가구", "집에 있는 가구를 익힙니다.",
      `소파와 냉장고: sofa는 그대로 통하지만 냉장고는 refrigerator라는 긴 말을 줄여 fridge라고 합니다.`,
      `sofa|소파|쏘우퍼|f에서 윗니를 쓰세요.|The dog is on the sofa.|개가 소파 위에 있어요.
fridge|냉장고|프리지|refrigerator를 줄인 말입니다.|The milk is in the fridge.|우유는 냉장고 안에 있어요.
wall|벽|월|a를 ‘오’에 가깝게 읽습니다.|The clock is on the wall.|시계가 벽에 걸려 있어요.
mirror|거울|미러|r을 두 번 읽지 않습니다.|Look in the mirror.|거울을 보세요.
shelf|선반|쉘프|여러 개는 shelves입니다.|The books are on the shelf.|책들이 선반 위에 있어요.`),
    pattern("Where is it?", "어디에 있어요?", "위치를 묻고 답합니다.",
      `Where + is + 물건: ‘어디’를 앞에 놓고 바로 is를 붙입니다. 줄이면 Where's입니다.
짧은 대답도 좋습니다: On the table.처럼 위치만 말해도 충분합니다.`,
      "Where is + 하나? / Where are + 여럿?", "찾는 것이 하나이면 is, 여럿이면 are입니다.",
      `{Where} is my wallet?|제 지갑이 어디 있어요?|장소를 물으므로 where입니다.|What: what은 ‘무엇’입니다.; !Were: 철자가 비슷하지만 다른 낱말입니다.
Where {are} my glasses?|제 안경이 어디 있어요?|glasses는 여럿으로 보므로 are입니다.|!is: glasses는 are와 씁니다.; !do: 위치를 물을 때는 are를 씁니다.
It is {next to} the lamp.|그것은 전등 옆에 있어요.|next to가 한 덩어리로 ‘옆에’입니다.|!next: to까지 붙여야 ‘~ 옆에’가 됩니다.; !to next: 순서가 바뀌었습니다.
Where {is} the bathroom?|화장실이 어디예요?|하나의 장소이므로 is입니다.|!are: 하나이므로 is입니다.; !have: 위치는 is로 묻습니다.
{They are} on the sofa.|그것들은 소파 위에 있어요.|여러 개를 다시 말할 때는 they are입니다.|!It are: it은 is와 씁니다.; !They is: they는 are와 씁니다.`),
    talk("Where are my glasses?", "듣기: 안경이 어디 있지?", "물건을 찾는 대화를 듣습니다.",
      `찾는 곳이 여러 번 바뀝니다: 처음 말한 곳이 답이 아닐 수 있습니다. 마지막에 찾은 곳을 들으세요.`,
      "Where are my …? - They're on / in / under …", "on, in, under 바로 뒤의 장소를 잡으세요.",
      `M|Where are my glasses?|내 안경이 어디 있지?
W|Are they on the desk?|책상 위에 있어요?
M|No, they aren't.|아니, 없어.
W|Oh! They're on your head!|어! 당신 머리 위에 있네요!`,
      `Where are my glasses?|제 안경이 어디 있어요?|안경은 are와 씁니다.
Are they on the desk?|책상 위에 있어요?|they는 앞에 나온 안경입니다.
They're on your head!|당신 머리 위에 있어요!|on은 ‘~ 위에’입니다.
It's under the chair.|그것은 의자 아래에 있어요.|under는 ‘~ 아래에’입니다.`,
      `안경은 어디에 있었나요?|머리 위|책상 위: No, they aren't.라고 했습니다.; 침대 아래: under the bed라는 말은 나오지 않습니다.|They're on your head!라고 했습니다.
찾는 물건은 무엇인가요?|안경|열쇠: keys라는 말은 나오지 않습니다.; 전화기: phone이라는 말은 나오지 않습니다.|my glasses라고 했습니다.`,
      `Where is the milk?|우유가 어디 있어요?|It's in the fridge.|It's white.: 색을 말하는 대답입니다.; Yes, it is.: where로 물으면 yes로 답하지 않습니다.|위치로 답합니다.`),
    words("Position words", "위치를 나타내는 말", "위치 말을 더 익힙니다.",
      `몸으로 외우기: 물건을 손에 들고 의자 옆, 뒤, 앞에 놓으며 말해 보세요. 움직이며 배운 말은 오래 기억됩니다.`,
      `next to|~ 옆에|넥스투|두 낱말이 한 덩어리입니다.|The bank is next to the hotel.|은행은 호텔 옆에 있어요.
behind|~ 뒤에|비하인드|뒤쪽 [하인]에 힘을 줍니다.|The garden is behind the house.|정원은 집 뒤에 있어요.
in front of|~ 앞에|인프런트어브|세 낱말이 한 덩어리입니다.|I am in front of the store.|저는 가게 앞에 있어요.
near|~ 가까이에|니어|next to보다 조금 떨어져 있어도 됩니다.|I live near the park.|저는 공원 가까이에 살아요.
between|~ 사이에|비트윈|두 가지의 가운데입니다. 뒤에 A and B가 옵니다.|It is between the bank and the store.|그것은 은행과 가게 사이에 있어요.`),
    pattern("I'm at home", "저는 집에 있어요", "사람이 있는 곳을 말합니다.",
      `at은 점, in은 공간: at은 ‘그 지점에’라는 느낌으로 at home, at school, at work에 씁니다. in은 도시, 나라, 방처럼 안으로 들어가는 공간에 씁니다.
통째로 외우는 세 가지: at home, at school, at work에는 the를 쓰지 않습니다.`,
      "at home, at school, at work / in Seoul, in the kitchen", "집, 학교, 직장은 at, 도시와 방은 in입니다.",
      `I am {at} home.|저는 집에 있어요.|home은 at과 짝입니다.|!on: on은 표면 위에 있을 때 씁니다.; !in the: at home이 한 덩어리입니다.
She is at {work}.|그녀는 직장에 있어요.|at work에는 the나 a를 쓰지 않습니다.|!the work: at work가 한 덩어리입니다.; !walk: walk는 ‘걷다’입니다.
We live {in} Korea.|우리는 한국에 살아요.|나라 앞에는 in을 씁니다.|!at: 나라처럼 넓은 곳에는 in을 씁니다.; !on: on은 표면 위에 있을 때 씁니다.
He is {in} the kitchen.|그는 부엌에 있어요.|방 안에 있으므로 in입니다.|!on: 부엌의 표면 위가 아니라 안입니다.; !to: to는 가는 방향을 말합니다.
{Are} you at school?|학교에 있어요?|사람의 위치도 are로 묻습니다.|!Do: 뒤에 동작 말이 없으므로 are입니다.; !Is: is는 you와 쓰지 않습니다.`),
    words("In the city", "도시의 장소", "도시에서 볼 수 있는 장소를 더 익힙니다.",
      `이름표처럼 외우기: 길을 걸으며 보이는 건물을 영어로 불러 보세요. station, library, market이 저절로 나올 것입니다.`,
      `station|역|스테이션|bus station, train station처럼 씁니다.|The station is near here.|역은 이 근처에 있어요.
library|도서관|라이브레리|l과 r이 모두 있어 천천히 연습하세요.|I read at the library.|저는 도서관에서 책을 읽어요.
market|시장|마켓|앞쪽 [마]에 힘을 줍니다.|The market is behind the bank.|시장은 은행 뒤에 있어요.
airport|공항|에어포트|air(공기)와 port(항구)를 합친 말입니다.|We are at the airport.|우리는 공항에 있어요.
street|길, 거리|스트릿|한 박자로 빠르게 읽습니다.|My house is on this street.|제 집은 이 길에 있어요.`),
    words("Come and go", "오고 가는 말", "움직임을 나타내는 말을 익힙니다.",
      `go와 come: 내가 있는 곳에서 멀어지면 go(가다), 말하는 사람 쪽으로 오면 come(오다)입니다.`,
      `go|가다|고우|입술을 오므리며 [고우]로 끝냅니다.|I go to school.|저는 학교에 가요.
come|오다|컴|o를 ‘어’로 읽고 e는 읽지 않습니다.|Come here, please.|이리 오세요.
open|열다, 열린|오우픈|‘여는 동작’과 ‘열려 있는 상태’에 모두 씁니다.|The store is open.|가게가 열려 있어요.
close|닫다|클로우즈|s가 z처럼 울립니다.|Close the window, please.|창문을 닫아 주세요.
put|놓다|풋|u를 짧은 ‘우’로 읽습니다.|Put the bag here.|가방을 여기 놓으세요.`),
    pattern("Go to", "~에 가요", "어디에 가는지 말합니다.",
      `to는 화살표: go to school처럼 to는 ‘~로’ 향하는 방향을 나타냅니다.
home만 예외: ‘집에 가다’는 go home입니다. home 안에 이미 ‘집으로’라는 뜻이 있어 to를 쓰지 않습니다.`,
      "go to + 장소 / go home", "home 앞에서만 to를 빼세요.",
      `I go {to} work.|저는 직장에 가요.|가는 방향이므로 to입니다.|!at: at은 이미 그곳에 있을 때 씁니다.; !in: 가는 방향에는 to를 씁니다.
I want to go {home}.|저는 집에 가고 싶어요.|home 앞에는 to를 쓰지 않습니다.|!to home: home에는 이미 ‘집으로’의 뜻이 있습니다.; !at home: at home은 집에 ‘있다’고 할 때 씁니다.
{Go} to the library.|도서관으로 가세요.|동작 말로 바로 시작하면 지시가 됩니다.|!Goes: 지시할 때는 s를 붙이지 않습니다.; !Going: 지시할 때는 원래 모양을 씁니다.
We go to the {park}.|우리는 공원에 가요.|the 뒤에 장소 이름이 옵니다.|!a park: the와 a를 함께 쓰지 않습니다.; !home: go to the home이라고는 하지 않습니다.
{Where} do you go?|어디에 가요?|장소를 묻는 말은 where입니다.|!Who: who는 ‘누구’입니다.; !Wear: 소리는 같지만 ‘입다’입니다.`),
    story("Where is Coco?", "읽기: 코코는 어디 있을까?", "고양이를 찾는 이야기를 읽습니다.",
      `읽으며 따라가기: 문장마다 찾는 장소가 바뀝니다. 아니라는 말(isn't)이 나오면 그 장소에 줄을 그으세요.`,
      "She isn't … She is …", "isn't와 is를 구별하며 읽으세요.",
      `Where is my cat, Coco?
She isn't on the sofa. She isn't under the bed.
Is she in the kitchen? No.
I look behind the door. No cat!
Oh! Coco is in my bag. She is sleeping!`,
      `She isn't on the sofa.|그녀는 소파 위에 없어요.|isn't는 ‘없다’는 뜻도 됩니다.
Is she in the kitchen?|그녀는 부엌에 있나요?|is를 앞으로 보내 물었습니다.
I look behind the door.|저는 문 뒤를 봐요.|behind는 ‘~ 뒤’입니다.
Coco is in my bag.|코코는 제 가방 안에 있어요.|in은 ‘~ 안에’입니다.`,
      `코코는 어디에 있나요?|가방 안|침대 아래: She isn't under the bed.라고 했습니다.; 문 뒤: No cat!이라고 했습니다.|Coco is in my bag.이라고 했습니다.
코코는 무엇인가요?|고양이|개: dog라는 말은 나오지 않습니다.; 여자아이: she라고 부르지만 my cat이라고 했습니다.|my cat, Coco라고 했습니다.`),
    speakUp("Where is it?", "말하기: 위치 말하기", "물건과 장소의 위치를 말합니다.",
      `가장 급할 때 쓰는 문장: Where is the bathroom? 이 한 문장은 꼭 입에 붙여 두세요.`,
      "Where is …? - It's in / on / under / next to …", "위치 말과 장소를 한 번에 이어 말하세요.",
      `Where is the bathroom, please?|화장실이 어디예요?|please를 붙이면 더 공손합니다.
It's next to the elevator.|엘리베이터 옆에 있어요.|next to를 붙여 [넥스투]라고 합니다.
I live near the station.|저는 역 가까이에 살아요.|near 뒤에 장소를 바로 말합니다.
My phone is on the table.|제 전화기는 탁자 위에 있어요.|on the table을 한 덩어리로 말합니다.`,
      `Where are you?|어디에 있어요?|I'm at the station.|I'm fine, thanks.: How are you?의 대답입니다. 첫 낱말을 확인하세요.; I'm from Korea.: Where are you from?의 대답입니다.|from이 없으므로 지금 있는 곳을 묻습니다.
Is the bank near here?|은행이 이 근처에 있나요?|Yes, it's next to the hotel.|Yes, I'm near.: 은행은 it으로 말합니다.; It's my bank.: 위치를 묻는 말이었습니다.|위치를 덧붙이면 친절한 대답입니다.`,
      `Where is your phone?|전화기가 어디 있는지 말하세요.|it's, it is, my phone => It is 문장; in, on, under, next to, near, behind, at, here => 위치 말|It's on the desk.|책상 위에 있어요.|위치 말, the, 장소의 순서로 말했습니다.`),
    write("In my room", "쓰기: 내 방의 위치", "방 안 물건의 위치를 씁니다.",
      `한 문장에 물건 하나: 물건, is, 위치 말, 장소의 순서로 한 문장씩 쓰세요.`,
      "물건 + is + 위치 말 + the + 장소", "위치 말이 장소보다 앞에 있는지 확인하세요.",
      `The clock is {on} the wall.|시계가 벽에 걸려 있어요.|벽의 표면에 붙어 있으므로 on입니다.|!at: 표면에 붙은 것은 on입니다.
My shoes are {under} the bed.|제 신발은 침대 아래에 있어요.|‘아래에’는 under입니다.|on: on은 ‘위에’입니다.
I am {at} home.|저는 집에 있어요.|home은 at과 짝입니다.|!on: at home이 한 덩어리입니다.`,
      `화장실이 어디예요?|Where is the bathroom? / Where is the restroom? / Where is the toilet?|where 뒤에 is를 씁니다.
제 가방은 의자 위에 있어요.|My bag is on the chair|위치 말 on이 장소보다 먼저입니다.`,
      `Where are the things in your room? Write two or three sentences.|방의 물건이 어디에 있는지 두세 문장으로 쓰세요.|10|in, on, under, next to, near, behind, between => 위치 말; is, are => is나 are|My bed is next to the window. My books are on the desk.|하나는 is, 여럿은 are로 썼습니다.`),
  ]),
];
