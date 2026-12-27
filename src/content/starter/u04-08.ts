import { pattern, speakUp, story, talk, unit, words, write } from "./build";

export const firstWords = [
  unit("Hello!", "첫 인사", "만나고 헤어질 때, 고맙고 미안할 때 쓰는 말을 익힙니다.", [
    words("Hello and goodbye", "만날 때와 헤어질 때", "가장 많이 쓰는 인사말 다섯 개를 익힙니다.",
      `나이와 상관없는 인사: 한국어는 상대에 따라 ‘안녕’과 ‘안녕하세요’를 나누지만, 영어의 hello와 hi는 누구에게나 쓸 수 있습니다.
눈을 보고 웃기: 고개를 숙이지 않아도 됩니다. 눈을 보고 가볍게 웃으며 말하면 충분히 예의 바른 인사입니다.`,
      `hello|안녕하세요|헬로우|누구에게나 쓸 수 있는 기본 인사입니다. 뒤쪽 [로우]에 힘을 줍니다.|Hello, Mina.|안녕하세요, 미나 씨.
hi|안녕|하이|hello보다 짧고 친근합니다. 처음 보는 사람에게 써도 괜찮습니다.|Hi, Tom!|안녕, 톰!
bye|잘 가|바이|헤어질 때 가장 가볍게 쓰는 말입니다.|Bye, Tom!|잘 가, 톰!
goodbye|안녕히 가세요|굿바이|bye보다 조금 더 정중합니다.|Goodbye, Mr. Lee.|안녕히 가세요, 이 선생님.
welcome|환영합니다|웰컴|가게나 집에 온 사람을 맞을 때 씁니다.|Welcome to our home.|저희 집에 오신 것을 환영해요.`),
    words("Morning to night", "아침, 오후, 저녁 인사", "하루의 때에 맞는 인사를 익힙니다.",
      `때에 따라 바뀌는 인사: 점심 전에는 Good morning, 점심 뒤에는 Good afternoon, 해가 진 뒤에는 Good evening이라고 합니다.
Good night은 헤어질 때: 밤에 만났을 때는 Good evening, 자러 가거나 밤에 헤어질 때는 Good night입니다.`,
      `afternoon|오후|애프터눈|after(뒤)와 noon(정오)을 합친 말로, 점심 뒤부터 해 지기 전까지입니다.|Good afternoon, everyone.|여러분, 좋은 오후예요.
evening|저녁|이브닝|해가 진 뒤부터 자기 전까지입니다.|Good evening, sir.|안녕하세요, 선생님. (저녁 인사)
today|오늘|투데이|뒤쪽 [데이]에 힘을 줍니다.|Today is a good day.|오늘은 좋은 날이에요.
tomorrow|내일|투마로우|가운데 [마]에 힘을 줍니다.|See you tomorrow.|내일 봐요.
everyone|모두, 여러분|에브리원|여러 사람에게 한꺼번에 인사할 때 씁니다.|Hi, everyone!|안녕하세요, 여러분!`),
    words("Thank you and sorry", "고마워요와 미안해요", "고마움과 미안함을 전하는 말을 익힙니다.",
      `아끼지 말고 쓰세요: 영어권에서는 문을 잡아 주거나 물건을 건네받는 작은 일에도 thank you라고 말합니다.
sorry와 excuse me: 이미 잘못한 일에는 sorry, 말을 걸거나 지나가려고 할 때는 excuse me입니다.`,
      `thank you|고맙습니다|쌩큐|th에서 혀끝을 이 사이에 살짝 내미세요.|Thank you for your help.|도와주셔서 고맙습니다.
thanks|고마워요|쌩스|thank you보다 가벼운 말입니다. 끝에 s가 붙습니다.|Thanks, Mom!|고마워요, 엄마!
sorry|미안해요|쏘리|미안할 때도, 못 들어서 다시 말해 달라고 할 때도 씁니다.|I'm sorry.|미안해요.
excuse me|실례합니다|익스큐즈미|말을 걸거나 길을 비켜 달라고 할 때 씁니다.|Excuse me, is this your bag?|실례지만, 이거 당신 가방인가요?
please|부탁할 때 붙이는 말|플리즈|문장 끝에 붙이기만 해도 말이 공손해집니다.|Water, please.|물 부탁합니다.`),
    pattern("How are you?", "잘 지내요?", "안부를 묻고 짧게 대답합니다.",
      `정말 묻는 말이 아닐 때가 많습니다: How are you?는 ‘안녕하세요’에 가까운 인사입니다. 길게 설명하지 말고 I'm good, thanks.처럼 짧게 답하세요.
되묻기: 대답한 뒤에 And you?라고 되물으면 자연스럽습니다.`,
      "How are you? - I'm good. And you?", "질문은 are, 내 대답은 am입니다. 묻고 답하는 짝으로 외우세요.",
      `How {are} you?|어떻게 지내세요?|you와 짝이 되는 말은 are입니다.|!is: is는 he나 she와 함께 씁니다.; !am: am은 I와만 함께 씁니다.
I {am} good.|저는 잘 지내요.|I와 짝이 되는 말은 am입니다.|!are: are는 you와 함께 씁니다.; !is: is는 he, she, it과 함께 씁니다.
I'm fine, thank {you}.|저는 괜찮아요, 고맙습니다.|thank you는 ‘당신에게 고맙다’는 뜻이므로 you가 필요합니다.|!I: I는 ‘나는’이라서 thank 뒤에 올 수 없습니다.; me: ‘나에게 고맙다’가 되어 뜻이 이상해집니다.
{And} you?|당신은요?|and는 ‘그리고’입니다. ‘그리고 당신은요?’ 하고 되묻는 말입니다.|!Are: Are you?는 앞에 나온 말을 확인할 때만 씁니다.; !Am: am은 you와 함께 쓸 수 없습니다.
I'm {not} bad.|나쁘지 않아요.|not은 ‘아니다’입니다. bad(나쁜) 앞에 두면 ‘나쁘지 않은’이 됩니다.|!no: no는 ‘아니요’라는 대답이고, 문장 가운데서는 not을 씁니다.; so: so bad는 ‘아주 나쁜’이라는 반대 뜻입니다.`),
    talk("Two friends meet", "듣기: 두 친구가 만나요", "아주 짧은 인사 대화를 듣고 이해합니다.",
      `전부 들으려고 하지 마세요: 처음에는 아는 낱말 하나만 잡아도 성공입니다. 누가 누구에게 인사하는지만 생각하며 들으세요.`,
      "Hi, 이름. How are you?", "대화를 한 번은 그냥 듣고, 두 번째에 질문의 답을 찾으세요.",
      `M|Hi, Mina!|안녕, 미나!
W|Hi, Tom. How are you?|안녕, 톰. 잘 지내?
M|I'm good, thanks. And you?|잘 지내, 고마워. 너는?
W|I'm very good.|나는 아주 좋아.`,
      `Hi, Tom.|안녕, 톰.|이름을 함께 부르면 더 친근한 인사가 됩니다.
I'm good, thanks.|잘 지내요, 고마워요.|안부를 물어 줘서 고맙다는 뜻으로 thanks를 붙입니다.
I'm very good.|저는 아주 좋아요.|very는 ‘아주’입니다. good 앞에 놓습니다.
How are you today?|오늘 기분이 어때요?|끝에 today를 붙이면 ‘오늘’의 안부를 묻는 말이 됩니다.`,
      `여자의 이름은 무엇인가요?|미나|톰: 톰은 남자의 이름입니다. 여자가 Hi, Tom.이라고 불렀습니다.; 앤: 대화에 나오지 않은 이름입니다.|남자가 Hi, Mina!라고 불렀습니다.
여자는 기분이 어떤가요?|아주 좋다|슬프다: 슬프다는 sad입니다. 여자는 very good이라고 했습니다.; 피곤하다: 피곤하다는 말은 나오지 않았습니다.|very good은 ‘아주 좋은’입니다.`,
      `How are you?|잘 지내요?|I'm good, thanks.|Goodbye.: 헤어질 때 하는 말입니다.; I'm sorry.: 미안하다는 뜻이라 안부의 대답이 아닙니다.|안부를 물으면 I'm good.이라고 답합니다.`),
    words("Polite answers", "네, 아니요, 괜찮아요", "간단하게 대답하는 말을 익힙니다.",
      `Yes와 No만으로는 조금 딱딱합니다: 무엇을 권할 때는 Yes, please. / No, thank you.처럼 한마디를 붙이면 부드러워집니다.`,
      `no|아니요|노우|‘노’로 끝내지 말고 입술을 오므려 [노우]라고 하세요.|No, thank you.|아니요, 괜찮아요.
okay|좋아요, 알겠어요|오우케이|부탁이나 제안을 받아들일 때 씁니다. OK라고도 씁니다.|Okay, see you.|알겠어요, 또 봐요.
sure|그럼요|슈어|부탁을 기꺼이 들어줄 때 하는 말입니다.|Sure, come in.|그럼요, 들어오세요.
right|맞는, 오른쪽|라잇|혀끝을 대지 않는 r로 시작합니다.|You are right.|당신 말이 맞아요.
maybe|아마도|메이비|확실하지 않을 때 문장 앞에 놓습니다.|Maybe tomorrow.|아마 내일요.`),
    pattern("Nice to meet you", "만나서 반가워요", "처음 만난 사람과 인사를 나눕니다.",
      `통째로 외우세요: Nice to meet you는 ‘당신을 만나서 좋다’입니다. 낱말 하나하나보다 한 덩어리로 기억하는 것이 좋습니다.
too는 ‘저도’: 상대가 먼저 말하면 끝에 too를 붙여 Nice to meet you, too.라고 답합니다.`,
      "Nice to meet you. - Nice to meet you, too.", "처음 만날 때는 meet, 다시 만날 때는 see입니다.",
      `Nice to {meet} you.|만나서 반가워요.|meet은 처음 만나는 것을 말합니다.|!meat: 소리는 같지만 meat은 ‘고기’입니다.; eat: ‘당신을 먹어서 좋다’가 됩니다. eat은 ‘먹다’입니다.
Nice to meet you, {too}.|저도 만나서 반가워요.|too는 문장 끝에서 ‘또한, ~도’라는 뜻입니다.|!to: 소리는 같지만 to는 뒤에 다른 말이 이어질 때 씁니다.; !two: 소리는 같지만 two는 숫자 2입니다.
{My} name is Jun.|제 이름은 준이에요.|my는 ‘나의’입니다. name 앞에 놓습니다.|!I: I는 ‘나는’이라서 name 앞에 올 수 없습니다.; !Me: me는 ‘나를, 나에게’라서 name 앞에 올 수 없습니다.
What is {your} name?|이름이 뭐예요?|your는 ‘당신의’입니다.|!you: you는 ‘당신은, 당신을’이고 ‘당신의’는 your입니다.; my: my는 ‘나의’라서 내 이름을 묻는 말이 됩니다.
{Nice} to see you again.|다시 만나서 반가워요.|이미 아는 사람에게는 meet 대신 see를 씁니다. again은 ‘다시’입니다.|!Night: night는 ‘밤’입니다. 모양이 비슷하니 조심하세요.; Sad: ‘만나서 슬프다’는 뜻이 됩니다.`),
    words("People you meet", "사람을 부르는 말", "사람을 가리키는 기본 낱말을 익힙니다.",
      `호칭이 간단합니다: 영어에서는 나이가 많은 친구도 이름으로 부릅니다. ‘언니, 형, 선배’ 같은 호칭이 따로 없습니다.
Mr.와 Ms.: 예의를 갖출 때는 성 앞에 남자는 Mr., 여자는 Ms.를 붙입니다. Mr. Kim, Ms. Park처럼 씁니다.`,
      `name|이름|네임|끝의 e는 읽지 않습니다.|My name is Sora.|제 이름은 소라예요.
friend|친구|프렌드|i는 읽지 않습니다. fr에서 윗니를 쓰세요.|He is my friend.|그는 제 친구예요.
teacher|선생님|티쳐|직업 이름입니다. 부를 때는 teacher 대신 이름을 부릅니다.|She is a teacher.|그녀는 선생님이에요.
boy|남자아이|보이|어린 남자에게 씁니다. 어른은 man입니다.|The boy is six.|그 남자아이는 여섯 살이에요.
girl|여자아이|걸|r과 l이 이어집니다. 혀를 당겼다가 윗니 뒤에 대세요.|The girl is my friend.|그 여자아이는 제 친구예요.`),
    story("A name tag", "읽기: 이름표", "이름표와 짧은 인사를 읽습니다.",
      `스스로 읽는 첫 글: 모르는 낱말이 있어도 멈추지 말고 끝까지 읽어 보세요. 대문자로 시작하는 낱말은 대부분 이름입니다.
마침표마다 쉬기: 점(.)이 나오면 문장이 끝난 것입니다. 한 문장씩 뜻을 생각하세요.`,
      "My name is + 이름.", "질문을 먼저 읽고, 글에서 그 낱말이 있는 줄을 찾으세요.",
      `Hello! My name is Anna.
I am a teacher.
Nice to meet you, everyone.
Have a nice day!`,
      `My name is Anna.|제 이름은 애나예요.|이름을 말하는 가장 쉬운 문장입니다.
I am a teacher.|저는 선생님이에요.|I am 뒤에 직업을 말합니다.
Nice to meet you, everyone.|여러분, 만나서 반가워요.|여러 사람에게 한꺼번에 인사합니다.
Have a nice day!|좋은 하루 보내세요!|헤어질 때 자주 하는 말입니다.`,
      `이 사람의 이름은 무엇인가요?|Anna|Hello: 인사말입니다. 이름은 My name is 뒤에 나옵니다.; Nice: ‘좋은’이라는 뜻의 낱말입니다.|My name is Anna.라고 했습니다.
이 사람은 무슨 일을 하나요?|선생님|의사: 의사는 doctor입니다. 글에는 teacher라고 나옵니다.; 학생: 학생은 student입니다. 글에 나오지 않습니다.|I am a teacher.라고 했습니다.`),
    pattern("See you!", "또 봐요!", "언제 다시 볼지 말하며 헤어집니다.",
      `See you + 때: See you 뒤에 때를 나타내는 말만 바꾸면 여러 가지 작별 인사가 됩니다. later는 ‘나중에’, soon은 ‘곧’입니다.`,
      "See you + 때 (tomorrow, later, soon)", "See you 다음에 바로 때를 붙이세요. 사이에 다른 말은 필요 없습니다.",
      `{See} you tomorrow.|내일 봐요.|see는 ‘보다’입니다. ‘당신을 보겠다’는 뜻의 작별 인사입니다.|!Sea: 소리는 같지만 sea는 ‘바다’입니다.; !Say: say는 ‘말하다’입니다.
See you {later}.|나중에 봐요.|later는 ‘나중에’입니다.|!late: late는 ‘늦은’입니다. 끝에 r이 있어야 ‘나중에’가 됩니다.; !letter: letter는 ‘편지’입니다.
See {you} soon.|곧 봐요.|soon은 ‘곧’입니다. 만날 사람은 you입니다.|!your: your는 ‘당신의’입니다. 뒤에 물건이나 사람이 와야 합니다.; !I: I는 ‘나는’이라서 see 뒤에 올 수 없습니다.
{Good} night, Dad.|안녕히 주무세요, 아빠.|자러 갈 때는 Good night입니다.|!God: 글자 o가 하나 빠지면 전혀 다른 낱말이 됩니다.; !Food: food는 ‘음식’입니다.
Have a {good} day.|좋은 하루 보내세요.|have a good day를 통째로 기억하세요.|!goodbye: goodbye는 혼자 쓰는 인사말입니다.; bad: ‘나쁜 하루’가 되어 버립니다.`),
    talk("At the door", "듣기: 문 앞에서", "처음 만난 이웃과 인사하는 대화를 듣습니다.",
      `새 이웃과의 첫 대화: 인사, 이름, 반갑다는 말의 순서로 이어집니다. 어디서나 이 순서는 거의 같습니다.`,
      "Hello. - My name is … - Nice to meet you.", "이름은 My name is 바로 뒤에서 들립니다.",
      `W|Hello. My name is Ms. Park.|안녕하세요. 제 이름은 박이에요.
M|Hi, Ms. Park. My name is Ben.|안녕하세요, 박 선생님. 제 이름은 벤이에요.
W|Nice to meet you, Ben.|만나서 반가워요, 벤.
M|Nice to meet you, too. Good night!|저도 반가워요. 안녕히 주무세요!`,
      `My name is Ben.|제 이름은 벤이에요.|이름을 알려 주는 문장입니다.
Nice to meet you, too.|저도 만나서 반가워요.|too가 ‘저도’라는 뜻을 더합니다.
Good night!|안녕히 주무세요!|밤에 헤어질 때 하는 인사입니다.
See you later.|나중에 봐요.|가볍게 헤어질 때 씁니다.`,
      `남자의 이름은 무엇인가요?|벤|박: 박은 여자의 성입니다.; 톰: 이 대화에는 나오지 않는 이름입니다.|My name is Ben.이라고 했습니다.
지금은 하루 중 언제일까요?|밤|아침: 아침이라면 Good morning이라고 합니다.; 점심: 낮이라면 Good afternoon이라고 합니다.|Good night은 밤에 헤어질 때만 하는 인사입니다.`,
      `Nice to meet you.|만나서 반가워요.|Nice to meet you, too.|Yes, please.: 무엇을 권할 때 받아들이는 말입니다.; Good night.: 헤어질 때 하는 말입니다.|too를 붙여 같은 말로 답합니다.`),
    speakUp("Say hello", "말하기: 인사해 보세요", "소리 내어 인사하고 이름을 말합니다.",
      `작은 소리라도 직접 말하세요: 눈으로만 읽으면 입이 굳어 있습니다. 혼자 있는 곳에서 열 번만 말해 보면 실제로 만났을 때 저절로 나옵니다.
마이크가 없어도 괜찮습니다: 소리 내어 말한 뒤 글자로 입력하거나 건너뛸 수 있습니다.`,
      "Hello. My name is + 이름. Nice to meet you.", "세 문장을 한 묶음으로 외워 두면 언제든 쓸 수 있습니다.",
      `Hello, nice to meet you.|안녕하세요, 만나서 반가워요.|첫 만남에서 가장 많이 쓰는 두 마디입니다.
I'm good, and you?|저는 잘 지내요, 당신은요?|대답하고 바로 되묻습니다.
Thank you very much.|정말 고맙습니다.|very much를 붙이면 고마움이 더 커집니다.
See you again soon.|곧 다시 봐요.|again은 ‘다시’, soon은 ‘곧’입니다.`,
      `Thank you for your help.|도와주셔서 고맙습니다.|You're welcome.|Nice to meet you.: 처음 만났을 때 하는 말입니다.; I'm sorry.: 고맙다는 말에 미안하다고 답하면 어색합니다.|고맙다는 말에는 You're welcome(천만에요)이라고 답합니다.
What is your name?|이름이 뭐예요?|My name is Yuna.|I'm good, thanks.: 안부를 물었을 때의 대답입니다.; See you tomorrow.: 헤어질 때 하는 말입니다.|이름을 물었으니 My name is로 답합니다.`,
      `Hello! What is your name?|내 이름을 영어로 말하세요.|my name, i'm, i am => 이름 말하기|Hello. My name is Minji.|안녕하세요. 제 이름은 민지예요.|My name is 뒤에 이름을 붙이면 됩니다.`),
    write("Write a greeting", "쓰기: 인사 카드", "짧은 인사말을 직접 씁니다.",
      `문장의 첫 글자는 대문자: Hello처럼 첫 글자를 크게 쓰고, 끝에는 마침표(.), 물음표(?), 느낌표(!) 가운데 하나를 찍습니다.
이름도 대문자로: Minji, Tom처럼 사람 이름은 문장 가운데서도 첫 글자를 크게 씁니다.`,
      "첫 글자는 대문자, 끝에는 마침표", "쓰고 나서 첫 글자와 끝의 점을 꼭 확인하세요.",
      `My {name} is Yuna.|제 이름은 유나예요.|name은 ‘이름’입니다.|!friend: 뜻은 통하지만 이름을 알려 주는 말은 name입니다.
{Nice} to meet you.|만나서 반가워요.|nice로 시작하는 통문장입니다.|!Night: night는 ‘밤’입니다.
Thank {you}.|고맙습니다.|thank 뒤에 고마운 상대인 you가 옵니다.|!your: your는 ‘당신의’라서 여기 올 수 없습니다.`,
      `잘 지내요?|How are you? / How are you doing?|How are you?를 통째로 쓰면 됩니다.
내일 봐요.|See you tomorrow|See you 뒤에 때를 씁니다.`,
      `Write a short greeting to a new friend. Say your name.|새 친구에게 짧은 인사를 쓰세요. 이름을 꼭 넣으세요.|6|hello, hi => 인사말; my name, i am, i'm => 이름|Hello! My name is Jisu. Nice to meet you.|인사, 이름, 반갑다는 말의 세 문장이면 훌륭한 첫 글입니다.`),
  ]),

  unit("I am", "나를 소개해요", "I am과 you are로 이름, 직업, 나라, 기분을 말합니다.", [
    pattern("I am, you are", "나는 ~이에요", "I am과 you are의 짝을 익힙니다.",
      `한국어에 없는 다리: 한국어는 ‘나는 학생’만 말해도 통하지만 영어는 ‘나’와 ‘학생’ 사이에 다리가 필요합니다. 그 다리가 am, are, is입니다. 뜻은 ‘~이다’입니다.
짝은 정해져 있습니다: I에는 am, you에는 are입니다. 한국어의 ‘은/는’은 따로 옮기지 않습니다.
줄여서 말하기: I am은 I'm, you are는 you're로 줄여 말합니다. 뜻은 똑같습니다.`,
      "I am = I'm, You are = You're", "I를 쓰면 손이 자동으로 am을 쓰도록 짝으로 외우세요.",
      `I {am} Mina.|저는 미나예요.|I의 짝은 am입니다.|!is: is는 he, she, it의 짝입니다.; !are: are는 you의 짝입니다.
You {are} my friend.|당신은 제 친구예요.|you의 짝은 are입니다.|!am: am은 I와만 씁니다.; !is: is는 he, she, it의 짝입니다.
{I} am a student.|저는 학생이에요.|am 앞에는 I만 올 수 있습니다.|!You: You에는 are를 씁니다.; !My: my는 ‘나의’라서 뒤에 다른 낱말이 필요합니다.
{You} are very kind.|당신은 정말 친절해요.|are가 있으니 you입니다. kind는 ‘친절한’입니다.|!I: I에는 am을 씁니다.; !Your: your는 ‘당신의’입니다.
I {am} from Korea.|저는 한국에서 왔어요.|I am from + 나라로 출신을 말합니다.|!are: I와 are는 함께 쓰지 않습니다.; !be: be는 am의 원래 모양이라 이대로는 쓰지 않습니다.`),
    words("Jobs", "직업", "직업 이름 다섯 개를 익힙니다.",
      `직업 앞에는 a: 영어로 직업을 말할 때는 앞에 a를 붙여 I am a nurse.라고 합니다. ‘하나의, 한 명의’라는 뜻이지만 한국어로는 옮기지 않습니다.`,
      `nurse|간호사|너스|ur에서 혀를 뒤로 당깁니다.|My mom is a nurse.|제 엄마는 간호사예요.
cook|요리사, 요리하다|쿡|cooker가 아닙니다. cooker는 요리 기구입니다.|He is a good cook.|그는 요리를 잘해요.
driver|운전사|드라이버|drive(운전하다)에 r을 붙여 ‘운전하는 사람’이 됩니다.|I am a bus driver.|저는 버스 기사예요.
singer|가수|씽어|sing(노래하다)에 er을 붙인 말입니다. ‘씽거’가 아닙니다.|She is a famous singer.|그녀는 유명한 가수예요.
farmer|농부|파머|ar에서 입을 크게 벌립니다.|My dad is a farmer.|제 아빠는 농부예요.`),
    words("Countries", "나라", "나라 이름과 출신을 말합니다.",
      `나라 이름은 항상 대문자로 시작합니다: Korea, Japan처럼 문장 어디에 있어도 첫 글자를 크게 씁니다.
from은 ‘~에서 온’: I am from Korea.는 ‘저는 한국에서 왔어요, 한국 사람이에요’라는 뜻입니다.`,
      `Korea|한국|커리어|한국어 발음과 달리 가운데 [리]에 힘을 줍니다.|I am from Korea.|저는 한국에서 왔어요.
Japan|일본|저팬|뒤쪽 [팬]에 힘을 줍니다.|She is from Japan.|그녀는 일본에서 왔어요.
China|중국|차이나|앞쪽 [차이]에 힘을 줍니다.|He is from China.|그는 중국에서 왔어요.
America|미국|어메리카|가운데 [메]에 힘을 줍니다. the US라고도 합니다.|Tom is from America.|톰은 미국에서 왔어요.
country|나라|컨트리|ou를 ‘어’로 읽습니다.|Korea is my country.|한국은 우리나라예요.`),
    talk("Where are you from?", "듣기: 어디에서 왔어요?", "출신을 묻고 답하는 대화를 듣습니다.",
      `Where는 ‘어디’: Where are you from?은 ‘당신은 어디에서 왔나요?’입니다. 첫 낱말 where를 들으면 장소로 답할 준비를 하세요.`,
      "Where are you from? - I'm from + 나라.", "from 바로 뒤에 나오는 낱말이 나라 이름입니다.",
      `M|Hi! Where are you from?|안녕하세요! 어디에서 왔어요?
W|I'm from Korea. And you?|저는 한국에서 왔어요. 당신은요?
M|I'm from China. I'm a student.|저는 중국에서 왔어요. 저는 학생이에요.
W|Me too!|저도요!`,
      `Where are you from?|어디에서 왔어요?|where는 ‘어디’, from은 ‘~에서’입니다.
I'm from China.|저는 중국에서 왔어요.|from 뒤에 나라 이름을 말합니다.
I'm a student.|저는 학생이에요.|I'm은 I am을 줄인 말입니다.
Me too!|저도요!|상대의 말이 나에게도 맞을 때 짧게 쓰는 말입니다.`,
      `남자는 어느 나라 사람인가요?|중국|한국: 한국에서 온 사람은 여자입니다.; 일본: 일본은 Japan이며 대화에 나오지 않습니다.|I'm from China.라고 했습니다.
여자에 대해 알 수 있는 것은?|학생이다|선생님이다: 선생님은 teacher입니다. 대화에 나오지 않습니다.; 중국 사람이다: 여자는 Korea에서 왔다고 했습니다.|남자가 I'm a student.라고 하자 여자가 Me too!라고 했습니다.`,
      `Where are you from?|어디에서 왔어요?|I'm from Korea.|I'm good, thanks.: 안부에 대한 대답입니다.; I'm a nurse.: 직업에 대한 대답입니다.|where로 물었으니 장소로 답합니다.`),
    words("How I feel", "기분", "기분을 나타내는 말을 익힙니다.",
      `기분도 am으로: I am happy.처럼 기분을 나타내는 말도 am 뒤에 놓습니다. 직업과 달리 앞에 a를 붙이지 않습니다.`,
      `happy|행복한, 기쁜|해피|a에서 입을 크게 벌립니다.|I am happy today.|저는 오늘 행복해요.
tired|피곤한|타이어드|자동차 ‘타이어’에 d를 붙인 것처럼 말하세요.|I am very tired.|저는 아주 피곤해요.
angry|화난|앵그리|처음 a에서 입을 크게 벌립니다.|Are you angry?|화났어요?
busy|바쁜|비지|u를 ‘이’로 읽는 특별한 낱말입니다.|I am busy today.|저는 오늘 바빠요.
fine|괜찮은|파인|f에서 윗니를 아랫입술에 대세요.|It's fine.|괜찮아요.`),
    pattern("I am not", "나는 ~이 아니에요", "not으로 아니라고 말합니다.",
      `not은 am 바로 뒤: ‘~이 아니다’는 am 뒤에 not만 넣으면 됩니다. I am not tired. 순서가 바뀌지 않습니다.
You are not은 줄여서: you're not 또는 you aren't라고 합니다. I am not은 I'm not으로만 줄입니다.`,
      "I am not + 상태·직업", "not은 항상 am, are의 바로 뒤에 놓으세요.",
      `I am {not} tired.|저는 피곤하지 않아요.|not은 am 뒤에 옵니다.|!no: no는 ‘아니요’라는 대답입니다. 문장 안에서는 not을 씁니다.; !don't: don't는 eat, go 같은 동작 말과 함께 씁니다.
I {am not} a singer.|저는 가수가 아니에요.|am 다음에 not의 순서입니다.|!not am: 순서가 바뀌었습니다. am이 먼저입니다.; !no am: no와 am은 이렇게 함께 쓰지 않습니다.
You {are not} late.|당신은 늦지 않았어요.|you에는 are, 그 뒤에 not입니다.|!am not: am은 I와만 씁니다.; !not are: 순서가 바뀌었습니다. are가 먼저입니다.
{I'm} not angry.|저는 화나지 않았어요.|I'm은 I am을 줄인 말입니다.|!I: 다리가 되는 am이 빠졌습니다.; !My: my는 ‘나의’입니다.
You are not {alone}.|당신은 혼자가 아니에요.|alone은 ‘혼자인’입니다. 상태를 나타내는 말이 바로 옵니다.|!a alone: 상태를 나타내는 말 앞에는 a를 붙이지 않습니다.; !am alone: 다리 역할은 are가 이미 하고 있습니다.`),
    words("Describing people", "사람의 특징", "사람을 설명하는 말을 익힙니다.",
      `you are 뒤에 칭찬: You are kind.처럼 말하면 훌륭한 칭찬이 됩니다. 앞에 very나 so를 넣으면 ‘아주, 정말’이 됩니다.`,
      `kind|친절한|카인드|i를 [아이]로 읽습니다.|You are so kind.|당신은 정말 친절해요.
tall|키가 큰|톨|a를 ‘오’에 가깝게 읽습니다. 사람의 키에는 big이 아니라 tall을 씁니다.|My sister is tall.|제 여동생은 키가 커요.
smart|똑똑한|스마트|스마트폰의 그 smart입니다. ‘똑똑한 전화기’라는 뜻이지요.|You are smart.|당신은 똑똑해요.
young|젊은, 어린|영|ou를 ‘어’로 읽습니다.|He is very young.|그는 아주 어려요.
old|나이 든, 오래된|오울드|사람의 나이와 물건이 오래된 것에 모두 씁니다.|I am not old.|저는 늙지 않았어요.`),
    pattern("Are you a student?", "학생이에요?", "Are you로 묻고 짧게 답합니다.",
      `자리를 바꾸면 질문: You are a student.에서 You와 are의 자리를 바꾸면 Are you a student?가 됩니다. 한국어처럼 끝을 바꾸는 것이 아니라 앞을 바꿉니다.
짧은 대답: Yes, I am. 또는 No, I'm not.이라고 합니다. Yes, I'm.으로 줄이지 않습니다.`,
      "Are you …? - Yes, I am. / No, I'm not.", "질문은 are로 시작하고, 대답은 I로 바꿔서 합니다.",
      `{Are} you a student?|당신은 학생인가요?|질문에서는 are가 맨 앞으로 갑니다.|!Is: is는 you와 함께 쓰지 않습니다.; !Am: am은 I와 함께 씁니다.
Yes, I {am}.|네, 그래요.|내 이야기로 답하니 I am입니다.|!are: 질문에 are가 있어도 대답은 I에 맞춥니다.; !is: is는 I와 함께 쓰지 않습니다.
No, I'm {not}.|아니요, 안 그래요.|No로 답할 때는 뒤에도 not이 있어야 합니다.|!no: 문장 안에서는 not을 씁니다.; !yes: No와 yes를 함께 쓰면 뜻이 엇갈립니다.
Are {you} busy?|바쁘세요?|상대에게 묻는 말이니 you입니다.|!I: I에는 am을 씁니다.; !your: your는 ‘당신의’입니다.
{Are you} from Japan?|당신은 일본에서 왔나요?|Are you의 순서로 시작하면 질문입니다.|!You: 다리가 되는 are가 빠졌습니다.; !Am you: am은 I와만 씁니다.`),
    words("Around me", "내 주변", "생활에서 자주 나오는 장소와 사람을 익힙니다.",
      `소개할 때 쓰는 낱말: 어디에서 무엇을 하는지 말할 때 꼭 필요한 낱말들입니다.`,
      `school|학교|스쿨|ch를 ㅋ으로 읽습니다.|I am at school.|저는 학교에 있어요.
work|일, 일하다|워크|or이지만 ‘어’에 가깝게 읽습니다.|I am at work.|저는 직장에 있어요.
office|사무실|오피스|f에서 윗니를 쓰세요.|This is my office.|이곳은 제 사무실이에요.
city|도시|씨티|c가 ‘ㅅ’ 소리를 냅니다.|Seoul is a big city.|서울은 큰 도시예요.
people|사람들|피플|앞의 o는 읽지 않습니다. 한 사람은 person입니다.|The people are kind.|그 사람들은 친절해요.`),
    story("About me", "읽기: 나를 소개합니다", "자기소개 글을 읽고 내용을 이해합니다.",
      `한 줄에 한 가지: 이름, 나라, 직업, 성격이 한 문장씩 나옵니다. 이 글의 낱말만 바꾸면 내 소개가 됩니다.`,
      "I am + 이름·직업·상태", "I am 뒤에 나오는 낱말에 밑줄을 긋는다고 생각하고 읽으세요.",
      `Hi! I am Leo.
I am from America.
I am a cook. I am not a singer!
I am tall and kind.
Are you a student?`,
      `I am from America.|저는 미국에서 왔어요.|from 뒤에 나라가 나옵니다.
I am a cook.|저는 요리사예요.|직업 앞에 a를 붙였습니다.
I am tall and kind.|저는 키가 크고 친절해요.|and로 두 가지를 이어 말합니다.
Are you a student?|당신은 학생인가요?|are가 앞에 나와 질문이 되었습니다.`,
      `레오의 직업은 무엇인가요?|요리사|가수: I am not a singer!에서 가수가 아니라고 했습니다.; 학생: 마지막 줄은 읽는 사람에게 묻는 말입니다.|I am a cook.이라고 했습니다.
레오에 대해 맞는 것은?|키가 크다|한국 사람이다: 레오는 America에서 왔습니다.; 화가 났다: angry라는 말은 나오지 않습니다.|I am tall and kind.라고 했습니다.`),
    talk("Are you Ms. Kim?", "듣기: 김 선생님이세요?", "사람을 확인하는 대화를 듣습니다.",
      `아니라고 할 때: No, I'm not. 뒤에 I'm …을 붙여 자기가 누구인지 말해 주면 친절한 대답이 됩니다.`,
      "Are you …? - No, I'm not. I'm …", "No를 들었으면 바로 다음 문장에 진짜 답이 나옵니다.",
      `M|Excuse me. Are you Ms. Kim?|실례합니다. 김 선생님이세요?
W|No, I'm not. I'm Ms. Lee.|아니요. 저는 이 선생님이에요.
M|Oh, I'm sorry. Are you a teacher?|아, 죄송합니다. 선생님이세요?
W|Yes, I am.|네, 맞아요.`,
      `Excuse me.|실례합니다.|모르는 사람에게 말을 걸 때 씁니다.
No, I'm not.|아니요, 안 그래요.|Are you로 물었을 때 아니라는 대답입니다.
Are you a teacher?|선생님이세요?|are와 you의 자리가 바뀌어 질문이 됩니다.
Yes, I am.|네, 그래요.|Yes 뒤에서는 I'm으로 줄이지 않습니다.`,
      `여자는 누구인가요?|이 선생님|김 선생님: Are you Ms. Kim?에 No라고 답했습니다.; 박 선생님: 대화에 나오지 않는 이름입니다.|I'm Ms. Lee.라고 했습니다.
여자의 직업은 무엇인가요?|선생님|간호사: 간호사는 nurse입니다.; 운전사: 운전사는 driver입니다.|Are you a teacher?에 Yes, I am.이라고 답했습니다.`,
      `Are you a nurse?|간호사세요?|Yes, I am.|Yes, you are.: 상대가 간호사라는 뜻이 됩니다. 내 이야기는 I am입니다.; I'm from Korea.: 나라를 물었을 때의 대답입니다.|나에 대해 물었으니 I로 답합니다.`),
    speakUp("Introduce yourself", "말하기: 자기소개", "이름, 나라, 직업을 이어서 말합니다.",
      `세 문장이면 충분합니다: 이름, 나라, 하는 일. 이 세 가지만 말할 수 있으면 어디서든 자기소개를 할 수 있습니다.`,
      "I'm + 이름. I'm from + 나라. I'm a + 직업.", "문장마다 한 번 쉬면서 천천히 말하세요. 빠를 필요가 없습니다.",
      `I'm from Korea.|저는 한국에서 왔어요.|from 뒤의 Korea에 힘을 줍니다.
I'm a student.|저는 학생이에요.|student 앞의 a는 아주 약하게 말합니다.
I'm happy today.|저는 오늘 행복해요.|기분을 나타내는 말 앞에는 a가 없습니다.
Are you busy today?|오늘 바쁘세요?|질문이므로 끝을 살짝 올립니다.`,
      `Are you from China?|중국에서 왔어요?|No, I'm from Korea.|Yes, I'm a cook.: 나라를 물었는데 직업을 말했습니다.; Thank you.: 질문에 대한 대답이 아닙니다.|아니라고 말한 뒤 진짜 나라를 알려 줍니다.
Are you tired?|피곤해요?|No, I'm fine.|No, I'm a nurse.: 기분을 물었는데 직업을 말했습니다.; I'm from Japan.: 기분을 물었는데 나라를 말했습니다.|fine은 ‘괜찮은’입니다.`,
      `Who are you? Tell me about you.|이름과 나라를 말하세요.|i'm, i am, my name => 이름; from => 나라|I'm Mina. I'm from Korea.|저는 미나예요. 한국에서 왔어요.|I'm을 두 번 써서 이름과 나라를 차례로 말했습니다.
Are you a student?|직업이나 하는 일을 말하세요.|i am, i'm => I am으로 답하기|No, I'm not. I'm a nurse.|아니요. 저는 간호사예요.|아니면 No, I'm not. 하고 진짜 하는 일을 말합니다.`),
    write("My introduction", "쓰기: 나의 소개", "세 문장으로 자기소개를 씁니다.",
      `I는 언제나 대문자: ‘나’를 뜻하는 I는 문장 가운데에 있어도 크게 씁니다.
a를 잊지 마세요: 직업에는 a가 필요하고, 나라와 기분에는 필요 없습니다.`,
      "I am a + 직업 / I am from + 나라 / I am + 기분", "직업 앞에 a가 있는지 마지막에 한 번 더 확인하세요.",
      `I am {a} student.|저는 학생이에요.|직업이나 신분 앞에는 a를 씁니다.|!an: an은 apple처럼 모음 소리로 시작하는 말 앞에 씁니다.
I am {from} Korea.|저는 한국에서 왔어요.|from은 ‘~에서 온’입니다.|in: in Korea는 ‘한국에 있다’는 뜻입니다.
I am {not} busy.|저는 바쁘지 않아요.|am 뒤에 not을 씁니다.|!no: 문장 안에서는 not을 씁니다.`,
      `당신은 친절해요.|You are kind / You are nice|you의 짝은 are입니다.
저는 피곤해요.|I am tired|기분 앞에는 a를 쓰지 않습니다.`,
      `Write three sentences about you: name, country, job or feeling.|이름, 나라, 직업(또는 기분)을 세 문장으로 쓰세요.|8|i am, i'm, my name => I am 문장; from => 나라|I am Minho. I am from Korea. I am a student.|I am을 세 번 써도 괜찮습니다. 틀리지 않고 전하는 것이 먼저입니다.`),
  ]),

  unit("Numbers", "숫자", "0부터 100까지 세고 나이와 전화번호를 말합니다.", [
    words("One, two, four", "숫자 1, 2, 4", "아직 배우지 않은 작은 숫자들을 익힙니다.",
      `이미 알고 있는 숫자: 3 three, 5 five, 6 six, 10 ten은 앞에서 배웠습니다. 이제 빠진 숫자를 채웁니다.
한 가지 숫자만: 한국어는 ‘하나, 둘’과 ‘일, 이’ 두 벌이 있지만 영어는 한 벌뿐입니다. 나이, 전화번호, 개수에 모두 같은 숫자를 씁니다.`,
      `one|하나, 1|원|w로 시작하는 소리입니다. 철자와 많이 다릅니다.|I have one bag.|저는 가방이 하나 있어요.
two|둘, 2|투|w는 읽지 않습니다. to, too와 소리가 같습니다.|I have two sisters.|저는 여자 형제가 두 명 있어요.
four|넷, 4|포|f에서 윗니를 쓰고 끝에서 혀를 맙니다.|It is four o'clock.|네 시예요.
seven|일곱, 7|쎄븐|v에서 윗니를 아랫입술에 대세요.|I get up at seven.|저는 일곱 시에 일어나요.
eight|여덟, 8|에잇|gh는 읽지 않습니다.|The boy is eight.|그 남자아이는 여덟 살이에요.`),
    words("Nine to twelve", "9부터 12까지", "9, 11, 12와 숫자와 관련된 말을 익힙니다.",
      `11과 12는 특별합니다: eleven과 twelve는 규칙이 없는 이름이니 따로 외워야 합니다. 시계에 나오는 숫자라 금방 익숙해집니다.`,
      `nine|아홉, 9|나인|끝의 e는 읽지 않습니다.|I sleep at nine.|저는 아홉 시에 자요.
eleven|열하나, 11|일레븐|가운데 [레]에 힘을 줍니다.|My brother is eleven.|제 남동생은 열한 살이에요.
twelve|열둘, 12|트웰브|끝의 ve에서 윗니를 아랫입술에 대세요.|Lunch is at twelve.|점심은 열두 시예요.
number|숫자, 번호|넘버|한국어 ‘넘버’와 거의 같습니다.|What is your phone number?|전화번호가 뭐예요?
count|세다|카운트|ou를 [아우]로 읽습니다.|Count to ten.|열까지 세어 보세요.`),
    pattern("How old are you?", "몇 살이에요?", "나이를 묻고 답합니다.",
      `나이도 am으로: ‘저는 스무 살이에요’는 I am twenty.입니다. ‘살’에 해당하는 말(years old)은 붙여도 되고 빼도 됩니다.
묻기 전에 생각하세요: 영어권에서는 어른에게 나이를 묻는 것이 실례가 될 수 있습니다. 아이에게는 편하게 물어도 됩니다.`,
      "How old are you? - I am + 숫자 (years old).", "나이는 have가 아니라 am으로 말합니다.",
      `How {old} are you?|몇 살이에요?|old는 ‘나이 든’입니다. How old는 ‘얼마나 나이 든’, 곧 ‘몇 살’입니다.|!age: How age라고는 하지 않습니다. How old가 짝입니다.; tall: How tall은 ‘키가 얼마나 큰’입니다.
I {am} ten.|저는 열 살이에요.|나이를 말할 때도 am을 씁니다.|!have: 나이를 ‘가지고 있다’고 하지 않습니다.; !is: I의 짝은 am입니다.
I am ten years {old}.|저는 열 살이에요.|years old가 한 덩어리로 ‘살’입니다.|!age: years age라고 하지 않습니다.; young: 나이를 말할 때는 어려도 old를 씁니다.
{Are} you seven?|일곱 살이에요?|you에 대한 질문이니 are로 시작합니다.|!Do: 나이는 are로 묻습니다.; !Is: is는 you와 쓰지 않습니다.
I am not {five}.|저는 다섯 살이 아니에요.|not 뒤에 숫자를 바로 말합니다.|!a five: 숫자 나이 앞에는 a를 붙이지 않습니다.; !fifth: fifth는 ‘다섯 번째’입니다.`),
    words("Teens", "십 대 숫자", "13부터 19까지의 규칙을 배웁니다.",
      `teen이 붙으면 십몇: 13부터 19까지는 끝에 teen이 붙습니다. four에 teen을 붙이면 fourteen(14)입니다. 열세 살부터 열아홉 살까지를 teenager라고 하는 것도 여기서 왔습니다.
힘은 뒤쪽에: thirTEEN처럼 teen을 길고 세게 말하세요. 그래야 30과 구별됩니다.`,
      `thirteen|열셋, 13|썰틴|three가 thir로 바뀝니다. th에서 혀끝을 내미세요.|I am thirteen.|저는 열세 살이에요.
fourteen|열넷, 14|포틴|four에 teen을 그대로 붙입니다.|The girl is fourteen.|그 여자아이는 열네 살이에요.
fifteen|열다섯, 15|피프틴|five가 fif로 바뀝니다.|I have fifteen books.|저는 책이 열다섯 권 있어요.
sixteen|열여섯, 16|씩스틴|six에 teen을 붙입니다.|My sister is sixteen.|제 언니는 열여섯 살이에요.
nineteen|열아홉, 19|나인틴|nine에 teen을 붙입니다.|Tom is nineteen.|톰은 열아홉 살이에요.`),
    words("Tens", "십 단위 숫자", "20, 30, 40, 50, 100을 익힙니다.",
      `ty가 붙으면 몇십: 20부터 90까지는 끝에 ty가 붙습니다. 여기서는 앞쪽에 힘을 줍니다. THIRty는 30, thirTEEN은 13입니다.
이어 붙이기: 21은 twenty-one, 35는 thirty-five입니다. 한국어의 ‘이십일’처럼 차례로 말하면 됩니다.`,
      `twenty|스물, 20|트웬티|미국에서는 [트웨니]처럼 들리기도 합니다.|I am twenty years old.|저는 스무 살이에요.
thirty|서른, 30|썰티|앞쪽에 힘을 줍니다. 뒤에 힘을 주면 13처럼 들립니다.|It is ten thirty.|열 시 삼십 분이에요.
forty|마흔, 40|포티|four와 달리 u가 없습니다. 철자를 조심하세요.|My mom is forty.|제 엄마는 마흔 살이에요.
fifty|쉰, 50|피프티|fifteen(15)과 힘 주는 자리가 다릅니다.|The bag is fifty dollars.|그 가방은 50달러예요.
hundred|백, 100|헌드레드|100은 one hundred 또는 a hundred라고 합니다.|I have one hundred books.|저는 책이 백 권 있어요.`),
    talk("A phone number", "듣기: 전화번호", "전화번호를 듣고 적을 수 있습니다.",
      `한 자리씩 읽습니다: 전화번호는 숫자를 하나씩 말합니다. 0은 zero라고도 하고 알파벳 O처럼 [오우]라고도 합니다.`,
      "What's your phone number? - It's + 숫자", "숫자가 나오면 손가락이나 종이에 바로 적으며 들으세요.",
      `W|What's your phone number?|전화번호가 뭐예요?
M|It's five, five, two, nine.|5529예요.
W|Five, five, two, five?|5525요?
M|No. Five, five, two, nine.|아니요. 5529요.
W|Okay. Thank you.|알겠어요. 고마워요.`,
      `What's your phone number?|전화번호가 뭐예요?|What's는 What is를 줄인 말입니다.
It's five, five, two, nine.|5529예요.|숫자를 하나씩 끊어서 말합니다.
Okay, thank you.|알겠어요, 고마워요.|확인했다는 뜻으로 okay라고 합니다.
One more time, please.|한 번만 더요.|못 들었을 때 다시 말해 달라고 하는 표현입니다.`,
      `맞는 번호는 무엇인가요?|5529|5525: 여자가 잘못 들은 번호입니다. 남자가 No라고 했습니다.; 5259: 숫자의 순서가 다릅니다.|남자가 two, nine이라고 두 번 말했습니다.
여자가 물어본 것은 무엇인가요?|전화번호|나이: 나이는 How old are you?라고 묻습니다.; 이름: 이름은 What's your name?이라고 묻습니다.|phone number가 전화번호입니다.`,
      `What's your phone number?|전화번호가 뭐예요?|It's five, six, one, two.|I'm five.: 다섯 살이라는 뜻입니다.; I'm fine.: five와 비슷하게 들리지만 ‘괜찮다’는 뜻입니다.|번호는 It's 뒤에 숫자를 하나씩 말합니다.`),
    pattern("I have two cats", "~이 있어요", "I have와 숫자로 가진 것을 말합니다.",
      `have는 ‘가지고 있다’: 한국어로는 ‘고양이가 있어요’라고 하지만 영어로는 ‘나는 고양이를 가지고 있다’고 말합니다.
둘 이상이면 s: one cat, two cats처럼 두 개부터는 물건 이름 끝에 s를 붙입니다. 한국어의 ‘들’과 달리 꼭 붙여야 합니다.`,
      "I have + 숫자 + 물건(s)", "숫자가 2 이상이면 손가락으로 끝의 s를 확인하세요.",
      `I {have} one brother.|저는 형제가 한 명 있어요.|have는 ‘가지고 있다’입니다. 가족에게도 씁니다.|!am: ‘나는 형제 한 명이다’가 되어 버립니다.; !has: has는 he나 she와 함께 씁니다.
I have two {cats}.|저는 고양이가 두 마리 있어요.|two가 있으니 cats입니다.|!cat: 둘 이상일 때는 끝에 s가 필요합니다.; !a cat: a는 ‘하나의’라서 two와 함께 쓸 수 없습니다.
I have {one} phone.|저는 전화기가 한 대 있어요.|phone에 s가 없으니 하나입니다.|!two: two 뒤에는 phones라고 써야 합니다.; !ten: ten 뒤에는 phones라고 써야 합니다.
I have three {books}.|저는 책이 세 권 있어요.|three가 있으니 books입니다. ‘권’은 따로 말하지 않습니다.|!book: 셋이니 끝에 s가 필요합니다.; !a book: a와 three는 함께 쓰지 않습니다.
You {have} ten minutes.|10분 남았어요.|you 뒤에도 have를 그대로 씁니다. minute은 ‘분’입니다.|!has: has는 he나 she와 함께 씁니다.; !are: ‘당신은 10분이다’라는 이상한 말이 됩니다.`),
    words("Counting words", "세는 것과 관련된 말", "수와 양을 말할 때 쓰는 낱말을 익힙니다.",
      `물건이 많을 때: 정확한 숫자를 몰라도 many(많은)라고 하면 됩니다. many 뒤에도 s가 붙습니다.`,
      `many|많은|매니|셀 수 있는 것에 씁니다. 뒤의 낱말에 s를 붙이세요.|I have many friends.|저는 친구가 많아요.
half|절반|해프|l은 읽지 않습니다.|I want half, please.|절반만 주세요.
first|첫 번째|퍼스트|순서를 말할 때 씁니다. 1st라고도 씁니다.|This is my first lesson.|이것은 제 첫 수업이에요.
last|마지막|래스트|a에서 입을 크게 벌립니다.|This is the last bus.|이것이 마지막 버스예요.
again|다시|어겐|못 들었을 때 Again, please.라고 하면 됩니다.|Say it again, please.|다시 말해 주세요.`),
    pattern("How many?", "몇 개예요?", "개수를 묻고 답합니다.",
      `How many + 물건들: 개수를 물을 때는 How many 뒤에 s가 붙은 낱말을 씁니다. 답은 숫자 하나면 충분합니다.`,
      "How many + 물건s + do you have?", "How many 뒤의 낱말에는 언제나 s가 붙습니다.",
      `How {many} books do you have?|책이 몇 권 있어요?|셀 수 있는 것의 개수는 how many로 묻습니다.|!old: How old는 나이를 묻는 말입니다.; !are: How are는 안부를 묻는 말입니다.
How many {cats} do you have?|고양이가 몇 마리 있어요?|How many 뒤에는 s가 붙은 낱말이 옵니다.|!cat: 몇 마리인지 묻는 말이니 cats입니다.; !a cat: a는 ‘하나의’라서 many와 어울리지 않습니다.
I have {three}.|세 개 있어요.|무엇인지 서로 알면 숫자만 말해도 됩니다.|!third: third는 ‘세 번째’입니다.; !a three: 숫자 앞에는 a를 붙이지 않습니다.
How many people {are} in your family?|가족이 몇 명이에요?|people은 여러 사람이므로 are와 씁니다.|!is: 여러 사람이니 is가 아니라 are입니다.; !am: am은 I와만 씁니다.
How many {do} you want?|몇 개 원하세요?|want(원하다)로 물을 때는 do가 필요합니다.|!are: are는 want와 함께 쓰지 않습니다.; !is: is는 want와 함께 쓰지 않습니다.`),
    story("My numbers", "읽기: 나의 숫자들", "숫자가 들어 있는 소개 글을 읽습니다.",
      `숫자는 단서입니다: 글을 읽을 때 숫자가 나오면 ‘무엇의 숫자인지’를 바로 옆 낱말에서 확인하세요.`,
      "숫자 + 물건(s)", "숫자 바로 뒤에 오는 낱말까지 함께 읽으세요.",
      `My name is Yuri. I am fourteen.
I have two brothers and one sister.
I have three cats and many books!
My phone number is 555-0120.`,
      `I am fourteen.|저는 열네 살이에요.|나이는 am 뒤에 숫자를 말합니다.
I have two brothers.|저는 남자 형제가 두 명 있어요.|둘이므로 brothers입니다.
I have three cats.|저는 고양이가 세 마리 있어요.|셋이므로 cats입니다.
I have many books.|저는 책이 많아요.|many 뒤에도 s가 붙습니다.`,
      `유리는 몇 살인가요?|열네 살|마흔 살: 마흔은 forty입니다. 글에는 fourteen이라고 나옵니다.; 네 살: 넷은 four입니다. 끝에 teen이 붙어 있습니다.|fourteen은 14입니다.
유리에게 셋 있는 것은 무엇인가요?|고양이|남자 형제: 남자 형제는 two, 둘입니다.; 여자 형제: 여자 형제는 one, 하나입니다.|three cats라고 했습니다.`),
    talk("At the birthday party", "듣기: 생일 파티", "나이를 묻는 대화를 듣습니다.",
      `teen과 ty: 13과 30, 15와 50은 원어민도 다시 묻곤 합니다. 뒤가 길면 teen, 짧으면 ty입니다.`,
      "How old are you? - I'm + 숫자.", "숫자의 끝소리가 길게 ‘틴’인지 짧게 ‘티’인지 들으세요.",
      `W|Happy birthday, Jay! How old are you?|생일 축하해, 제이! 몇 살이니?
M|I'm thirteen.|저는 열세 살이에요.
W|Thirty?|서른 살?
M|No! Thirteen!|아니요! 열세 살이요!`,
      `Happy birthday!|생일 축하해요!|happy는 ‘행복한’, birthday는 ‘생일’입니다.
How old are you?|몇 살이에요?|나이를 묻는 통문장입니다.
I'm thirteen.|저는 열세 살이에요.|뒤쪽 teen을 길고 세게 말합니다.
He is thirty.|그는 서른 살이에요.|앞쪽에 힘을 주고 ty는 짧게 말합니다.`,
      `제이는 몇 살인가요?|열세 살|서른 살: 여자가 잘못 들은 나이입니다. 제이가 No라고 했습니다.; 세 살: 셋은 three입니다.|I'm thirteen.이라고 두 번 말했습니다.
오늘은 무슨 날인가요?|제이의 생일|제이의 첫 수업 날: 수업 이야기는 나오지 않습니다.; 여자의 생일: 축하를 받은 사람은 제이입니다.|Happy birthday, Jay!라고 했습니다.`,
      `How old are you?|몇 살이에요?|I'm twenty.|I'm tired.: 비슷하게 시작하지만 ‘피곤하다’는 뜻입니다.; I have twenty.: 나이는 have로 말하지 않습니다.|나이는 I'm 뒤에 숫자를 말합니다.`),
    speakUp("Say your numbers", "말하기: 숫자로 말하기", "나이, 전화번호, 가진 것을 숫자로 말합니다.",
      `천천히 하나씩: 숫자는 빨리 말하면 상대도 놓칩니다. 특히 전화번호는 서너 자리마다 쉬어 주세요.`,
      "I'm + 숫자. / I have + 숫자 + 물건s.", "숫자를 말할 때 손가락으로 함께 세면 뜻과 소리가 이어집니다.",
      `I have two sisters.|저는 여자 형제가 두 명 있어요.|끝의 s까지 분명히 말하세요.
It's ten thirty.|열 시 삼십 분이에요.|시간은 숫자 두 개를 이어 말합니다.
How many do you have?|몇 개 있어요?|many에 힘을 줍니다.
Say it again, please.|다시 말해 주세요.|숫자를 못 들었을 때 꼭 필요한 말입니다.`,
      `How many brothers do you have?|남자 형제가 몇 명 있어요?|I have one brother.|I'm one.: 한 살이라는 뜻이 됩니다.; It's one o'clock.: 시간을 말하는 대답입니다.|How many는 개수를 묻는 말이니 have와 숫자로 답합니다.`,
      `How old are you?|내 나이를 영어로 말하세요.|i'm, i am => I am으로 답하기|I'm twenty years old.|저는 스무 살이에요.|years old를 붙이면 더 분명합니다. 21은 twenty-one입니다.
How many books do you have?|책이 몇 권 있는지 말하세요.|have => I have로 답하기|I have ten books.|저는 책이 열 권 있어요.|숫자가 정확하지 않으면 many를 써도 됩니다.`),
    write("Numbers in words", "쓰기: 숫자를 글자로", "숫자를 영어 낱말로 씁니다.",
      `철자가 까다로운 숫자: four(4)에는 u가 있고 forty(40)에는 없습니다. eight의 gh는 읽지 않지만 써야 합니다.
언제 글자로 쓸까요: 보통 1부터 10까지는 글자로, 그보다 큰 수는 숫자로 씁니다.`,
      "I have + 숫자 + 물건s", "two 이상이면 물건 이름 끝에 s를 썼는지 확인하세요.",
      `I have {two} cats.|저는 고양이가 두 마리 있어요.|cats에 s가 있으니 둘입니다.|!too: 소리는 같지만 ‘또한’이라는 뜻입니다.; !to: 소리는 같지만 숫자가 아닙니다.
I am {eight} years old.|저는 여덟 살이에요.|ei-gh-t로 나누어 외우세요.|!ate: 소리는 같지만 ‘먹었다’라는 뜻입니다.
How {many} pens do you have?|펜이 몇 자루 있어요?|개수를 물을 때는 how many입니다.|!old: 나이를 물을 때 쓰는 말입니다.`,
      `저는 열 살이에요.|I am ten / I am ten years old|나이는 am으로 말합니다.
저는 책이 세 권 있어요.|I have three books|‘권’은 따로 쓰지 않고 books에 s를 붙입니다.`,
      `Write about you with numbers: your age and things you have.|나이와 가진 물건의 수를 두 문장으로 쓰세요.|7|i am, i'm => 나이; have => 가진 것|I am twenty years old. I have two bags.|am으로 나이를, have로 가진 것을 말했습니다.`),
  ]),

  unit("My family", "가족", "가족을 소개하며 he, she, my, his, her를 익힙니다.", [
    words("Family", "가족 이름", "가족을 부르는 말을 익힙니다.",
      `형, 오빠, 남동생이 모두 brother: 영어는 나이로 형제를 나누지 않습니다. 꼭 구별하고 싶으면 big brother(형, 오빠), little brother(남동생)라고 합니다.
mom과 mother: mom과 dad는 부르는 말, mother와 father는 조금 더 정중한 말입니다.`,
      `family|가족|패밀리|a에서 입을 크게 벌립니다.|I love my family.|저는 제 가족을 사랑해요.
mother|어머니|머더|th에서 혀끝을 내밀고 목을 울립니다.|My mother is kind.|제 어머니는 친절해요.
father|아버지|파더|처음 f는 윗니로, 가운데 th는 혀끝으로 냅니다.|My father is a doctor.|제 아버지는 의사예요.
brother|형, 오빠, 남동생|브러더|나이와 상관없이 남자 형제를 말합니다.|He is my brother.|그는 제 남동생이에요.
baby|아기|베이비|남자아기와 여자아기에게 모두 씁니다.|The baby is so small.|아기가 정말 작아요.`),
    pattern("He is, she is", "그는, 그녀는", "he와 she의 짝 is를 익힙니다.",
      `세 번째 짝: I am, you are에 이어 he is, she is입니다. 나와 너가 아닌 다른 사람 한 명에게는 is를 씁니다.
남자는 he, 여자는 she: 한국어는 ‘그 사람’으로 통하지만 영어는 남녀를 꼭 구별합니다. 한국 사람이 말할 때 가장 자주 틀리는 부분입니다.`,
      "He is = He's, She is = She's", "말하기 전에 남자인지 여자인지 먼저 떠올리세요.",
      `He {is} my brother.|그는 제 형이에요.|he의 짝은 is입니다.|!am: am은 I의 짝입니다.; !are: are는 you의 짝입니다.
{She} is my mother.|그녀는 제 어머니예요.|어머니는 여자이므로 she입니다.|He: he는 남자에게 씁니다.; !I: I에는 am을 씁니다.
{He} is my father.|그는 제 아버지예요.|아버지는 남자이므로 he입니다.|She: she는 여자에게 씁니다.; !You: You에는 are를 씁니다.
She {is not} a student.|그녀는 학생이 아니에요.|is 뒤에 not을 놓습니다. isn't로 줄여도 됩니다.|!not is: 순서가 바뀌었습니다. is가 먼저입니다.; !are not: she의 짝은 is입니다.
{Is he} a doctor?|그는 의사인가요?|he와 is의 자리를 바꾸면 질문이 됩니다.|!Are he: he의 짝은 is입니다.; !Do he: 직업을 물을 때는 is로 시작합니다.`),
    words("More family", "더 많은 가족", "조부모와 다른 가족을 부르는 말을 익힙니다.",
      `grand가 붙으면 한 세대 위: mother에 grand를 붙이면 grandmother(할머니)입니다. 외할머니와 친할머니를 구별하지 않습니다.
부르는 말: 집에서는 grandma, grandpa라고 짧게 부릅니다.`,
      `grandmother|할머니|그랜마더|d는 거의 들리지 않습니다.|My grandmother is seventy.|제 할머니는 일흔 살이에요.
grandfather|할아버지|그랜파더|짧게 grandpa라고 부릅니다.|My grandfather is tall.|제 할아버지는 키가 커요.
son|아들|썬|해(sun)와 소리가 같습니다.|This is my son.|이 아이는 제 아들이에요.
daughter|딸|도터|gh는 읽지 않습니다.|She has a daughter.|그녀는 딸이 한 명 있어요.
parents|부모님|페어런츠|어머니와 아버지 두 사람이라 끝에 s가 있습니다.|My parents are at home.|제 부모님은 집에 계세요.`),
    pattern("My, your, his, her", "나의, 당신의, 그의, 그녀의", "누구의 것인지 말합니다.",
      `‘의’가 들어 있는 낱말: my에는 이미 ‘의’가 들어 있습니다. 한국어의 ‘내, 네, 그 사람의’에 해당합니다.
his와 her: 남자의 것은 his, 여자의 것은 her입니다. 물건이 아니라 주인이 남자인지 여자인지를 봅니다.`,
      "I - my, you - your, he - his, she - her", "물건 앞에 ‘누구의’가 필요하면 my, your, his, her 가운데 하나를 고르세요.",
      `This is {my} family.|이쪽은 제 가족이에요.|‘나의’는 my입니다.|!I: I는 ‘나는’입니다.; !me: me는 ‘나를’입니다.
{His} name is Jun.|그의 이름은 준이에요.|남자의 이름이므로 his입니다.|!He: he는 ‘그는’입니다. ‘그의’는 his입니다.; Her: her는 ‘그녀의’입니다. 준은 여기서 남자입니다.
{Her} name is Sora.|그녀의 이름은 소라예요.|여자의 이름이므로 her입니다.|!She: she는 ‘그녀는’입니다. ‘그녀의’는 her입니다.; His: his는 ‘그의’입니다.
Is this {your} brother?|이 사람은 당신의 남동생인가요?|‘당신의’는 your입니다.|!you: you는 ‘당신은’입니다.; !you are: ‘당신은 ~이다’라는 말이라 여기 들어갈 수 없습니다.
{Her} mother is a nurse.|그녀의 어머니는 간호사예요.|주인이 여자이므로 her입니다.|His: ‘그의 어머니’가 됩니다. 주인을 확인하세요.; !Hers: hers는 뒤에 낱말 없이 ‘그녀의 것’으로 씁니다.`),
    talk("A family photo", "듣기: 가족사진", "사진을 보며 가족을 소개하는 대화를 듣습니다.",
      `Who는 ‘누구’: Who is this?는 ‘이 사람은 누구예요?’입니다. 대답에는 가족을 부르는 말이 나옵니다.`,
      "Who is this? - He's / She's my + 가족.", "He인지 She인지 들으면 남자인지 여자인지 먼저 알 수 있습니다.",
      `M|Who is this?|이 사람은 누구예요?
W|She's my sister. Her name is Jia.|제 언니예요. 이름은 지아예요.
M|And who is he?|그럼 그는 누구예요?
W|He's my father. He's a cook.|제 아버지예요. 요리사세요.`,
      `Who is this?|이 사람은 누구예요?|who는 ‘누구’입니다.
She's my sister.|그녀는 제 언니예요.|She's는 She is를 줄인 말입니다.
Her name is Jia.|그녀의 이름은 지아예요.|여자의 이름이므로 her입니다.
He's my father.|그는 제 아버지예요.|He's는 He is를 줄인 말입니다.`,
      `지아는 누구인가요?|여자의 언니나 여동생|여자의 어머니: 어머니라면 mother라고 했을 것입니다.; 남자의 친구: 친구(friend)라는 말은 나오지 않았습니다.|She's my sister. Her name is Jia.라고 했습니다.
아버지의 직업은 무엇인가요?|요리사|의사: 의사는 doctor입니다.; 농부: 농부는 farmer입니다.|He's a cook.이라고 했습니다.`,
      `Who is she?|그녀는 누구예요?|She's my mother.|She's fine.: 안부를 물었을 때의 대답입니다.; He's my father.: 여자에 대해 물었는데 남자로 답했습니다.|who로 물었으니 어떤 관계인지 답합니다.`),
    words("People words", "사람을 가리키는 말", "가족과 가까운 사람을 말하는 낱말을 익힙니다.",
      `결혼한 사이: 남편은 husband, 아내는 wife입니다. 여러 아이를 말할 때는 child가 children으로 모양이 바뀝니다.`,
      `husband|남편|허즈번드|s가 z처럼 울립니다.|My husband is busy.|제 남편은 바빠요.
wife|아내|와이프|끝의 f에서 윗니를 아랫입술에 대세요.|His wife is a singer.|그의 아내는 가수예요.
children|아이들|칠드런|한 명은 child[차일드]입니다. s를 붙이지 않는 특별한 낱말입니다.|I have two children.|저는 아이가 둘 있어요.
woman|여자|우먼|여러 명은 women[위민]입니다.|That woman is my teacher.|저 여자분은 제 선생님이에요.
who|누구|후|w를 읽지 않고 h로 시작합니다.|Who is that man?|저 남자는 누구예요?`),
    pattern("He has, she has", "그는 ~이 있어요", "다른 사람이 가진 것을 말합니다.",
      `have가 has로: 나와 너는 have, he와 she는 has입니다. 뜻은 똑같이 ‘가지고 있다’입니다.
생김새도 has로: She has long hair.는 ‘그녀는 머리가 길어요’입니다. 직역하면 ‘긴 머리를 가지고 있다’입니다.`,
      "I / You have - He / She has", "he나 she가 보이면 have를 has로 바꾸세요.",
      `She {has} a son.|그녀는 아들이 한 명 있어요.|she 뒤에는 has입니다.|!have: have는 I나 you와 씁니다.; !is: ‘그녀는 아들이다’라는 말이 됩니다.
He {has} two sisters.|그는 여자 형제가 두 명 있어요.|he 뒤에는 has입니다.|!have: he 뒤에서는 has로 바뀝니다.; !are: he와 are는 짝이 아닙니다.
I {have} a big family.|저는 가족이 많아요.|I 뒤에는 have입니다.|!has: has는 he나 she와 씁니다.; !am: ‘나는 큰 가족이다’라는 말이 됩니다.
My mother {has} a car.|제 어머니는 차가 있어요.|my mother는 she로 바꿀 수 있으니 has입니다.|!have: 한 사람이므로 has입니다.; !is: ‘어머니는 차다’라는 말이 됩니다.
She has long {hair}.|그녀는 머리가 길어요.|머리카락 전체는 셀 수 없어서 s나 a를 붙이지 않습니다.|!hairs: 머리카락 전체를 말할 때는 s를 붙이지 않습니다.; !a hair: 머리카락 한 가닥이라는 뜻이 됩니다.`),
    words("Loving words", "마음을 나타내는 말", "가족에 대한 마음을 표현하는 낱말을 익힙니다.",
      `love는 물건에도: 영어의 love는 사람뿐 아니라 음식, 노래에도 씁니다. I love pizza!는 ‘피자를 정말 좋아해요’입니다.`,
      `love|사랑하다, 아주 좋아하다|러브|v에서 윗니를 아랫입술에 대세요.|I love my mom.|저는 엄마를 사랑해요.
miss|그리워하다, 놓치다|미스|‘보고 싶다’도 되고 버스를 ‘놓치다’도 됩니다.|I miss my family.|가족이 보고 싶어요.
live|살다|리브|짧은 i로 읽습니다.|I live in Seoul.|저는 서울에 살아요.
together|함께|투게더|가운데 [게]에 힘을 줍니다.|We live together.|우리는 함께 살아요.
house|집 (건물)|하우스|ou를 [아우]로 읽습니다.|Our house is small.|우리 집은 작아요.`),
    story("My family photo", "읽기: 우리 가족", "가족을 소개하는 글을 읽습니다.",
      `he와 she가 누구인지 따라가기: 앞에서 말한 사람을 다시 부를 때 he, she를 씁니다. My father가 나온 뒤의 He는 아버지입니다.`,
      "사람 → He is / She is …", "He, She가 나올 때마다 앞 문장에서 누구인지 찾으세요.",
      `This is my family.
My father is a driver. He is very kind.
My mother is a teacher. She has long hair.
I have a brother. His name is Min.
We live in Busan. I love my family!`,
      `This is my family.|이쪽은 제 가족이에요.|사람을 소개할 때도 this를 씁니다.
He is very kind.|그는 아주 친절해요.|여기서 he는 앞에 나온 아버지입니다.
She has long hair.|그녀는 머리가 길어요.|여기서 she는 어머니입니다.
We live in Busan.|우리는 부산에 살아요.|we는 ‘우리는’입니다.`,
      `아버지의 직업은 무엇인가요?|운전사|선생님: 선생님은 어머니입니다.; 요리사: cook이라는 말은 나오지 않습니다.|My father is a driver.라고 했습니다.
Min은 누구인가요?|글쓴이의 남자 형제|글쓴이의 아버지: 아버지의 이름은 나오지 않습니다.; 글쓴이의 친구: friend라는 말은 나오지 않습니다.|I have a brother. His name is Min.이라고 했습니다.
이 가족은 어디에 사나요?|부산|서울: 글에는 Busan이라고 나옵니다.; 미국: 글에 나오지 않는 나라입니다.|We live in Busan.이라고 했습니다.`),
    pattern("We are, they are", "우리는, 그들은", "여러 사람을 말할 때의 짝을 익힙니다.",
      `여럿이면 are: we(우리는)와 they(그들은)는 모두 are와 짝입니다. 이제 am, are, is의 짝을 모두 배웠습니다.
정리하면: I am / he, she, it is / 나머지는 모두 are입니다.`,
      "I am · he, she, it is · you, we, they are", "한 사람이면 is, 여러 사람이면 are라고 기억하세요.",
      `We {are} a family.|우리는 가족이에요.|we는 여러 사람이므로 are입니다.|!is: is는 한 사람에게 씁니다.; !am: am은 I와만 씁니다.
{They} are my parents.|그분들은 제 부모님이에요.|나와 너를 뺀 여러 사람은 they입니다.|!He: he는 한 사람이고 is와 씁니다.; !She: she는 한 사람이고 is와 씁니다.
{We} are happy.|우리는 행복해요.|나를 포함한 여러 사람은 we입니다.|!I: I에는 am을 씁니다.; !Us: us는 ‘우리를’입니다.
They {are not} at home.|그들은 집에 없어요.|are 뒤에 not을 놓습니다. aren't로 줄입니다.|!is not: 여러 사람이므로 are입니다.; !not are: are가 먼저, not이 뒤입니다.
{Are} they your friends?|그들은 당신의 친구들인가요?|they에 대한 질문이니 are로 시작합니다.|!Is: is는 한 사람에게 씁니다.; !Do: 누구인지 물을 때는 are로 시작합니다.`),
    talk("Is he your brother?", "듣기: 형이에요?", "사람의 관계를 확인하는 대화를 듣습니다.",
      `아니라고 한 뒤가 중요합니다: No가 들리면 진짜 관계가 바로 뒤에 나옵니다. 끝까지 들으세요.`,
      "Is he …? - No, he isn't. He's …", "질문의 he는 대답에서도 he입니다.",
      `W|Is he your brother?|저 사람이 형이에요?
M|No, he isn't. He's my friend.|아니요. 제 친구예요.
W|Who is the girl?|저 여자아이는 누구예요?
M|She's his sister. She's six.|그의 여동생이에요. 여섯 살이에요.`,
      `Is he your brother?|그는 당신의 형인가요?|is가 앞으로 나와 질문이 됩니다.
No, he isn't.|아니요, 안 그래요.|isn't는 is not을 줄인 말입니다.
He's my friend.|그는 제 친구예요.|friend는 ‘친구’입니다.
She's his sister.|그녀는 그의 여동생이에요.|his는 ‘그의’입니다.`,
      `남자아이(he)는 누구인가요?|말하는 남자의 친구|말하는 남자의 형: Is he your brother?에 No라고 답했습니다.; 말하는 남자의 아들: son이라는 말은 나오지 않습니다.|He's my friend.라고 했습니다.
여자아이는 몇 살인가요?|여섯 살|일곱 살: 일곱은 seven입니다.; 열여섯 살: 열여섯은 sixteen입니다. 여기서는 six로 끝났습니다.|She's six.라고 했습니다.`,
      `Is she your mother?|그분이 어머니세요?|No, she isn't.|No, he isn't.: 여자에 대해 물었으므로 she로 답해야 합니다.; Yes, I am.: 나에 대해 물었을 때의 대답입니다.|she로 물었으니 she로 답합니다.`),
    speakUp("Talk about your family", "말하기: 가족 소개", "가족 한 사람을 소개합니다.",
      `한 사람만 골라도 됩니다: 누구인지, 이름, 직업이나 성격. 세 문장이면 훌륭한 소개입니다.`,
      "This is my … His/Her name is … He/She is …", "소개할 사람이 여자면 she와 her, 남자면 he와 his로 통일하세요.",
      `This is my mother.|이분은 제 어머니예요.|사람을 소개하는 첫 문장입니다.
Her name is Yuna.|그녀의 이름은 유나예요.|her의 h는 약하게 말합니다.
He's very tall.|그는 키가 아주 커요.|He's를 짧게 붙여 말합니다.
We are a happy family.|우리는 행복한 가족이에요.|happy에 힘을 줍니다.`,
      `Do you have a sister?|여자 형제가 있어요?|Yes, I have one sister.|Yes, I am a sister.: 내가 언니라는 뜻이 되어 질문과 맞지 않습니다.; No, he isn't.: 어떤 남자에 대한 대답입니다.|have로 물었으니 have로 답합니다.
What's his name?|그의 이름은 뭐예요?|His name is Leo.|Her name is Leo.: 남자에 대해 물었으니 his입니다.; He's ten.: 나이를 말하는 대답입니다.|이름을 물었으니 name으로 답합니다.`,
      `Who is in your family?|가족 중 한 사람을 소개하세요.|my => ‘나의’ my; mother, father, mom, dad, brother, sister, son, daughter, husband, wife, grandmother, grandfather, parents, family => 가족 낱말|This is my brother. He is a student.|이쪽은 제 남동생이에요. 그는 학생이에요.|my와 가족 낱말을 쓰고, 그다음 he나 she로 이어 말합니다.`),
    write("My family", "쓰기: 가족 소개 글", "가족을 소개하는 글을 씁니다.",
      `he와 his, she와 her: 문장의 주인이면 he, she, 뒤에 물건이나 이름이 오면 his, her입니다.`,
      "He is … His name is … / She is … Her name is …", "쓴 뒤에 남자와 여자가 섞이지 않았는지 확인하세요.",
      `{She} is my sister.|그녀는 제 여동생이에요.|여자이므로 she입니다.|!Her: her는 ‘그녀의’입니다.
{His} name is Tom.|그의 이름은 톰이에요.|‘그의’는 his입니다.|!He: he는 ‘그는’입니다.
He {has} a daughter.|그는 딸이 한 명 있어요.|he 뒤에서는 has입니다.|!have: he 뒤에서는 has로 바뀝니다.`,
      `저는 제 가족을 사랑해요.|I love my family|love 뒤에 사랑하는 대상을 바로 씁니다.
그녀는 선생님이에요.|She is a teacher|직업 앞에 a를 씁니다.`,
      `Write about one person in your family.|가족 한 사람에 대해 두세 문장을 쓰세요.|8|my => ‘나의’ my; he is, he's, she is, she's, his, her => he나 she|This is my mother. She is a nurse. Her name is Yuna.|처음에 누구인지 밝히고, 그다음부터 she로 이어 썼습니다.`),
  ]),

  unit("Things around me", "내 주변의 물건", "물건의 이름을 묻고 a와 an, this와 that을 익힙니다.", [
    words("In my bag", "가방 안의 물건", "늘 가지고 다니는 물건의 이름을 익힙니다.",
      `한국어에 이미 있는 말: 키, 카드, 노트처럼 이미 쓰고 있는 영어가 많습니다. 다만 뜻이 조금 다를 수 있으니 확인하세요.`,
      `key|열쇠|키|컴퓨터 글자판의 ‘키’도 같은 낱말입니다.|Where is my key?|제 열쇠가 어디 있어요?
wallet|지갑|월릿|주로 접는 작은 지갑입니다.|My wallet is old.|제 지갑은 낡았어요.
umbrella|우산|엄브렐러|가운데 [브렐]에 힘을 줍니다.|I need an umbrella.|저는 우산이 필요해요.
notebook|공책|노웃북|영어의 notebook은 주로 공책입니다. 노트북 컴퓨터는 laptop입니다.|This is my notebook.|이것은 제 공책이에요.
pencil|연필|펜슬|c가 ‘ㅅ’ 소리를 냅니다.|I write with a pencil.|저는 연필로 써요.`),
    pattern("A or an", "a와 an", "물건 하나를 말할 때 앞에 붙이는 말을 익힙니다.",
      `하나일 때 꼭 붙입니다: 한국어는 ‘책이에요’라고 하지만 영어는 ‘하나의 책’, a book이라고 합니다. 셀 수 있는 물건 하나에는 a를 붙이는 것이 규칙입니다.
모음 소리 앞에서는 an: apple, egg, umbrella처럼 ‘애, 에, 어’ 같은 모음 소리로 시작하면 an을 씁니다. a apple은 발음하기 어렵기 때문입니다.`,
      "a + 자음 소리 / an + 모음 소리(a, e, i, o, u)", "뒤에 오는 낱말의 첫소리를 입으로 내 본 뒤에 a나 an을 고르세요.",
      `It is {a} book.|그것은 책이에요.|book은 ㅂ 소리로 시작하므로 a입니다.|!an: an은 모음 소리 앞에 씁니다.; !two: two 뒤에는 books가 와야 합니다.
It is {an} apple.|그것은 사과예요.|apple은 ‘애’로 시작하므로 an입니다.|!a: 모음 소리 앞에서는 an을 씁니다.; !one a: one과 a를 함께 쓰지 않습니다.
I have {an} umbrella.|저는 우산이 있어요.|umbrella는 ‘어’로 시작하므로 an입니다.|!a: 모음 소리 앞에서는 an입니다.; !and: and는 ‘그리고’입니다. 끝의 d를 확인하세요.
This is {a} key.|이것은 열쇠예요.|key는 ㅋ 소리로 시작하므로 a입니다.|!an: ㅋ은 모음이 아니므로 a입니다.; !am: am은 I와 쓰는 말입니다.
I need {an} egg.|저는 달걀이 하나 필요해요.|egg는 ‘에’로 시작하므로 an입니다.|!a: 모음 소리 앞에서는 an입니다.; !eggs: 하나를 말하는 자리에 낱말이 겹칩니다.`),
    words("In the room", "방 안의 물건", "방에서 볼 수 있는 물건을 익힙니다.",
      `눈에 보일 때마다 말하기: 집에 있는 물건에 영어 이름을 적은 쪽지를 붙여 보세요. 지나갈 때마다 저절로 외워집니다.`,
      `door|문|도어|oo이지만 [오어]로 읽는 낱말입니다.|Open the door, please.|문을 열어 주세요.
window|창문|윈도우|입술을 내미는 w로 시작합니다.|Close the window.|창문을 닫으세요.
computer|컴퓨터|컴퓨러|가운데 [퓨]에 힘을 줍니다.|I have a new computer.|저는 새 컴퓨터가 있어요.
TV|텔레비전|티비|v에서 윗니를 쓰고, 뒤쪽 글자에 힘을 줍니다.|The TV is big.|텔레비전이 커요.
picture|그림, 사진|픽쳐|손으로 그린 것과 찍은 것에 모두 씁니다.|It is a nice picture.|멋진 사진이네요.`),
    pattern("This and that", "이것과 저것", "가까운 것과 먼 것을 가리킵니다.",
      `손이 닿으면 this, 멀면 that: this는 ‘이것’, that은 ‘저것, 그것’입니다. 거리만 생각하면 됩니다.
사람에게도 씁니다: This is my friend.는 ‘이쪽은 제 친구예요’라는 소개입니다.`,
      "This is … (가까이) / That is … (멀리)", "말하면서 손으로 가리키세요. 가까우면 this, 멀면 that입니다.",
      `{This} is my phone.|(손에 들고) 이것은 제 전화기예요.|손에 든 가까운 물건은 this입니다.|That: that은 멀리 있는 것을 가리킵니다.; !He: he는 사람에게 씁니다.
{That} is my car.|(멀리 가리키며) 저것은 제 차예요.|멀리 있는 것은 that입니다.|This: this는 가까이 있는 것을 가리킵니다.; !She: she는 사람에게 씁니다.
This {is} a window.|이것은 창문이에요.|this는 하나이므로 is와 씁니다.|!are: are는 여러 개일 때 씁니다.; !am: am은 I와만 씁니다.
{Is} this your bag?|이것이 당신의 가방인가요?|is를 앞으로 보내면 질문이 됩니다.|!Are: this는 하나이므로 is입니다.; !Do: 무엇인지 물을 때는 is로 시작합니다.
That is {not} my key.|저것은 제 열쇠가 아니에요.|is 뒤에 not을 놓습니다.|!no: 문장 안에서는 not을 씁니다.; !don't: is가 있는 문장에는 don't를 쓰지 않습니다.`),
    talk("What's this?", "듣기: 이게 뭐예요?", "물건의 이름을 묻는 대화를 듣습니다.",
      `What's this?만 알면: 모르는 물건은 손으로 가리키며 What's this?라고 물으세요. 영어를 배우는 가장 좋은 질문입니다.
In English?: ‘영어로요?’라는 뜻입니다. What's this in English?라고 하면 영어 이름을 물을 수 있습니다.`,
      "What's this? - It's a / an + 물건.", "It's 바로 뒤에 물건의 이름이 나옵니다.",
      `M|What's this in English?|이건 영어로 뭐예요?
W|It's an umbrella.|umbrella(우산)예요.
M|And what's that?|그럼 저건 뭐예요?
W|That's a clock.|저건 clock(시계)이에요.
M|Thank you!|고맙습니다!`,
      `What's this?|이게 뭐예요?|가까운 물건의 이름을 물을 때 씁니다.
It's an umbrella.|그것은 우산이에요.|모음 소리 앞이라 an을 썼습니다.
What's that?|저게 뭐예요?|멀리 있는 물건을 물을 때 씁니다.
That's a clock.|저것은 시계예요.|That's는 That is를 줄인 말입니다.`,
      `멀리 있는 물건은 무엇인가요?|시계|우산: 우산은 this로 물은 가까운 물건입니다.; 창문: window라는 말은 나오지 않았습니다.|what's that?에 That's a clock.이라고 답했습니다.
남자가 알고 싶은 것은?|물건의 영어 이름|물건의 값: 값은 How much is it?이라고 묻습니다.; 물건의 주인: 주인은 Is this your …?라고 묻습니다.|in English는 ‘영어로’입니다.`,
      `What's this?|이게 뭐예요?|It's a pencil.|I'm a student.: 사람에 대한 대답입니다.; Yes, it is.: what으로 물으면 yes나 no로 답하지 않습니다.|물건을 물었으니 It's로 답합니다.`),
    words("Everyday things", "매일 쓰는 물건", "집에서 매일 쓰는 물건을 익힙니다.",
      `watch와 clock: 손목에 차면 watch, 벽이나 책상에 있으면 clock입니다. 한국어로는 둘 다 ‘시계’입니다.`,
      `watch|손목시계, 보다|와치|‘보다’라는 뜻도 있어 watch TV라고 합니다.|This watch is nice.|이 손목시계는 멋져요.
glasses|안경|글래씨즈|알이 두 개라서 항상 es가 붙습니다.|I need my glasses.|저는 안경이 필요해요.
towel|수건|타월|ow를 [아우]로 읽습니다.|Here is a towel.|여기 수건이 있어요.
soap|비누|쏘웁|oa를 [오우]로 읽습니다.|Wash with soap.|비누로 씻으세요.
bottle|병|바틀|짧은 o는 ‘아’입니다.|I have a water bottle.|저는 물병이 있어요.`),
    pattern("It is", "그것은 ~이에요", "it으로 물건을 다시 말합니다.",
      `물건은 he도 she도 아닙니다: 이미 말한 물건이나 동물을 다시 말할 때는 it을 씁니다. it의 짝은 is입니다.
줄여서 It's: It is는 보통 It's로 줄여 말합니다. its와 헷갈리지 않도록 작은 점(')을 꼭 쓰세요.`,
      "Is it …? - Yes, it is. / No, it isn't.", "this나 that으로 물어도 대답은 it으로 합니다.",
      `It {is} a towel.|그것은 수건이에요.|it의 짝은 is입니다.|!are: are는 여러 개일 때 씁니다.; !am: am은 I와만 씁니다.
Yes, {it} is.|네, 그래요.|물건에 대한 대답은 it입니다.|!he: he는 남자에게 씁니다.; !I: I에는 am을 씁니다.
{Is it} a pen?|그것은 펜인가요?|is가 it 앞으로 나오면 질문입니다.|!It: 다리가 되는 is가 빠졌습니다.; !Are it: it의 짝은 is입니다.
No, it {isn't}.|아니요, 안 그래요.|isn't는 is not을 줄인 말입니다.|!aren't: it은 하나이므로 isn't입니다.; !not: is가 빠졌습니다.
{It's} my watch.|그것은 제 손목시계예요.|It's는 It is를 줄인 말입니다.|!Its: 점이 없는 its는 ‘그것의’입니다.; !It: is가 빠졌습니다.`),
    words("Whose is it?", "주인과 물건", "물건을 찾거나 건넬 때 쓰는 낱말을 익힙니다.",
      `mine 한마디면: ‘제 거예요’는 It's mine. 한마디입니다. my는 뒤에 물건이 오고, mine은 혼자 씁니다.`,
      `mine|내 것|마인|뒤에 물건 이름을 쓰지 않습니다.|This bag is mine.|이 가방은 제 거예요.
yours|당신 것|유어즈|your에 s를 붙이면 ‘당신 것’이 됩니다.|Is this yours?|이거 당신 거예요?
here|여기|히어|물건을 건네며 Here!라고도 합니다.|Here is your key.|여기 당신 열쇠가 있어요.
there|저기, 거기|데어|th에서 혀끝을 내밀고 목을 울립니다.|My car is there.|제 차는 저기 있어요.
new|새로운|뉴|old(낡은)의 반대입니다.|I have a new phone.|저는 새 전화기가 있어요.`),
    story("Lost and found", "읽기: 분실물 센터", "물건을 찾는 쪽지를 읽습니다.",
      `꼭 필요한 글: 물건을 잃어버렸을 때 쓰는 쪽지입니다. lost는 ‘잃어버린’, found는 ‘찾은’입니다. 공항이나 역에서 Lost and Found라는 표지판을 볼 수 있습니다.`,
      "This is not mine. Is it yours?", "물건의 이름과 특징을 나타내는 낱말을 짝지어 읽으세요.",
      `Is this your umbrella?
It is long and blue.
It is not mine.
It is in the office.
My name is Dan. My number is 555-0142.`,
      `Is this your umbrella?|이것이 당신의 우산인가요?|주인을 찾는 질문입니다.
It is long and blue.|그것은 길고 파란색이에요.|and로 특징 두 가지를 이었습니다.
It is not mine.|그것은 제 것이 아니에요.|mine은 ‘내 것’입니다.
It is in the office.|그것은 사무실에 있어요.|in은 ‘~ 안에’입니다.`,
      `댄이 찾은 물건은 무엇인가요?|우산|가방: bag이라는 말은 나오지 않습니다.; 전화기: number는 연락할 번호이고 찾은 물건이 아닙니다.|Is this your umbrella?라고 물었습니다.
그 물건은 지금 어디에 있나요?|사무실|댄의 집: home이나 house라는 말은 나오지 않습니다.; 학교: school이라는 말은 나오지 않습니다.|It is in the office.라고 했습니다.`),
    pattern("Open it, please", "~해 주세요", "짧은 부탁과 지시를 말합니다.",
      `동작 말로 바로 시작: 부탁할 때는 you 없이 동작을 나타내는 말로 시작합니다. Open the door.는 ‘문을 여세요’입니다.
하지 말라고 할 때는 Don't: 동작 말 앞에 Don't를 놓으면 ‘~하지 마세요’입니다. please를 붙이면 부드러워집니다.`,
      "동작 + 물건, please. / Don't + 동작.", "앞에 You를 붙이지 말고 동작 말로 바로 시작하세요.",
      `{Open} the window, please.|창문을 열어 주세요.|open은 ‘열다’입니다. 문장 맨 앞에 바로 씁니다.|!Opens: 부탁할 때는 s를 붙이지 않습니다.; Close: close는 ‘닫다’입니다.
{Look} at this picture.|이 그림을 보세요.|look at은 ‘~을 보다’입니다.|!Looks: 부탁할 때는 s를 붙이지 않습니다.; !Book: book은 ‘책’입니다. 첫 글자를 확인하세요.
Don't {touch} it.|그것을 만지지 마세요.|don't 뒤에 동작 말이 그대로 옵니다. touch는 ‘만지다’입니다.|!touches: don't 뒤에서는 모양을 바꾸지 않습니다.; !is touch: is와 touch를 함께 쓰지 않습니다.
{Don't} open the door.|문을 열지 마세요.|‘~하지 마세요’는 don't로 시작합니다.|!No: No open이라고는 하지 않습니다.; !Not: 문장 앞에서는 don't가 필요합니다.
Close the door, {please}.|문을 닫아 주세요.|please를 붙이면 부탁이 공손해집니다.|!thanks you: thank you라고 써야 하고, 부탁에는 please가 어울립니다.; !pleases: please는 모양이 바뀌지 않습니다.`),
    talk("Is this yours?", "듣기: 이거 당신 거예요?", "물건의 주인을 찾는 대화를 듣습니다.",
      `전화기와 열쇠: 두 가지 물건이 나옵니다. 어느 것에 Yes, 어느 것에 No라고 하는지 구별하며 들으세요.`,
      "Is this yours? - Yes, it is. / No, it's not mine.", "물건마다 Yes인지 No인지 짝지어 들으세요.",
      `W|Excuse me. Is this phone yours?|실례합니다. 이 전화기 당신 거예요?
M|No, it isn't. My phone is black.|아니요. 제 전화기는 검은색이에요.
W|Is this your key?|이건 당신 열쇠예요?
M|Yes, it is! Thank you so much.|네, 맞아요! 정말 고맙습니다.`,
      `Is this phone yours?|이 전화기 당신 거예요?|yours는 ‘당신 것’입니다.
My phone is black.|제 전화기는 검은색이에요.|black은 ‘검은색’입니다.
Yes, it is!|네, 맞아요!|물건이므로 it으로 답합니다.
Thank you so much.|정말 고맙습니다.|so much를 붙이면 고마움이 커집니다.`,
      `남자의 물건은 무엇인가요?|열쇠|이 전화기: 전화기는 No, it isn't.라고 했습니다.; 가방: 가방은 대화에 나오지 않습니다.|Is this your key?에 Yes, it is!라고 답했습니다.
남자의 전화기는 무슨 색인가요?|검은색|흰색: 흰색은 white입니다.; 파란색: 파란색은 blue입니다.|My phone is black.이라고 했습니다.`,
      `Is this your notebook?|이거 당신 공책이에요?|Yes, it's mine.|Yes, I'm mine.: 물건은 I가 아니라 it으로 말합니다.; It's a door.: 물건의 종류를 묻는 말이 아닙니다.|mine은 ‘내 것’입니다.`),
    speakUp("Point and say", "말하기: 가리키며 말하기", "주변 물건을 가리키며 영어로 말합니다.",
      `지금 바로 해 보세요: 손에 닿는 물건 하나를 들고 This is my …라고 말해 보세요. 이름을 모르는 물건은 this 하나로도 통합니다.`,
      "This is my … / What's this in English?", "실제로 손으로 가리키며 말하면 this와 that이 몸에 익습니다.",
      `This is my wallet.|이것은 제 지갑이에요.|손에 든 물건은 this입니다.
What's this in English?|이건 영어로 뭐예요?|영어 이름을 묻는 말입니다.
Is that your car?|저것이 당신 차예요?|멀리 있는 것은 that입니다.
Open the door, please.|문을 열어 주세요.|동작 말로 바로 시작합니다.`,
      `Whose bag is this?|이건 누구 가방이에요?|It's mine.|It's my.: my 뒤에는 물건 이름이 있어야 합니다.; I'm fine.: mine과 소리가 비슷하지만 ‘괜찮다’는 뜻입니다.|whose는 ‘누구의’입니다. 내 것이면 mine입니다.
What's that?|저게 뭐예요?|It's a clock.|He's a clock.: 물건에는 he를 쓰지 않습니다.; Yes, please.: 무엇을 권할 때의 대답입니다.|물건은 it으로 말합니다.`,
      `What is in your bag?|가방에 있는 물건을 두 개 이상 말하세요.|a, an, my, have => a, an 또는 my; and => and로 잇기|I have a book and a wallet.|저는 책과 지갑이 있어요.|물건마다 a를 붙이고 and로 이었습니다.`),
    write("Label it", "쓰기: 물건 이름 쓰기", "물건을 설명하는 짧은 문장을 씁니다.",
      `a와 an은 소리로: 글자가 아니라 소리가 기준이지만, 지금 배운 낱말에서는 a, e, i, o, u로 시작하면 an이라고 생각해도 됩니다.`,
      "This is a … / This is an …", "낱말 앞에 a, an, my 가운데 하나가 있는지 확인하세요.",
      `This is {an} apple.|이것은 사과예요.|apple은 모음 소리로 시작합니다.|!a: 모음 소리 앞에서는 an입니다.
That is {my} computer.|저것은 제 컴퓨터예요.|뒤에 물건이 있으니 my입니다.|!mine: mine은 뒤에 물건을 쓰지 않습니다.
{What} is this?|이것은 무엇인가요?|‘무엇’은 what입니다.|Who: who는 ‘누구’입니다.`,
      `그것은 제 것이 아니에요.|It is not mine|is 뒤에 not, 그 뒤에 mine입니다.
이것은 당신의 가방인가요?|Is this your bag?|is로 시작해야 질문이 됩니다.`,
      `Write about two things near you.|가까이 있는 물건 두 가지에 대해 쓰세요.|8|this is, that is, it is, it's, that's => this, that, it 문장; a, an, my => a, an 또는 my|This is my phone. It is new. That is a window.|가까운 것은 this, 먼 것은 that으로 나누어 썼습니다.`),
  ]),
];
