/**
 * Why each wrong choice in a listening exercise is wrong, and what in the audio shows it.
 * Exercise id → text of the option → note in Korean.
 * Keyed by text because options are mixed on screen. diagnose.test.ts checks that every key still exists.
 */
export const listenNotes: Record<string, Record<string, string>> = {
  "a1-u1-l3-e3": {
    "correct": "collect와 correct는 L과 R만 다릅니다. L은 혀끝을 윗니 뒤에 대고, R은 혀를 어디에도 대지 않습니다. 상자를 '모으는' 것이니 collect입니다.",
  },
  "a1-u2-l8-e1": {
    "6:13": "thirteen이 아니라 thirty였습니다. six thirty는 6시 30분입니다.",
    "6:03": "3분이 아니라 thirty, 30분입니다. 6:03은 six oh three라고 읽습니다.",
  },
  "a1-u2-l8-e3": {
    "Every day": "rarely는 '거의 ~ 않다'라서 매일과 반대입니다.",
    "Sometimes": "sometimes는 '가끔'입니다. rarely는 그보다 훨씬 드문 '거의 ~ 않다'입니다.",
  },
  "a1-u2-l8-e5": {
    "She drives to the station.": "walks to the station, 운전이 아니라 걸어갑니다.",
    "She leaves at seven.": "leaves home at eight, 7시가 아니라 8시에 나갑니다.",
  },
  "a1-u3-l3-e2": {
    "vest": "best의 b는 두 입술을 붙였다 떼고, vest의 v는 윗니를 아랫입술에 댑니다. That's the ~ one 자리에는 '가장 좋은' best가 어울립니다.",
  },
  "a1-u3-l4-e6": {
    "언니": "my sister's까지만 들으면 '언니의'입니다. 뒤의 husband가 누구인지 알려 줍니다.",
    "남동생": "brother라는 말은 없었습니다. my sister's husband, 언니의 남편입니다.",
  },
  "a1-u3-l8-e1": {
    "The man with black hair": "머리색은 black이 아니라 grey입니다.",
    "The man with glasses": "glasses는 나오지 않았습니다. with grey hair로 아빠를 설명했습니다.",
  },
  "a1-u3-l8-e3": {
    "Grace is the speaker's sister.": "my brother's wife, 여동생이 아니라 남자 형제의 아내입니다.",
    "Grace is the speaker's wife.": "wife 앞에 my brother's가 있습니다. 말하는 사람의 아내가 아닙니다.",
  },
  "a1-u3-l8-e5": {
    "The speaker has one brother.": "brothers는 질문에 나온 말입니다. 대답은 No, I don't. I'm an only child(외동)입니다.",
    "The speaker has two sisters.": "sisters는 질문에 나온 말입니다. 대답은 No, I don't. I'm an only child(외동)입니다.",
  },
  "a1-u4-l1-e7": {
    "물 한 잔, 밥 한 공기": "물 한 잔은 a glass of water입니다. 들은 말은 a bottle of water, 한 병입니다.",
    "물 두 병, 쌀 한 봉지": "A bottle은 한 병이고, a bowl of rice는 봉지가 아니라 밥 한 공기입니다.",
  },
  "a1-u4-l3-e2": {
    "leave": "live는 짧고 힘을 뺀 /ɪ/, leave는 길게 당긴 /iː/입니다. near the station과 이어지는 것은 '살다' live입니다.",
  },
  "a1-u4-l3-e3": {
    "feel": "fill은 짧고 힘을 뺀 /ɪ/, feel은 길게 당긴 /iː/입니다. 컵은 '채우는' 것이므로 fill입니다.",
  },
  "a1-u4-l4-e6": {
    "₩5,800": "eight thousand five hundred에서 천 앞의 숫자가 eight입니다. 8과 5의 자리가 바뀌었습니다.",
    "₩18,500": "eighteen이 아니라 eight thousand였습니다. 8,500원입니다.",
  },
  "a1-u4-l8-e2": {
    "One soup, one juice": "주스는 two glasses, 두 잔입니다. glasses의 -es 소리도 단서입니다.",
    "Two soups, two juices": "수프는 the chicken soup, 하나입니다. 두 잔인 것은 주스입니다.",
  },
  "a1-u4-l8-e3": {
    "They have fish today.": "Sorry와 don't have any fish를 놓쳤습니다. 오늘은 생선이 없습니다.",
    "Fish is cheap today.": "cheap은 나오지 않았습니다. don't have any fish, 생선이 없다는 말입니다.",
  },
  "a1-u4-l8-e5": {
    "The customer wants more food.": "anything else?는 직원의 질문이고, 손님은 No, that's all이라고 했습니다.",
    "The customer wants the bill.": "계산서는 bill이나 check로 부탁합니다. that's all은 '그게 다예요'입니다.",
  },
  "a1-u4-ex-e7": {
    "ship": "sheep은 길게 당긴 /iː/, ship은 짧은 /ɪ/입니다. 언덕(hill) 위에 있으니 양입니다.",
  },
  "a1-u5-l1-e7": {
    "병원은 역 안에 있다.": "안에 있다면 in the station입니다. near는 '근처에'입니다.",
    "은행은 역 근처에 있다.": "bank가 아니라 hospital이었습니다. 병원입니다.",
  },
  "a1-u5-l8-e2": {
    "우체국 옆": "옆은 next to입니다. opposite은 길 건너 '맞은편'입니다.",
    "우체국 뒤": "뒤는 behind입니다. opposite은 길 건너 '맞은편'입니다.",
  },
  "a1-u5-l8-e3": {
    "버스로 10분": "버스가 아니라 walk, 걸어서 10분입니다.",
    "걸어서 약 2분": "ten-minute의 ten을 놓쳤습니다. 2분은 two-minute입니다.",
  },
  "a1-u5-l8-e5": {
    "There are many banks here.": "Sorry와 aren't any를 놓쳤습니다. 이 근처에는 은행이 하나도 없습니다.",
    "The bank is closed.": "closed는 나오지 않았습니다. 문을 닫은 것이 아니라 근처에 은행이 없습니다.",
  },
  "a1-u5-ex-e7": {
    "three church": "three 뒤에는 복수형이 옵니다. church는 -es가 붙어 끝에 /ɪz/ 소리가 한 번 더 납니다.",
  },
  "a1-u6-l4-e6": {
    "The speaker is at home.": "아직 집이 아닙니다. I'm on the bus. I'm going home, 버스로 가는 중입니다.",
    "The speaker is waiting for the bus.": "기다린다면 waiting for the bus입니다. on the bus는 이미 탔다는 뜻입니다.",
  },
  "a1-u6-l8-e2": {
    "The speaker is eating out.": "외식은 eating out입니다. I'm cooking, 요리하고 있습니다.",
    "The speaker is driving.": "driving이 아니라 cooking이었습니다. 요리 중이라 10분 뒤에 전화하겠다고 했습니다.",
  },
  "a1-u6-l8-e4": {
    "Minsu is at home.": "Is Minsu there?에 No, he isn't라고 했으니 거기에 없습니다.",
    "Minsu is watching soccer.": "보는 것(watching)이 아니라 playing soccer, 직접 하고 있습니다.",
  },
  "a1-u7-l4-e6": {
    "The speaker hates running.": "don't mind는 '괜찮다'입니다. 싫어한다는 말이 아닙니다.",
    "The speaker loves running.": "달리기는 don't mind(괜찮다) 정도이고, really love는 but 뒤의 swimming입니다.",
  },
  "a1-u7-l8-e2": {
    "The speaker likes cooking at home.": "요리(cooking)가 아니라 going to the market과 trying new food를 좋아한다고 했습니다.",
    "The speaker works at a market.": "시장에서 일하는 것이 아니라 going to the market, 시장에 가는 것을 좋아합니다.",
  },
  "a1-u7-l8-e3": {
    "3 times a week": "three times는 맞지만 a week가 아니라 a month, 한 달에 세 번입니다.",
    "Every day": "every day라는 말은 없었습니다. three times a month, 한 달에 세 번입니다.",
  },
  "a1-u7-l8-e5": {
    "The second speaker says no.": "Sure, I'd love to!는 기쁘게 받아들이는 말입니다.",
    "They are hiking now.": "지금 하는 것이 아니라 on Sunday에 함께 가자는 초대입니다.",
  },
  "a1-u8-l3-e1": {
    "30": "thirteen은 뒤가 길고 강하며 n으로 끝납니다: thirTEEN. thirty는 앞이 강합니다: THIRty.",
  },
  "a1-u8-l3-e2": {
    "15": "fifty는 앞이 강하고 끝이 짧습니다: FIFty. 15는 끝을 길게 끌어 fifTEEN입니다.",
  },
  "a1-u8-l3-e4": {
    "14": "forty는 앞이 강하고 끝이 짧습니다: FORty. 14는 끝을 길게 끌어 fourTEEN입니다.",
  },
  "a1-u8-l4-e6": {
    "$40.99": "fourteen은 끝이 길고 n으로 끝나는 14입니다. 40은 짧게 끝나는 forty입니다.",
    "$14.90": "센트는 ninety가 아니라 ninety-nine, 99입니다. nine을 두 번 들어야 합니다.",
  },
  "a1-u8-l8-e2": {
    "£13 a kilo": "three pounds, 13(thirteen)이 아니라 3입니다.",
    "£30 a kilo": "three pounds, 30(thirty)이 아니라 3입니다.",
  },
  "a1-u8-l8-e3": {
    "The customer wants the ones near the seller.": "Not those ones라고 했습니다. those는 먼 것, 고른 것은 가까운 these ones here입니다.",
    "The customer doesn't want anything.": "Not은 those ones에만 걸립니다. 뒤에서 These ones here, please라고 골랐습니다.",
  },
  "a1-u8-l8-e5": {
    "£90.50": "nineteen은 19입니다. 90은 앞이 강하고 짧게 끝나는 ninety입니다.",
    "£19.15": "fifty는 50, 15는 fifteen입니다. 끝소리 n이 없으면 -ty입니다.",
  },
  "a1-u8-l8-e6": {
    "The customer wants twelve lemons.": "twelve가 아니라 Just two, 두 개입니다.",
    "Lemons are two pounds.": "two는 값이 아니라 개수입니다. How many로 물었으니 두 개라는 답입니다.",
  },
  "a1-u8-ex-e4": {
    "$70 each": "seventeen은 끝이 길고 n으로 끝나는 17입니다. 70은 앞이 강한 seventy입니다.",
    "$7 each": "seven 뒤에 -teen이 더 있었습니다. 17달러입니다.",
  },
  "a1-u9-l3-e1": {
    "can": "can't는 강하고 길게 들리고 뒤에서 소리가 뚝 끊깁니다. can이라면 /kən/으로 약하게 지나갑니다.",
  },
  "a1-u9-l3-e2": {
    "can't": "can은 /kən/으로 약하게 지나가고 swim이 강합니다. can't였다면 can't 자체가 강하고 뚝 끊깁니다.",
  },
  "a1-u9-l3-e7": {
    "They can come on Saturday.": "Saturday 앞은 강하게 끊긴 can't입니다. 올 수 있는 날은 but we can 뒤의 Sunday입니다.",
    "They can't come at all.": "못 오는 것은 토요일뿐입니다. but 뒤에서 일요일은 can이라고 했습니다.",
  },
  "a1-u9-l4-e6": {
    "The speaker can read music.": "music 앞은 can't read입니다. 악보를 읽지 못합니다.",
    "The speaker can't play the drums.": "drums 앞은 약하게 지나간 can입니다. 못하는 것은 but 뒤의 악보 읽기입니다.",
  },
  "a1-u9-l8-e2": {
    "The speaker wants to clean the toilets.": "clean은 나오지 않았습니다. show me where … are, 어디인지 알려 달라는 말입니다.",
    "The speaker is giving directions.": "Could you show me …?는 길을 알려 주는 말이 아니라 묻는 말입니다.",
  },
  "a1-u9-l8-e3": {
    "Card is OK.": "can't pay by card, 강하게 끊긴 can't입니다. Cash only에서도 확인할 수 있습니다.",
    "Both are OK.": "only는 '~만'입니다. 현금만 됩니다.",
  },
  "a1-u9-l8-e5": {
    "The second speaker lends the dictionary.": "Sorry로 시작했으니 거절입니다. 지금 쓰고 있다(I'm using it)고 이유를 말했습니다.",
    "The first speaker has a dictionary.": "Can I borrow your …?라고 빌려 달라고 했으니 첫 번째 사람은 사전이 없습니다.",
  },
  "a1-u9-l8-e6": {
    "The second speaker can't help.": "Of course!는 '물론이죠'라는 승낙입니다.",
    "The boxes are empty.": "상자가 비었다는 말은 없었습니다. help me carry these boxes, 옮기는 것을 도와 달라는 부탁입니다.",
  },
  "a1-u9-ex-e4": {
    "The speaker can come.": "I'm sorry가 먼저 나왔고, 강하게 끊긴 can't입니다. 올 수 없습니다.",
  },
  "a1-u10-l3-e1": {
    "4개 층 (four floors)": "four floors가 아니라 the fourth floor입니다. 앞의 the와 끝의 th 소리가 '네 번째'를 뜻합니다.",
  },
  "a1-u10-l3-e4": {
    "13th": "13일은 끝이 긴 thirteenth입니다. the third는 한 음절, 3일입니다.",
    "30th": "30일은 세 음절인 thirtieth입니다. the third는 한 음절, 3일입니다.",
  },
  "a1-u10-l4-e6": {
    "Thursday 9th, 9:45": "quarter past ten은 10시에서 15분 지난 때입니다. 9:45은 quarter to ten입니다.",
    "Tuesday 10th, 10:15": "Thursday the ninth, 요일과 날짜가 다릅니다. Thursday는 혀를 이 사이에 넣는 th로 시작합니다.",
  },
  "a1-u10-l8-e2": {
    "20 September": "twenty 뒤에 first가 있었습니다. 20일은 the twentieth, 21일은 the twenty-first입니다.",
    "21 November": "November가 아니라 September, 9월입니다.",
  },
  "a1-u10-l8-e3": {
    "Sunday 7 a.m., at a restaurant": "Saturday evening at my house, 요일도 때도 장소도 다릅니다. evening이니 저녁 7시입니다.",
    "Saturday 11 a.m., at the park": "seven과 eleven을 헷갈리기 쉽습니다. evening at seven이니 저녁 7시, 장소는 my house입니다.",
  },
  "a1-u10-l8-e5": {
    "The speaker will stay late.": "have to leave early, 늦게까지 있지 않고 일찍 떠나야 합니다.",
    "The speaker starts work at night.": "at nine the next morning, 밤이 아니라 다음 날 아침 9시에 일합니다.",
  },
  "a1-u10-l8-e6": {
    "7:15": "7:15은 quarter past seven입니다. quarter to seven은 7시가 되기 15분 전입니다.",
    "7:45": "quarter to seven은 7시 '전' 15분이라 6시대입니다. 7:45은 quarter to eight입니다.",
  },
  "a1-u10-ex-e4": {
    "15th": "15일은 끝이 긴 fifteenth입니다. the fifth는 한 음절, 5일입니다.",
    "50th": "50번째는 세 음절인 fiftieth입니다. the fifth는 한 음절, 5일입니다.",
  },
  "a1-u11-l8-e2": {
    "Next to the window, near the door": "옆은 next to입니다. under the window, opposite the TV는 창문 아래, 텔레비전 맞은편입니다.",
    "In the bedroom": "bedroom은 나오지 않았습니다. under the window, opposite the TV입니다.",
  },
  "a1-u11-l8-e3": {
    "The plates go in the bedroom.": "bedroom으로 가는 것은 plates가 아니라 The lamp is for the bedroom, 램프입니다.",
    "There are two lamps.": "a lamp, 하나입니다. 여러 개인 것은 some plates입니다.",
  },
  "a1-u11-l8-e5": {
    "They will tidy up today.": "tomorrow를 놓쳤습니다. 짐 풀기와 정리는 내일 합니다.",
    "The room is already tidy.": "mess는 '엉망'입니다. tidy up은 정리하자는 계획입니다.",
  },
  "a1-u11-l8-e6": {
    "The speaker wants to buy a bed.": "go to bed는 침대를 사는 것이 아니라 '잠자리에 들다'입니다.",
    "The speaker wants to cook for friends.": "have dinner는 '저녁을 먹다'입니다. 요리나 친구는 나오지 않았습니다.",
  },
  "a1-u12-l4-e6": {
    "It's raining now.": "now에 이어지는 말은 sunny입니다. 비는 going to rain, 오후에 옵니다.",
    "It's sunny all day.": "but 뒤에서 오후에 비가 온다고 했습니다. 온종일 맑지 않습니다.",
  },
  "a1-u12-l8-e2": {
    "Warm and sunny": "freezing은 '몹시 추운'입니다. 따뜻하다는 말과 반대입니다.",
    "Rain in the city": "rain in the city가 아니라 snow in the mountains, 산에 눈입니다.",
  },
  "a1-u12-l8-e3": {
    "23°C on Saturday": "숫자의 순서가 바뀌었습니다. thirty-two는 32입니다.",
    "32°C on Sunday": "기온은 맞지만 요일이 Saturday, 토요일입니다.",
  },
  "a1-u12-l8-e5": {
    "Don't take an umbrella.": "Yes라고 답했고 오후 내내 비가 온다고 했으니 우산을 가져가야 합니다.",
    "Take sunglasses.": "sunglasses는 나오지 않았습니다. going to rain이니 우산이 필요합니다.",
  },
  "a1-u12-l8-e6": {
    "A black big coat and no hat": "a warm wool hat도 썼습니다. 순서도 크기가 색보다 앞에 와서 big black coat입니다.",
    "A small white coat": "small white가 아니라 big black, 큰 검은 코트입니다.",
  },
  "a1-u12-ex-e4": {
    "vok / voods": "walk와 woods는 v가 아니라 w로 시작합니다. 입술을 둥글게 모았다가 펴는 소리입니다.",
    "work / words": "walk는 입을 벌린 /ɔː/, work는 혀를 만 /ɜːr/입니다. go for a walk in the woods, 숲에서 산책한 것입니다.",
  },
  "a1-u13-l3-e5": {
    "The speaker asks a yes/no question.": "or 앞에서 올리고 뒤에서 내렸습니다: Tea↗ or coffee↘. 둘 중 하나를 고르라는 질문입니다.",
    "The speaker is angry.": "화난 말투가 아니라 둘 중 하나를 고르라는 질문입니다. 올렸다가 내리는 억양이 단서입니다.",
  },
  "a1-u13-l4-e6": {
    "Jun's cousin met nobody.": "I met Jun's cousin, 만난 사람은 말하는 사람이고 만나진 사람이 준의 사촌입니다.",
    "Jun met the speaker's cousin.": "준이 만난 것이 아닙니다. I가 주어이고 cousin은 my가 아니라 Jun's입니다.",
  },
  "a1-u13-l8-e2": {
    "010-525-3891": "double five는 55입니다. 5를 두 번 쓰고 그다음에 2가 옵니다: 552.",
    "010-55-23891": "가운데는 double five two, 552로 세 자리입니다. 뒤의 네 자리는 3891입니다.",
  },
  "a1-u13-l8-e3": {
    "Three weeks": "weeks가 아니라 Three nights, 세 밤입니다.",
    "Until three o'clock": "How long에 대한 답이니 시각이 아니라 기간입니다. nights를 들으세요.",
  },
  "a1-u13-l8-e5": {
    "minholee@mail.com": "underscore를 놓쳤습니다. minho와 lee 사이의 밑줄(_)입니다.",
  },
  "a1-u13-l8-e6": {
    "A wh- question": "Is로 시작하고 끝을 올렸으니 Yes나 No로 답하는 질문입니다. wh- 질문은 What, Where로 시작합니다.",
    "Not a question": "Is가 주어 this 앞에 나오고 끝을 올렸으니 질문입니다.",
  },
  "a1-u13-ex-e4": {
    "The voice goes up at the end.": "Where, What 같은 의문사 질문은 끝을 내립니다. 올리는 것은 Do you …? 같은 Yes/No 질문입니다.",
  },
  "a1-u14-l4-e6": {
    "The speaker was at the gym.": "gym은 질문에 나온 말입니다. No, I wasn't라고 했습니다.",
    "The speaker was at home.": "home은 나오지 않았습니다. I was at the hospital이 답입니다.",
  },
  "a1-u14-l8-e2": {
    "The speaker loved the film.": "boring은 '지루한'입니다. 잠들 만큼 지루했으니 좋아하지 않았습니다.",
    "The film was exciting.": "exciting이 아니라 so boring, 너무 지루했습니다.",
  },
  "a1-u14-l8-e3": {
    "The neighbours were quiet.": "Yes, they were는 시끄러웠다는 답입니다. were 뒤에 noisy가 생략되었습니다.",
    "The speaker was noisy.": "they는 말하는 사람이 아니라 이웃들입니다.",
  },
  "a1-u14-l8-e5": {
    "There was a lot of milk.": "wasn't any milk, 우유가 전혀 없었습니다. 부정의 n't를 놓치지 마세요.",
    "The speaker doesn't drink coffee.": "I had black coffee, 우유 없이 커피를 마셨습니다.",
  },
  "a1-u14-l8-e6": {
    "The game was boring.": "amazing과 excited를 들으면 지루했다는 말과 반대임을 알 수 있습니다.",
    "They didn't watch the game.": "We were so excited, 경기를 보고 신났다고 했습니다.",
  },
  "a1-u15-l3-e3": {
    "/t/": "visit는 t로 끝나므로 -ed가 /ɪd/로 한 음절 더 늘어납니다. t나 d로 끝나는 동사가 그렇습니다.",
  },
  "a1-u15-l3-e4": {
    "/t/": "clean은 목이 울리는 n으로 끝나므로 -ed도 울리는 /d/입니다. /t/는 cooked처럼 안 울리는 소리 뒤에 납니다.",
  },
  "a1-u15-l4-e6": {
    "The speaker went hiking.": "wanted to는 하고 싶었다는 말일 뿐입니다. but 뒤에서 비가 와서 집에 있었다고 했습니다.",
    "It didn't rain.": "but it rained, 비가 왔습니다. 그래서(so) 집에 있었습니다.",
  },
  "a1-u15-l8-e3": {
    "They live in Gangneung.": "live가 아니라 travelled, 여행으로 갔습니다.",
    "They want to go to Gangneung.": "want to가 아니라 과거형 travelled와 walked입니다. 이미 다녀왔습니다.",
  },
  "a1-u15-l8-e5": {
    "She worked after six.": "stopped working at six, 6시에 일을 멈췄습니다. 그 뒤에 한 것은 요리입니다.",
    "She didn't cook.": "started cooking, 요리를 시작했습니다.",
  },
  "a1-u15-l8-e6": {
    "The report isn't finished.": "Yes, I did라고 했으니 보고서를 끝냈습니다.",
    "The speaker finished it on Monday.": "Monday가 아니라 on Sunday night, 일요일 밤입니다.",
  },
  "a1-u15-ex-e4": {
    "/t/": "need는 d로 끝나므로 -ed가 /ɪd/로 한 음절 더 늘어납니다. t나 d로 끝나는 동사가 그렇습니다.",
  },
  "a1-u16-l4-e6": {
    "They decide to go to the zoo.": "zoo는 첫 번째 제안입니다. 비가 온다며 the museum instead, 박물관으로 바꿨습니다.",
    "They decide to stay home.": "집에 있자는 말은 없었습니다. Let's go to the museum instead가 결정입니다.",
  },
  "a1-u16-l8-e2": {
    "Meet at the park at 5": "park가 아니라 at the station, 역입니다.",
    "Meet at the station at 9": "five와 nine은 모음이 같아 헷갈립니다. 첫소리가 f이면 five입니다.",
  },
  "a1-u16-l8-e3": {
    "The speaker can't come at all.": "I'd love to, but으로 시작했지만 Can we make it seven?이라며 다른 시간을 제안했습니다.",
    "The speaker finishes work at seven.": "일은 until six, 6시에 끝납니다. 7시는 만나자는 시간입니다.",
  },
  "a1-u16-l8-e5": {
    "They will take the bus.": "bus는 나오지 않았습니다. on foot과 let's walk, 걸어갑니다.",
    "They will ride bikes.": "bikes는 나오지 않았습니다. on foot과 let's walk, 걸어갑니다.",
  },
  "a1-u16-l8-e6": {
    "The brother can't come.": "Of course!는 승낙입니다. The more, the merrier는 '많을수록 즐겁다'입니다.",
    "Only the brother is going.": "join us는 '우리와 함께하다'입니다. 혼자 가는 것이 아닙니다.",
  },
  "a2-u1-l3-e2": {
    "read /riːd/ (present)": "철자는 같아도 last month가 있으니 과거입니다. 과거의 read는 색깔 red처럼 짧게 /red/로 읽습니다.",
  },
  "a2-u1-l3-e3": {
    "meet": "met은 짧은 /e/, meet은 길게 당긴 /iː/입니다. 짧게 들렸으면 과거형 met입니다.",
  },
  "a2-u1-l8-e2": {
    "Two days": "two가 아니라 ten, 10일입니다.",
    "Twelve days": "twelve가 아니라 ten, 한 음절로 짧게 끝났습니다.",
  },
  "a2-u1-l8-e4": {
    "The speaker didn't like the food.": "The food was great, 음식은 좋았습니다. 마음에 안 든 것은 but 뒤의 날씨입니다.",
    "The weather was perfect.": "too hot for me, 날씨가 너무 더웠다고 했습니다.",
  },
  "a2-u2-l8-e2": {
    "The sister is going to travel with them.": "isn't going to come with us, 함께 가지 않습니다. 부정의 n't를 놓치지 마세요.",
    "The sister is going to study.": "공부가 아니라 work at a summer camp, 캠프에서 일합니다.",
  },
  "a2-u2-l8-e4": {
    "They will definitely go camping.": "probably와 it depends on the weather, 날씨에 달렸으니 확실하지 않습니다.",
    "They are not going to go camping.": "probably go는 '아마 갈 것이다'입니다. 안 간다는 말이 아닙니다.",
  },
  "a2-u3-l8-e2": {
    "The second flat costs more.": "cheaper는 '더 싼'입니다. 두 번째 집이 한 달에 10만 원 더 쌉니다.",
    "Both flats cost the same.": "값이 같지 않습니다. a hundred thousand won cheaper, 10만 원 차이가 납니다.",
  },
  "a2-u3-l8-e4": {
    "The flat is quiet at night.": "noisier는 '더 시끄러운'입니다. 큰길가라서 밤에 조용하지 않습니다.",
    "The flat is near a park.": "park가 아니라 on a main road, 큰길가입니다.",
  },
  "a2-u4-l3-e2": {
    "the older": "oldest는 끝에 -st 소리가 납니다. in the city처럼 전체 중에서 '가장'일 때 최상급을 씁니다.",
  },
  "a2-u4-l3-e4": {
    "the more expensive": "more가 아니라 most였습니다. 끝의 st 소리와 앞의 the가 '가장'을 알려 줍니다.",
  },
  "a2-u4-l8-e2": {
    "1,497 metres": "nine hundred를 먼저 들어야 합니다. nine과 four의 자리가 바뀌었습니다: 1,947.",
    "1,974 metres": "끝은 forty-seven, 47입니다. 74는 seventy-four입니다.",
  },
  "a2-u4-l8-e4": {
    "The Han": "한강은 가장 유명하지만 494km 정도이고, 낙동강이 500km가 넘어 남한에서 가장 깁니다.",
    "The Geum": "금강은 셋 가운데 가장 짧습니다. 남한에서 가장 긴 강은 500km가 넘는 낙동강입니다.",
  },
  "a2-u5-l3-e4": {
    "coat /koʊt/": "cough는 gh를 f로 읽어 윗니가 아랫입술에 닿으며 끝납니다. coat는 t로 끝납니다. 사흘 동안 앓은 것이니 기침입니다.",
  },
  "a2-u5-l8-e2": {
    "Once a day, before meals": "three times a day, 하루 세 번입니다. before가 아니라 after meals, 식후입니다.",
    "Three tablets, before bed": "한 번에 먹는 양은 one tablet입니다. three는 횟수(three times a day)입니다.",
  },
  "a2-u5-l8-e4": {
    "See a doctor today.": "오늘이 아니라 If you still feel ill after three days, 사흘 뒤에도 아프면 가라는 말입니다.",
    "Don't see a doctor.": "you'd better see a doctor는 병원에 가라는 강한 조언입니다.",
  },
  "a2-u6-l3-e3": {
    "She has two leaves": "has to는 /hæstə/로 붙어서 '~해야 한다'입니다. to를 숫자 two로 들으면 leave가 명사처럼 들립니다.",
  },
  "a2-u6-l8-e2": {
    "Suits are required.": "don't have to는 '~할 필요가 없다'입니다. 꼭 입어야 한다는 말이 아닙니다.",
    "Jeans are not allowed.": "Most people wear jeans, 청바지를 입어도 됩니다.",
  },
  "a2-u6-l8-e4": {
    "Leave early whenever you want.": "have to ask your manager, 마음대로가 아니라 허락을 받아야 합니다.",
    "You can never leave early.": "허락(permission)을 받으면 일찍 갈 수 있습니다. 절대 안 된다는 말은 없었습니다.",
  },
  "a2-u7-l3-e2": {
    "Turn light": "right의 R은 혀를 어디에도 대지 않고, light의 L은 혀끝을 윗니 뒤에 댑니다. turn 뒤에는 방향 right가 옵니다.",
  },
  "a2-u7-l3-e3": {
    "The first street": "Not the first street라고 했습니다. 강하게 읽은 SECOND가 맞는 길입니다.",
  },
  "a2-u7-l8-e2": {
    "Turn left at the post office.": "left가 아니라 turn right, 오른쪽입니다.",
    "Go past the post office.": "지나치는 것은 go past입니다. at the post office, 우체국에서 돌아야 합니다.",
  },
  "a2-u7-l8-e4": {
    "Next to the bookshop": "옆은 next to입니다. opposite은 길 건너 '맞은편'입니다.",
    "Behind the bookshop": "뒤는 behind입니다. opposite은 길 건너 '맞은편'입니다.",
  },
  "a2-u8-l8-e2": {
    "The man was driving the red car.": "young man was crossing the road, 남자는 길을 건너고 있었습니다. 차는 다른 사람이 몰았습니다.",
    "The man was waiting at the bus stop.": "bus stop은 나오지 않았습니다. was crossing the road입니다.",
  },
  "a2-u8-l8-e3": {
    "The driver was careful.": "wasn't watching the road, 길을 보지 않았으니 조심한 것이 아닙니다.",
    "The driver was talking to a passenger.": "승객과 말한 것이 아니라 looking at his phone, 휴대폰을 보고 있었습니다.",
  },
  "a2-u8-l8-e5": {
    "The speaker called the police.": "police에 전화한 것은 another woman입니다. I called 뒤는 an ambulance입니다.",
    "Nobody called for help.": "I called an ambulance와 another woman called the police, 둘 다 전화했습니다.",
  },
  "a2-u9-l3-e4": {
    "photograph": "photograph는 사진이라는 물건이고 앞이 강합니다: PHOtograph. 사람은 phoTOgrapher로 둘째 음절이 강합니다.",
  },
  "a2-u9-l8-e2": {
    "She works in a factory.": "factory가 아니라 an online shop입니다. 고객 이메일에 답한다고 했습니다.",
    "She is a chef.": "요리사라는 말은 없었습니다. answer customer emails, 고객 응대 일입니다.",
  },
  "a2-u9-l8-e3": {
    "She designs websites at work every day.": "직업이 아니라 learning in the evenings, 저녁에 배우는 중입니다.",
    "She finished a web design course last year.": "끝낸 것이 아니라 At the moment, I'm learning, 지금 배우고 있습니다.",
  },
  "a2-u9-l8-e5": {
    "She refuses to work late.": "Do you mind …?에 Yes라고 했지만 바로 that's fine이라고 했으니 괜찮다는 뜻입니다.",
    "She never works late.": "I sometimes work late now too, 지금도 가끔 늦게까지 일합니다.",
  },
  "a2-u10-l3-e1": {
    "pen": "pan은 입을 크게 벌린 /æ/, pen은 덜 벌린 /e/입니다. 가스레인지(stove)에 올리니 프라이팬입니다.",
  },
  "a2-u10-l3-e2": {
    "bad": "bed는 입을 덜 벌린 /e/, bad는 크게 벌린 /æ/입니다. a new 뒤에는 명사 bed가 옵니다.",
  },
  "a2-u10-l8-e2": {
    "They have a lot of eggs.": "a few 앞에 Only가 붙으면 '몇 개밖에 없다'입니다. 그래서 한 판을 사자고 합니다.",
    "They have no eggs.": "a few는 '몇 개'라서 조금은 있습니다. 하나도 없으면 none입니다.",
  },
  "a2-u10-l8-e3": {
    "two bottles of milk and a packet of jam": "bottles가 아니라 cartons(종이갑), packet이 아니라 jar(유리병)입니다.",
    "a carton of milk and two jars of jam": "개수가 바뀌었습니다. 우유가 two cartons, 잼이 a jar입니다.",
  },
  "a2-u10-l8-e5": {
    "₩24,000": "숫자의 순서가 바뀌었습니다. forty-two thousand는 42,000입니다.",
    "₩402,000": "four hundred가 아니라 forty-two thousand, 42 뒤에 천이 붙습니다.",
  },
  "a2-u10-ex-e7": {
    "pen": "pan은 입을 크게 벌린 /æ/, pen은 덜 벌린 /e/입니다. 턱이 더 내려간 쪽이 pan입니다.",
  },
  "a2-u11-l3-e3": {
    "She is accepting.": "I'd love to 뒤의 but을 들어야 합니다. 토요일에 일한다고 했으니 거절입니다.",
  },
  "a2-u11-l8-e2": {
    "The party is at a restaurant.": "restaurant은 나오지 않았습니다. at our new place의 place는 '우리 집'입니다.",
    "The party is at the office.": "office는 나오지 않았습니다. at our new place의 place는 '우리 집'입니다.",
  },
  "a2-u11-l8-e3": {
    "He must bring food.": "don't need to는 '안 해도 된다'입니다. 음식을 꼭 가져오라는 말이 아닙니다.",
    "He must not bring anything.": "don't need to는 금지가 아닙니다. if you want, 원하면 음료를 가져와도 됩니다.",
  },
  "a2-u11-l8-e4": {
    "Jun declines.": "I'd love to! 뒤에 but이 없고 몇 시에 가면 되는지 물었으니 받아들인 것입니다.",
    "Jun isn't sure.": "망설이지 않았습니다. I'd love to! 하고 바로 시간을 물었습니다.",
  },
  "a2-u11-ex-e7": {
    "Accepting": "I'd love to 뒤에 but I'm afraid I'm busy가 왔습니다. 정중한 거절입니다.",
  },
  "a2-u12-l3-e4": {
    "The story is continuing.": "In the end는 이야기를 마무리하는 신호입니다. 이어 갈 때는 Then이나 After that을 씁니다.",
  },
  "a2-u12-l8-e2": {
    "He was late and forgot the address.": "잊은 것이 아니라 checked the address twice, 주소를 두 번 확인했습니다.",
    "He didn't wear a suit.": "put on my best suit, 가장 좋은 정장을 입었습니다.",
  },
  "a2-u12-l8-e3": {
    "He was wearing the wrong suit.": "suit가 아니라 two different shoes, 신발이 짝짝이였습니다.",
    "He went to the wrong office.": "different는 office가 아니라 shoes 앞에 있었습니다. 사무실은 맞게 갔습니다.",
  },
  "a2-u12-l8-e5": {
    "He didn't get the job.": "In the end, I got the job, 결국 합격했습니다.",
    "He is still waiting for an answer.": "My boss라고 했으니 이미 그 회사에서 일하고 있습니다.",
  },
  "a2-u13-l8-e2": {
    "She ate them last week.": "지난주가 아니라 when I was ten, 열 살 때입니다.",
    "She has never eaten them.": "I've eaten, 먹어 본 적이 있습니다. never가 없었습니다.",
  },
  "a2-u13-l8-e3": {
    "Her husband loves them.": "never tried them과 look scary, 무서워 보여서 먹어 본 적이 없습니다.",
    "Her husband ate them yesterday.": "yesterday가 아니라 never tried them, 한 번도 안 먹어 봤습니다.",
  },
  "a2-u13-l8-e5": {
    "He felt very cold.": "침대는 얼음이었지만 but I wasn't cold at all, 전혀 춥지 않았습니다.",
    "He has never been to Sweden.": "It was in Sweden three years ago, 3년 전에 스웨덴에 있었습니다.",
  },
  "a2-u13-ex-e7": {
    "She is in India now.": "has been to는 '다녀온 적이 있다'입니다. 지금 가 있으면 has gone to입니다.",
  },
  "a2-u14-l8-e2": {
    "The student looks calm.": "look nervous, 긴장해 보인다고 했습니다. Just relax도 차분하지 않으니 하는 말입니다.",
    "The student looks angry.": "angry가 아니라 nervous, 화난 것이 아니라 긴장했습니다.",
  },
  "a2-u14-l8-e3": {
    "The student turned well.": "Careful!과 too fast, 너무 빨리 돌았다는 지적입니다.",
    "The student didn't turn.": "You turned, 돌기는 했습니다. 문제는 too fast입니다.",
  },
  "a2-u14-l8-e5": {
    "The instructor is unhappy.": "Well done!과 really well은 칭찬입니다.",
    "The student parked badly.": "parked really well, 주차를 아주 잘했습니다.",
  },
  "a2-u14-ex-e7": {
    "complete": "completely는 끝에 -ly 소리가 붙습니다. 동사 answered를 꾸미므로 부사입니다.",
  },
  "a2-u15-l8-e2": {
    "The agent asks for a password.": "password는 나오지 않았습니다. Is it plugged in?, 전원이 꽂혀 있는지 물었습니다.",
    "The agent asks for the customer's address.": "address는 나오지 않았습니다. check the router, 공유기를 확인하라고 했습니다.",
  },
  "a2-u15-l8-e3": {
    "Buy a new router.": "사라는 말이 아닙니다. turn it off … turn it back on, 껐다가 다시 켜라는 말입니다.",
    "Call back tomorrow.": "기다리는 시간은 내일이 아니라 thirty seconds, 30초입니다.",
  },
  "a2-u15-l8-e5": {
    "The agent will change the password for the customer.": "바꾸는 사람은 상담원이 아니라 고객입니다. You can reset your password with it이라고 했습니다.",
    "The customer needs to visit the store.": "store는 나오지 않았습니다. I'll send you a link, 링크로 해결합니다.",
  },
  "a2-u16-l8-e2": {
    "Wait in your room.": "wait이 아니라 leave your room immediately, 바로 나가라고 했습니다.",
    "Call the front desk first.": "front desk는 나오지 않았습니다. immediately, 전화하지 말고 곧바로 나가야 합니다.",
  },
  "a2-u16-l8-e3": {
    "Use the elevator.": "elevator 앞에 Don't가 있었습니다. 계단(stairs)을 써야 합니다.",
    "Stay on your floor.": "머물라는 말이 아니라 go to the nearest emergency exit, 비상구로 가라고 했습니다.",
  },
  "a2-u16-l8-e5": {
    "You can go back in when you want.": "마음대로가 아닙니다. unless a firefighter tells you, 소방관이 말해 줄 때만 됩니다.",
    "You can never go back in.": "unless는 '~하지 않는 한'입니다. 소방관이 안전하다고 하면 들어갈 수 있습니다.",
  },
  "b1-u1-l3-e4": {
    "The speaker prefers coffee.": "강하게 읽은 TEA가 좋아하는 쪽입니다. coffee 앞에는 not이 있었습니다.",
  },
  "b1-u1-l8-e2": {
    "The speaker is against the idea.": "I'm all for it은 '대찬성'입니다. against라는 말은 없었습니다.",
    "The speaker has no opinion.": "I'm all for it으로 찬성하고 because로 이유까지 댔으니 의견이 분명합니다.",
  },
  "b1-u1-l8-e3": {
    "The second speaker agrees completely.": "I see your point는 예의로 인정한 말입니다. However 뒤의 can't afford it이 진짜 의견입니다.",
    "The second speaker changes the topic.": "화제를 바꾼 것이 아니라 However로 같은 주제에 반대했습니다.",
  },
  "b1-u1-l8-e5": {
    "The speaker is confused.": "exactly my point!는 '바로 그 말이에요!'라는 뜻입니다. 헷갈린다는 말이 아닙니다.",
    "The speaker disagrees.": "That's exactly my point!는 강한 동의입니다. 뒤에 같은 편의 이유를 더했습니다.",
  },
  "b1-u1-ex-e7": {
    "She was right about everything.": "강하게 읽은 SHE가 단서입니다. '그 사람은 아니다'라는 말이지 모든 것이 옳다는 말이 아닙니다.",
  },
  "b1-u2-l8-e2": {
    "The cafeteria will close.": "stop selling drinks, 닫는 것이 아니라 플라스틱병 음료 판매를 멈춥니다.",
    "Drinks will be free.": "free는 나오지 않았습니다. stop selling drinks in plastic bottles입니다.",
  },
  "b1-u2-l8-e3": {
    "Recycling bins will arrive next year.": "내년이 아니라 As soon as the new term starts, 새 학기가 시작하자마자입니다.",
    "Students must buy recycling bins.": "학생이 사는 것이 아니라 every classroom will have, 교실마다 놓입니다.",
  },
  "b1-u2-l8-e5": {
    "We should wait until next year.": "기다리자는 말과 반대로 Unless we act now, 지금 하지 않으면 안 된다고 했습니다.",
    "The school doesn't waste energy.": "keep wasting energy, 지금도 에너지를 낭비하고 있다는 말입니다.",
  },
  "b1-u3-l3-e4": {
    "I called the guy yesterday.": "쉼 앞까지가 '내가 어제 만난 남자'라는 주어입니다. 전화한 쪽은 그 남자이고 me가 받았습니다.",
  },
  "b1-u3-l8-e2": {
    "The machine was very small.": "filled a whole room, 방 하나를 가득 채울 만큼 컸습니다.",
    "The machine was built last year.": "built in 1946, 작년이 아니라 1946년에 만들었습니다.",
  },
  "b1-u3-l8-e3": {
    "She invented the first phone.": "phone은 나오지 않았습니다. ideas came 100 years too early, 생각이 시대를 앞섰다고 했습니다.",
    "Nobody remembers her.": "기억하지 못한다는 말은 없었습니다. 100 years too early가 핵심입니다.",
  },
  "b1-u3-l8-e5": {
    "Visitors may touch everything.": "don't touch, 만지지 말라는 안내입니다. 부정어를 놓치지 마세요.",
    "The glass is broken.": "유리가 깨진 것이 아니라 behind the glass, 유리 뒤의 물건 이야기입니다.",
  },
  "b1-u3-ex-e7": {
    "I thanked the woman.": "쉼 앞까지가 '내가 도와준 여자'라는 주어입니다. 고맙다고 한 쪽은 그 여자입니다.",
  },
  "b1-u4-l8-e2": {
    "The guest has visited three countries.": "three는 나라 수가 아니라 기간입니다. 나라는 forty-two countries입니다.",
    "The guest stopped travelling three years ago.": "for three years와 현재완료 I've been은 3년째 계속 여행 중이라는 뜻입니다.",
  },
  "b1-u4-l8-e3": {
    "It happened in Japan.": "Japan이 아니라 in Peru입니다.",
    "It hasn't happened yet.": "was와 got lost, 이미 겪은 일입니다.",
  },
  "b1-u4-l8-e5": {
    "The guest wants to stop travelling soon.": "not ready yet, 아직 멈출 마음이 없습니다.",
    "The guest has already settled down.": "settle down은 '정착하다'인데 언제 할 거냐는 질문이었고, 대답은 not ready yet입니다.",
  },
  "b1-u5-l8-e2": {
    "The beans are grown at the factory.": "공장에서 기르는 것이 아니라 imported from Ghana, 가나에서 들여옵니다. 여기서는 볶기만 합니다.",
    "The beans are exported to Ghana.": "im-은 '안으로'라서 수입, ex-는 '밖으로'라서 수출입니다. from Ghana이니 수입입니다.",
  },
  "b1-u5-l8-e3": {
    "The chocolate is eaten.": "먹는 것이 아니라 poured into moulds, 틀에 붓습니다.",
    "The chocolate is heated again.": "heated가 아니라 cooled, 식힙니다.",
  },
  "b1-u5-l8-e5": {
    "Workers pack the bars by hand.": "손이 아니라 packed by machines, 기계가 포장합니다.",
    "The bars are kept at the factory.": "sent to shops, 공장에 두지 않고 가게로 보냅니다.",
  },
  "b1-u6-l8-e2": {
    "Her father bought a boat once.": "bought가 아니라 would go out on his boat, 아침마다 배를 타고 나갔습니다.",
    "Her father hated the sea.": "싫어했다는 말은 없었습니다. 매일 해 뜨기 전에 바다로 나갔다고 했습니다.",
  },
  "b1-u6-l8-e3": {
    "They had a lot of lamps.": "didn't use to have electricity, 전기가 없어서 램프가 아니라 촛불로 읽었습니다.",
    "They never read books.": "we'd read by candlelight, 촛불 아래에서 책을 읽곤 했습니다.",
  },
  "b1-u6-l8-e5": {
    "She liked the noise from the start.": "took me years to get used to, 익숙해지는 데 몇 년이 걸렸으니 처음부터 좋아한 것이 아닙니다.",
    "She used to be noisy.": "used to be가 아니라 get used to the noise, 소음에 '익숙해지다'입니다.",
  },
  "b1-u7-l8-e2": {
    "Try hard to remember every word.": "외우려고 애쓰라는 말이 아닙니다. try writing them, 한번 써 보라는 방법입니다.",
    "Stop writing new words.": "stop은 나오지 않았습니다. try writing them in sentences, 문장으로 써 보라고 했습니다.",
  },
  "b1-u7-l8-e3": {
    "You should call a friend.": "전화하라는 말이 아니라 Put your phone in another room, 휴대폰을 치우라는 말입니다.",
    "Phones help you study.": "휴대폰이 없어야 much easier to concentrate라고 했으니 반대입니다.",
  },
  "b1-u7-l8-e5": {
    "Start a new language.": "새 언어를 시작하라는 말이 아니라 why you started learning, 시작한 이유를 떠올리라고 했습니다.",
    "Stop learning for a while.": "쉬라는 말은 없었습니다. think about why you started가 조언입니다.",
  },
  "b1-u8-l8-e2": {
    "The speaker is 100% sure.": "might be는 '~일지도 모른다'입니다. 확신한다면 must be나 definitely를 씁니다.",
    "The speaker thinks it's impossible.": "불가능하다면 can't be입니다. might be는 가능성을 열어 둔 말입니다.",
  },
  "b1-u8-l8-e3": {
    "It's probably a hospital.": "can't be는 '~일 리 없다'입니다. 병원이 아니라고 확신합니다.",
    "It might be a hospital.": "can't be를 might be로 들었습니다. '~일 리 없다'라는 강한 부정입니다.",
  },
  "b1-u8-l8-e5": {
    "They are probably in a restaurant.": "restaurant은 나오지 않았습니다. 생선 냄새와 갈매기 소리로 바다 근처라고 했습니다.",
    "They don't know where they are.": "definitely near the sea, 확실히 안다고 했습니다.",
  },
  "b1-u9-l8-e2": {
    "Sora said she would be late for dinner.": "늦는 것이 아닙니다. can't make it은 '갈 수 없다'입니다.",
    "Sora asked where the dinner was.": "장소를 묻지 않았습니다. I'm sorry, but I can't make it, 못 간다는 말입니다.",
  },
  "b1-u9-l8-e3": {
    "The office said my appointment was cancelled.": "cancelled가 아니라 to change your appointment, 예약을 바꾸려고 전화해 달라는 말입니다.",
    "The office told me to come today.": "오늘 오라는 말은 없었습니다. Please call us back이 부탁입니다.",
  },
  "b1-u9-l8-e5": {
    "Dad asked where the station was.": "station은 데리러 갈 장소입니다. 물은 것은 Do you want me to pick you up?입니다.",
    "Dad said he was at the station.": "아빠가 역에 있다는 말이 아닙니다. 역으로 데리러 갈지 물었습니다.",
  },
  "b1-u10-l8-e2": {
    "He would always keep the money.": "keep it은 큰 슈퍼마켓일 때뿐입니다. But if 뒤에서 작은 가게라면 돌려준다고 했습니다.",
    "He would always give it back.": "돌려주는 것은 작은 가게일 때뿐입니다. 큰 슈퍼마켓이면 keep it이라고 했습니다.",
  },
  "b1-u10-l8-e3": {
    "She agrees with him completely.": "Really?와 anyway, 큰 가게라도 돌려줘야 한다며 다른 의견을 냈습니다.",
    "She would keep the money too.": "I'd give it back, 자기라면 돌려준다고 했습니다.",
  },
  "b1-u10-l8-e5": {
    "He would tell his friend immediately.": "straight away 앞에 wouldn't가 있었습니다. 바로 말하지 않습니다.",
    "He would do nothing.": "I'd talk to the partner first, 가만히 있지 않고 상대에게 먼저 말합니다.",
  },
  "b1-u11-l8-e2": {
    "He has just finished his job.": "finished가 아니라 I've been working, 작년 봄부터 지금까지 일하고 있습니다.",
    "He doesn't work.": "working at a startup, 스타트업에서 일합니다.",
  },
  "b1-u11-l8-e3": {
    "She is asking when he will start yoga.": "When will이 아니라 How long have you been doing, 이미 하고 있는 기간을 물었습니다.",
    "She is asking where he does yoga.": "Where가 아니라 How long, 장소가 아니라 기간을 물었습니다.",
  },
  "b1-u11-l8-e5": {
    "She wants to run faster.": "달리기의 catch up(따라잡다)이 아니라 '밀린 이야기를 나누다'입니다. 뒤에 저녁 약속이 나옵니다.",
    "She's too busy to meet.": "Are you free for dinner?, 만나자고 하는 말입니다.",
  },
  "b1-u12-l8-e2": {
    "Breakfast starts at 10:30.": "until은 '~까지'입니다. 10시 30분은 시작이 아니라 끝나는 시각입니다.",
    "Breakfast is in the room.": "방이 아니라 in the restaurant on the second floor, 2층 식당입니다.",
  },
  "b1-u12-l8-e3": {
    "The guest wants a bigger suitcase.": "큰 가방을 원하는 것이 아니라 left my suitcase here, 맡겨도 되는지 물었습니다.",
    "The guest wants to check out early.": "일찍이 아니라 after I check out, 체크아웃한 뒤의 이야기입니다.",
  },
  "b1-u12-l8-e5": {
    "The guest is complaining about the food.": "불평이 아니라 recommend a good seafood restaurant, 추천을 부탁했습니다.",
    "The guest wants to cook seafood.": "cook은 나오지 않았습니다. 해산물 '식당'을 추천해 달라고 했습니다.",
  },
  "b1-u13-l3-e3": {
    "2:30": "half past three는 3시에서 30분 지난 때입니다. 한국어의 '3시 반'과 같습니다.",
    "3:15": "3:15은 quarter past three입니다. half는 30분입니다.",
  },
  "b1-u13-l3-e4": {
    "the thirtieth": "thirteenth는 뒤가 강합니다: thirTEENTH(13일). 30일은 앞이 강한 THIRtieth입니다.",
  },
  "b1-u13-l8-e2": {
    "The meeting is cancelled forever.": "cancelled가 아니라 postponed, 미뤄졌을 뿐입니다.",
    "The meeting is now earlier.": "postponed는 '뒤로 미루다'입니다. 앞당기는 것은 brought forward입니다.",
  },
  "b1-u13-l8-e3": {
    "30th at 2:13": "숫자 두 개가 바뀌었습니다. 날짜가 the thirteenth(13일), 시각이 two thirty입니다.",
    "13th at 3:30": "3시 반은 half past three나 three thirty입니다. two thirty는 2시 반입니다.",
  },
  "b1-u13-l8-e5": {
    "Tom will visit the client today.": "visit이 아니라 confirm by email, 이메일로 확인합니다.",
    "The meeting is on the thirteenth.": "let's suggest the fourteenth, 13일 대신 14일 오전을 제안합니다.",
  },
  "b1-u13-ex-e7": {
    "50 March": "3월에 50일은 없습니다. 날짜 the fifteenth는 뒤가 강한 fifTEENTH, 15일입니다.",
    "5 March": "5일은 한 음절 the fifth입니다. 중간의 -teen- 소리를 놓쳤습니다.",
  },
  "b1-u14-l8-e2": {
    "Both kitchens are small.": "cramped(비좁은)는 the second one의 부엌에만 한 말입니다.",
    "The second flat is bigger.": "spacious(넓은)는 The first one, 첫 번째 집을 말합니다.",
  },
  "b1-u14-l8-e3": {
    "They disagree about the first area.": "Neither do I는 '나도 안 좋아해'라는 동의입니다.",
    "They both like the first area.": "don't like에 Neither do I로 답했으니 둘 다 싫어합니다.",
  },
  "b1-u14-l8-e5": {
    "They choose the first flat.": "let's take the second one, 두 번째 집으로 정했습니다.",
    "They decide not to move.": "이사하기로 하고 보증금(deposit)을 깎아 보자고 했습니다.",
  },
  "b1-u15-l8-e2": {
    "Marco will go to the gym tomorrow.": "내일이 아니라 on my way back from the gym, 헬스장에서 오는 길에 삽니다.",
    "Marco doesn't want to buy any.": "I'll pick some up은 '사 올게'입니다. 깜빡했다고 사과까지 했습니다.",
  },
  "b1-u15-l8-e3": {
    "The speaker wants to learn the drums.": "배우고 싶다는 말이 아니라 can't put up with it, 더는 못 참겠다는 불평입니다.",
    "The speaker likes the neighbour.": "can't put up with it any more, 이웃이 좋다는 말과 반대입니다.",
  },
  "b1-u15-l8-e5": {
    "They will tidy up together.": "함께가 아니라 it's your turn, 이번 주는 마르코 차례입니다.",
    "The living room is already clean.": "your turn to tidy up, 이제 치워야 하니 아직 깨끗하지 않습니다.",
  },
  "b1-u16-l8-e2": {
    "She travelled a lot as a young woman.": "I wish I had travelled more는 많이 못 다녔다는 후회입니다.",
    "She has never been abroad.": "only … for the first time at sixty, 예순 살에 처음으로 외국에 갔습니다.",
  },
  "b1-u16-l8-e3": {
    "Her brother visited Brazil on holiday.": "휴가가 아니라 emigrated, 이민을 갔습니다. 20년 동안 만나지 못했습니다.",
    "Her brother came to Korea from Brazil.": "방향이 반대입니다. emigrated to Brazil, 브라질로 떠났습니다.",
  },
  "b1-u16-l8-e5": {
    "Stay in one place all your life.": "Don't be afraid of change, 변화를 두려워하지 말라는 말과 반대입니다.",
    "Be careful and avoid risks.": "위험을 피하라는 말이 아니라 Take every opportunity, 기회를 다 잡으라고 했습니다.",
  },
  "b2-u1-l8-e2": {
    "The engine was broken.": "engine은 나오지 않았습니다. forgotten to fill up the tank, 기름을 넣지 않았습니다.",
    "They had a flat tyre.": "타이어 이야기가 아닙니다. fill up the tank는 기름을 가득 넣는다는 말입니다.",
  },
  "b2-u1-l8-e3": {
    "They found help immediately.": "바로가 아니라 been walking for nearly two hours, 거의 두 시간을 걸었습니다.",
    "They walked during the morning.": "it was getting dark, 아침이 아니라 해가 지고 있었습니다.",
  },
  "b2-u1-l8-e5": {
    "They never spoke to the farmer again.": "still send him a card every Christmas, 지금도 해마다 카드를 보냅니다.",
    "They were angry about the trip.": "화난 것이 아니라 the best night of the whole trip, 최고의 밤이었습니다.",
  },
  "b2-u2-l8-e2": {
    "She bought the flat and got rich.": "If I had bought it은 사지 않았다는 가정입니다. 부자가 되지도 못했습니다.",
    "She sold the flat in 2005.": "could have bought는 '살 수도 있었는데 안 샀다'입니다. 판 적이 없습니다.",
  },
  "b2-u2-l8-e3": {
    "Her father gave her a loan.": "아버지가 빌려준 것이 아니라 should have taken out a loan, 대출을 받았어야 했다고 말했습니다.",
    "She took out a big loan.": "too scared of debt, 빚이 무서워 대출을 받지 않았습니다.",
  },
  "b2-u2-l8-e5": {
    "She is unhappy with her job.": "a job I love, 좋아하는 일을 한다고 했습니다.",
    "She regrets having a family.": "a family I adore, 아주 사랑하는 가족이라고 했습니다.",
  },
  "b2-u3-l8-e2": {
    "200 people were injured.": "200명은 injured가 아니라 evacuated, 대피한 사람입니다.",
    "200 buildings were destroyed.": "two hundred는 건물이 아니라 people의 수입니다.",
  },
  "b2-u3-l8-e3": {
    "Many people were seriously hurt.": "Many가 아니라 nobody, 크게 다친 사람은 없습니다.",
    "The spokesperson was hurt.": "대변인(spokesperson)은 소식을 전한 사람입니다. 다친 사람이 아닙니다.",
  },
  "b2-u3-l8-e5": {
    "The owner inspected the kitchen himself.": "had the kitchen inspected는 '점검을 맡겼다'입니다. 직접 한 것이 아닙니다.",
    "The kitchen had never been checked.": "inspected only a month ago, 겨우 한 달 전에 점검을 받았습니다.",
  },
  "b2-u4-l8-e2": {
    "Cities are closer to the sun than villages.": "태양과의 거리는 나오지 않았습니다. due to 뒤의 concrete and asphalt가 원인입니다.",
    "Cities get more sunshine than the countryside.": "햇빛의 양은 비교하지 않았습니다. 낮에 열을 흡수했다가 밤에 내놓는 재료 때문입니다.",
  },
  "b2-u4-l8-e3": {
    "Trees make cities warmer.": "help to cool the air, 나무는 공기를 식힙니다. 반대입니다.",
    "Cities have more plants than the countryside.": "more가 아니라 fewer trees and plants, 도시에 더 적습니다.",
  },
  "b2-u4-l8-e5": {
    "Car parks are cooler than parks.": "Whereas가 둘을 대비합니다. 시원한 쪽은 공원, 더 뜨거운 쪽은 주차장입니다.",
    "Parks and car parks have the same temperature.": "several degrees hotter, 몇 도 차이가 난다고 했습니다.",
  },
  "b2-u4-ex-e7": {
    "The course is cheap, so students like it.": "cheap이 아니라 expensive입니다. Nevertheless는 '그런데도'라는 뜻입니다.",
    "Students say the course is too expensive.": "비싼 것은 사실이지만 학생들은 worth the money, 그만한 값을 한다고 말합니다.",
  },
  "b2-u5-l8-e2": {
    "She thinks office work will disappear completely.": "자동화되는 것은 routine tasks, 반복 업무입니다. 사무 일이 모두 사라진다는 말이 아닙니다.",
    "She thinks computers will become less important.": "컴퓨터가 덜 중요해진다는 말은 없었습니다. 업무가 자동화된다고 했습니다.",
  },
  "b2-u5-l8-e3": {
    "Every job will disappear.": "every job will disappear 앞에 I'm not saying이 있었습니다.",
    "Nobody will need to work.": "New types of work will emerge, 새로운 일이 생긴다고 했습니다.",
  },
  "b2-u5-l8-e5": {
    "Privacy decisions were made a long time ago.": "오래전이 아니라 we're about to make, 곧 결정한다고 했습니다.",
    "Privacy is not important.": "very important choices about privacy, 아주 중요하다고 했습니다.",
  },
  "b2-u6-l3-e4": {
    "He didn't take the money; he borrowed it.": "강하게 읽은 말은 took이 아니라 HE입니다. '다른 사람일 수 있다'는 뜻입니다.",
    "I didn't say anything.": "강조한 말이 say가 아니라 HE입니다. 말은 했지만 '그 사람'이라고 하지 않았습니다.",
  },
  "b2-u6-l8-e2": {
    "The speaker thinks zoos are perfect.": "Admittedly는 한발 인정하는 말입니다. But 뒤에서 우리에 가둘 이유가 되느냐며 반대합니다.",
    "The speaker says zoos have never helped any species.": "Admittedly, some zoos have helped, 도움이 된 적이 있다고 인정했습니다.",
  },
  "b2-u6-l8-e3": {
    "The second speaker completely agrees.": "I see your point 뒤에 but I'm not convinced가 왔습니다. 동의하지 않습니다.",
    "The second speaker wants to close zoos.": "Without zoos, 동물원이 없으면 코끼리를 못 본다며 동물원 편을 들었습니다.",
  },
  "b2-u6-l8-e5": {
    "The speaker thinks all zoos should close.": "It's not the zoos that are the problem, 동물원 자체가 문제는 아니라고 했습니다.",
    "The speaker thinks zoos are run perfectly.": "the way some of them are run, 일부의 운영 방식이 문제라고 했습니다.",
  },
  "b2-u6-ex-e7": {
    "The speaker wants to cancel the trip.": "강하게 읽은 CANCEL 앞에 didn't say가 있었습니다. 원하는 것은 POSTPONE입니다.",
    "The speaker didn't say anything about the trip.": "I said we should POSTPONE it, 미루자고 분명히 말했습니다.",
  },
  "b2-u7-l3-e4": {
    "30%": "thirteen은 뒤가 길고 강하며 n으로 끝납니다: thirTEEN. 30은 앞이 강한 THIRty입니다.",
  },
  "b2-u7-l8-e2": {
    "The thesis statement should be the first sentence of the essay.": "not at the beginning, 처음이 아니라고 했습니다. 서론의 끝에 둡니다.",
    "The thesis statement goes in the conclusion.": "conclusion이 아니라 the end of the introduction, 서론의 마지막입니다.",
  },
  "b2-u7-l8-e3": {
    "Repeat important nouns as often as possible.": "Try not to repeat, 되풀이하지 말라고 했습니다.",
    "Never use the word 'this'.": "this를 쓰지 말라는 것이 아니라 'this' plus a summary noun, this 뒤에 명사를 붙이라고 했습니다.",
  },
  "b2-u7-l8-e5": {
    "You should never read your essay aloud.": "When you read your essay aloud, 소리 내어 읽으라는 조언입니다.",
    "Full stops are not important.": "pause at every full stop, 마침표마다 쉬라고 했으니 중요합니다.",
  },
  "b2-u7-ex-e7": {
    "14%": "forty는 앞이 강하고 짧게 끝납니다: FORty. 14는 끝을 길게 끌어 fourTEEN입니다.",
  },
  "b2-u8-l8-e2": {
    "The parts have already arrived.": "will arrive three days late, 아직 오지 않았고 사흘 늦습니다.",
    "The supplier has cancelled the order.": "cancelled가 아니라 setback(차질)이 생겨 늦어집니다.",
  },
  "b2-u8-l8-e3": {
    "The speaker wants to cancel the order.": "취소가 아니라 split the order into two deliveries, 두 번에 나누자고 했습니다.",
    "The speaker wants a bigger order.": "bigger는 나오지 않았습니다. split은 '나누다'입니다.",
  },
  "b2-u8-l8-e5": {
    "The speaker ended a relationship.": "break up은 '헤어지다'도 되지만, 통화 중에는 '소리가 끊기다'입니다. 다시 말해 달라고 했습니다.",
    "The speaker broke something.": "물건을 깨뜨린 것이 아니라 you broke up, 상대의 목소리가 끊겼습니다.",
  },
  "b2-u9-l8-e2": {
    "She went to university.": "Had I gone은 가지 않았다는 가정입니다. chose an apprenticeship instead라고 했습니다.",
    "She regrets doing an apprenticeship.": "후회가 아닙니다. 대학에 갔으면 지금 큰 빚이 있을 거라며 다행으로 여깁니다.",
  },
  "b2-u9-l8-e3": {
    "Freelancing is always difficult.": "It's great, 좋다고 했습니다. as long as 뒤의 단골이 조건입니다.",
    "He stopped freelancing five years ago.": "went freelance five years ago, 5년 전은 그만둔 때가 아니라 시작한 때입니다.",
  },
  "b2-u9-l8-e5": {
    "You should always play it safe.": "안전하게 가라는 말과 반대로 Follow your heart라고 했습니다.",
    "You'll never wonder about the past.": "otherwise you'll always wonder, 마음을 따르지 않으면 늘 궁금할 거라고 했습니다.",
  },
  "b2-u9-ex-e7": {
    "If I would leave earlier, I had been there by now.": "앞의 I'd는 뒤에 left가 와서 I had, 뒤의 I'd는 뒤에 be가 와서 I would입니다.",
  },
  "b2-u10-l8-e2": {
    "The algorithm shows you many different opinions.": "다양한 의견이 아니라 things you already agree with, 이미 동의하는 것만 보여 줍니다.",
    "Echo chambers only exist on television.": "텔레비전이 아니라 algorithm, 온라인에서 생긴다고 했습니다.",
  },
  "b2-u10-l8-e3": {
    "The council has closed three libraries.": "제목의 to부정사는 앞으로의 일입니다. to close는 '닫을 예정'입니다.",
    "Three libraries closed the council.": "주어는 Council입니다. 의회가 도서관을 닫습니다.",
  },
  "b2-u10-l8-e5": {
    "Share angry stories as quickly as possible.": "빨리 퍼뜨리라는 말과 반대로 wait before you share it이라고 했습니다.",
    "Never read the news.": "읽지 말라는 말이 아니라 check whether other sources are reporting it, 다른 출처를 확인하라고 했습니다.",
  },
  "b2-u11-l8-e2": {
    "The detective believes the suspect.": "can't have been at home, 집에 있었을 리 없다고 했으니 믿지 않습니다.",
    "The neighbour saw the suspect at home.": "your car wasn't there, 이웃은 차가 없었다고 했습니다.",
  },
  "b2-u11-l8-e3": {
    "The witness saw a car door close.": "본(saw) 것이 아니라 heard, 소리만 들었습니다. might have been이라 확실하지도 않습니다.",
    "The witness heard nothing.": "heard a loud bang, 큰 소리를 들었습니다.",
  },
  "b2-u11-l8-e5": {
    "Detective Han checked the footage carefully.": "should have checked는 '확인했어야 했는데 안 했다'입니다.",
    "The camera was broken.": "카메라가 고장 났다는 말은 없었습니다. 영상을 확인하지 않은 것이 문제입니다.",
  },
  "b2-u12-l3-e5": {
    "She went home and then finished the report.": "Having finished가 먼저 일어난 일입니다. 끝내고 나서 집에 갔습니다.",
    "She didn't finish the report.": "Having finished는 '끝내고 나서'입니다. 부정어가 없었습니다.",
  },
  "b2-u12-l8-e2": {
    "The woman on the right is holding a bird.": "right가 아니라 on the left, 왼쪽입니다.",
    "A bird is sitting on the woman's head.": "머리 위가 아니라 in her hands, 손에 들고 있습니다.",
  },
  "b2-u12-l8-e3": {
    "The painting was found and then hidden.": "Having been hidden이 먼저입니다. 숨겨져 있다가 다시 발견되었습니다.",
    "The painting was painted in 1998.": "1998년은 그린 해가 아니라 rediscovered, 다시 발견된 해입니다.",
  },
  "b2-u12-l8-e5": {
    "Go into the gift shop and wait.": "들어가 기다리는 것이 아니라 passing the gift shop, 지나쳐 가라고 했습니다.",
    "Go back to the entrance.": "entrance는 나오지 않았습니다. through the door on your right, 오른쪽 문으로 나아갑니다.",
  },
  "b2-u12-ex-e7": {
    "The farmer lost his map.": "Having lost의 주인은 쉼표 뒤의 주어 the hiker입니다. 농부는 길을 가르쳐 준 사람입니다.",
    "The hiker found a map.": "found가 아니라 lost, 지도를 잃어버렸습니다.",
  },
  "b2-u13-l8-e2": {
    "Management convinced the mediator to leave.": "설득한 쪽은 the mediator이고 설득된 쪽이 them입니다. leave라는 말도 없었습니다.",
    "The union rejected the mediator.": "거절했다는 말은 없었습니다. 중재자가 다시 보도록 설득해 주었습니다.",
  },
  "b2-u13-l8-e3": {
    "The union said management was exaggerating.": "방향이 반대입니다. They accused us, 경영진이 우리(노조)를 탓했습니다.",
    "Nobody mentioned any figures.": "we showed them the figures, 수치를 보여 주었습니다.",
  },
  "b2-u13-l8-e5": {
    "Working hours were reduced immediately.": "바로 줄인 것이 아니라 promised to review … next year, 내년에 검토하겠다고 약속했습니다.",
    "The union promised to work longer.": "약속한 쪽은 노조가 아니라 They(경영진)입니다.",
  },
  "b2-u14-l8-e2": {
    "The caller wants to call her mother more.": "I'd rather she didn't call은 덜 전화했으면 한다는 말입니다. 내가 더 걸고 싶다는 뜻이 아닙니다.",
    "The caller's mother never calls.": "call me every Saturday morning, 토요일마다 전화합니다.",
  },
  "b2-u14-l8-e3": {
    "The host thinks the caller should ignore her mother.": "무시하라는 말이 아니라 you'd better tell her how you feel, 솔직히 말하라고 했습니다.",
    "The host is angry with the caller.": "you'd better는 여기서 화가 아니라 조언입니다. 안 그러면 계속할 거라고 설명합니다.",
  },
  "b2-u14-l8-e5": {
    "He found a bargain.": "bargain이 아니라 spent half his salary, 월급의 반을 썼습니다.",
    "He saved half his salary.": "saved가 아니라 spent, 모은 것이 아니라 썼습니다.",
  },
  "b2-u15-l8-e2": {
    "The speaker lived on a very long street.": "길이 긴 것이 아니라 so unfit that, 체력이 약해서 끝까지 못 달렸습니다.",
    "The speaker never ran.": "When I started running, 달리기를 시작했습니다.",
  },
  "b2-u15-l8-e3": {
    "It was easy and boring.": "utterly exhausting은 '완전히 지치는'입니다. 쉽고 지루하다는 말과 반대입니다.",
    "The speaker didn't finish.": "crossing the finish line, 결승선을 통과했습니다.",
  },
  "b2-u15-l8-e5": {
    "Wait until you feel completely ready.": "wait 앞에 don't가 있었습니다. 준비될 때까지 기다리지 말라고 했습니다.",
    "Train for five hours every day.": "five hours가 아니라 only five minutes, 5분이라도 하라고 했습니다.",
  },
  "b2-u16-l3-e3": {
    "The speaker is refusing to discuss the date.": "거절이 아니라 I was wondering if we could, 의논할 수 있는지 정중히 부탁했습니다.",
    "The speaker is angry about the date.": "I was wondering과 possibly는 화가 아니라 조심스러움을 나타냅니다.",
  },
  "b2-u16-l8-e1": {
    "The offer is £24,000 a year.": "숫자의 순서가 바뀌었습니다. forty-two thousand는 42,000입니다.",
    "The offer is £42,000 a month.": "a month가 아니라 a year, 1년 연봉입니다.",
  },
  "b2-u16-l8-e3": {
    "The candidate will get £46,000 immediately.": "바로가 아니라 can't go that high right now, 지금은 그만큼 줄 수 없다고 했습니다.",
    "There will be no salary review.": "could review your salary after six months, 여섯 달 뒤에 검토할 수 있다고 했습니다.",
  },
  "b2-u16-l8-e4": {
    "The candidate wants to work from home every day.": "every day가 아니라 one day a week, 일주일에 하루입니다.",
    "The candidate refuses the job.": "거절이 아니라 I'd be happy to accept, 조건이 맞으면 받아들이겠다고 했습니다.",
  },
  "b2-u16-ex-e7": {
    "The speaker is happily agreeing.": "might be a little difficult는 비즈니스 영어에서 '안 됩니다'를 부드럽게 말한 것입니다.",
    "The speaker is asking a question.": "질문이 아니라 a little difficult for us, 어렵다는 완곡한 거절입니다.",
  },
  "c1-u1-l8-e2": {
    "The team succeeded quickly.": "fifteen years of failed experiments, 15년이나 실패한 끝에 성공했습니다.",
    "The team stopped after fifteen experiments.": "fifteen은 실험 횟수가 아니라 기간(years)이고, 멈추지 않고 결과를 얻었습니다.",
  },
  "c1-u1-l8-e3": {
    "Nobody believed in the project.": "nobody else는 동료를 뺀 나머지입니다. 동료들은 믿어 주었습니다.",
    "Her colleagues left the project.": "떠난 것이 아니라 support me와 believed in this project, 지지하고 믿어 주었습니다.",
  },
  "c1-u1-l8-e5": {
    "She forgot to thank her family.": "잊은 것이 아니라 cannot find the words, 말로 다 할 수 없이 고맙다는 뜻입니다.",
    "Her family did not help her.": "So grateful am I to my family, 가족에게 무척 고마워합니다.",
  },
  "c1-u2-l3-e3": {
    "The client cancelled the meeting.": "client 앞에는 not이 있었습니다. It was 뒤의 the manager가 취소했습니다.",
    "Nobody cancelled the meeting.": "who cancelled the meeting, 취소한 사람은 있습니다. 관리자입니다.",
  },
  "c1-u2-l8-e1": {
    "The speaker suggested Tuesday.": "Tuesday 앞에는 not이 있었습니다. It was 뒤의 Thursday가 제안한 요일입니다.",
    "The speaker didn't suggest a day.": "It was Thursday that I suggested, 목요일을 제안했습니다.",
  },
  "c1-u2-l8-e3": {
    "The speaker ignored the message.": "무시한 것이 아니라 went to my spam folder, 스팸함으로 가서 못 봤습니다.",
    "The speaker was on holiday.": "휴가는 나오지 않았습니다. The reason … was that 뒤가 이유입니다.",
  },
  "c1-u2-l8-e4": {
    "The speaker wants a new job.": "job은 나오지 않았습니다. copy me in은 이메일 참조에 넣어 달라는 말입니다.",
    "The speaker is very angry.": "All I'm asking is that은 '제 부탁은 이것뿐'이라는 차분한 요청입니다.",
  },
  "c1-u2-ex-e7": {
    "The location was the problem.": "강하게 읽은 것은 PRICE이고 the location 앞에는 not이 있었습니다.",
    "Nothing was a problem.": "put me off는 '마음이 떠나게 하다'입니다. 가격이 문제였습니다.",
  },
  "c1-u3-l3-e3": {
    "The data completely support the view.": "To some extent는 '어느 정도'입니다. 완전히 뒷받침한다는 말보다 약합니다.",
    "The data do not support the view.": "not은 없었습니다. support this view, 어느 정도는 뒷받침합니다.",
  },
  "c1-u3-l8-e1": {
    "Remote work always improves productivity.": "always가 아니라 may well과 for some kinds of tasks로 범위를 좁혔습니다.",
    "Remote work never helps.": "may well improve, 효과가 있을 가능성이 크다고 했습니다.",
  },
  "c1-u3-l8-e3": {
    "Panellist B strongly agrees with A.": "I'd be somewhat more cautious는 A보다 조심스럽다, 곧 선뜻 동의하지 않는다는 말입니다.",
    "Panellist B has no opinion.": "의견이 분명합니다. 연구가 짧고 직원의 말에 기댄다고 비판했습니다.",
  },
  "c1-u3-l8-e5": {
    "The panellists completely disagree.": "you both agree, 어느 정도 의견이 같다고 정리했습니다.",
    "The panellists agree on everything.": "to some extent, '어느 정도'만 같습니다. 모든 점이 같다는 말이 아닙니다.",
  },
  "c1-u3-ex-e7": {
    "It fully explains the gap.": "might와 to some extent가 단정을 피합니다. '어느 정도 설명할 수도 있다'입니다.",
    "It does not explain the gap.": "not은 없었습니다. '어느 정도 설명할 수도 있다'입니다.",
  },
  "c1-u4-l8-e1": {
    "'Strong rain' is correct.": "strong rain 앞에는 never가 있었습니다. rain은 heavy와 짝입니다.",
    "Both are equally natural.": "둘 다 된다는 말이 아닙니다. never 'strong rain'이라고 했습니다.",
  },
  "c1-u4-l8-e3": {
    "'Skinny' is always a compliment.": "칭찬인 것은 slim입니다. skinny는 it might not be, 칭찬이 아닐 수 있습니다.",
    "They mean exactly the same.": "뜻은 비슷해도 느낌이 다르다고 했습니다. slim은 칭찬, skinny는 아닐 수 있습니다.",
  },
  "c1-u4-l8-e5": {
    "Use 'make' with 'conclusion'.": "make는 학습자의 실수로 나왔습니다. but 뒤의 draw나 reach가 맞습니다.",
    "Use 'do' with 'conclusion'.": "do는 나오지 않았습니다. conclusion은 draw나 reach와 씁니다.",
  },
  "c1-u5-l8-e1": {
    "Change the meaning but keep the words.": "반대입니다. 바꾸는 것은 words와 structure, 지키는 것은 original meaning입니다.",
    "Only change a few words.": "both the words and the structure, 구조까지 바꿔야 합니다.",
  },
  "c1-u5-l8-e3": {
    "'I' is never allowed.": "Not necessarily는 '꼭 그렇지는 않다'입니다. 분야에 따라 써도 됩니다.",
    "Students should use 'I feel' often.": "avoid phrases like 'I feel', 근거 없이 쓰지 말라고 했습니다.",
  },
  "c1-u5-l8-e5": {
    "Most plagiarism is deliberate cheating.": "isn't deliberate, 대부분은 일부러 한 것이 아니라고 했습니다.",
    "Taking notes causes no problems.": "take notes carelessly, 부주의한 메모가 바로 원인입니다.",
  },
  "c1-u6-l3-e3": {
    "The speaker asks and answers without any pause.": "질문과 Not one more 사이에 뚜렷한 쉼이 있었습니다. 듣는 사람이 답을 생각하게 합니다.",
    "The speaker pauses in the middle of 'children'.": "단어 중간이 아니라 질문이 끝난 뒤에 쉬었습니다.",
  },
  "c1-u6-l8-e1": {
    "It presents statistics.": "숫자가 없었습니다. 저녁을 굶는 어머니의 모습으로 감정에 호소합니다.",
    "It describes the speaker's qualifications.": "말하는 사람의 경력은 나오지 않았습니다. 저녁을 굶는 어머니의 모습으로 감정에 호소합니다.",
  },
  "c1-u6-l8-e3": {
    "It asks for a very large donation.": "Just ten pounds, 큰돈이 아니라 '단돈 10파운드'라고 작게 느끼게 합니다.",
    "It complains about the government.": "정부는 나오지 않았습니다. 10파운드로 무엇이 되는지 보여 줍니다.",
  },
  "c1-u6-l8-e5": {
    "The speaker says there is plenty of food.": "shelves are almost empty, 선반이 거의 비었습니다.",
    "The speaker asks people to wait until spring.": "don't wait until tomorrow, 내일까지도 기다리지 말라고 했습니다.",
  },
  "c1-u6-ex-e7": {
    "The speaker pauses after 'only'.": "only 뒤는 이어서 읽었습니다. 쉼은 success와 fear 사이에 있었습니다.",
    "The speaker does not pause.": "success 뒤에 긴 쉼이 있었습니다. 그래서 fear가 더 크게 들립니다.",
  },
  "c1-u7-l3-e3": {
    "O-VER | THE | MOON (three separate words)": "관용어는 한 덩어리로 붙여 읽습니다. 단어마다 끊지 않습니다.",
    "OVER the moon (stress on over)": "관용어의 강세는 보통 마지막 내용어에 옵니다: over the MOON.",
  },
  "c1-u7-l8-e1": {
    "Mia is angry with her friend.": "on edge는 화난 것이 아니라 '초조한'입니다. 내일 시험이 이유입니다.",
    "Mia passed her driving test.": "I've got my driving test tomorrow, 시험은 내일이라 아직 보지 않았습니다.",
  },
  "c1-u7-l8-e3": {
    "Tom is happy with his flatmate.": "fed up with는 '~에 질린'입니다. 좋아한다는 말과 반대입니다.",
    "Tom enjoys washing up.": "설거지를 안 하는 쪽은 룸메이트입니다. 톰은 그래서 화가 났습니다.",
  },
  "c1-u7-l8-e4": {
    "Tom has never spoken to him.": "Time and again!은 '몇 번이고'입니다. 여러 번 말했습니다.",
    "Tom is physically ill.": "sick and tired of는 병이 아니라 '진저리가 나는'입니다.",
  },
  "c1-u7-ex-e7": {
    "Ben is excited.": "down in the dumps는 '우울한'입니다. 밴드에 못 들어갔으니 신날 일이 아닙니다.",
    "Ben is tired from rehearsals.": "didn't get into the band, 밴드에 못 들어갔으니 연습해서 지친 것이 아닙니다.",
  },
  "c1-u8-l3-e6": {
    "Mr Collins will call back immediately.": "다시 전화한다는 말은 없었습니다. Would you like to leave a message?, 메시지를 남길지 물었습니다.",
    "Mr Collins has left the company.": "회사를 떠난 것이 아니라 in a meeting at the moment, 지금 회의 중입니다.",
  },
  "c1-u8-l8-e1": {
    "She is calling about a holiday request.": "holiday는 나오지 않았습니다. regarding your application for, 지원 건입니다.",
    "She is calling to complain.": "불평이 아니라 regarding your application for the team leader position, 지원 건입니다.",
  },
  "c1-u8-l8-e3": {
    "Bring a reference letter only.": "추천서는 나오지 않았습니다. photo identification과 copies of their qualifications입니다.",
    "Bring nothing.": "are asked to bring, 가져오라고 두 가지를 말했습니다.",
  },
  "c1-u8-l8-e5": {
    "The interview cannot be changed.": "so that we can rearrange, 시간을 바꿀 수 있다고 했습니다.",
    "Call back on Thursday.": "Thursday가 아니라 by Monday, 월요일까지입니다.",
  },
  "c1-u8-ex-e7": {
    "The speaker is very angry.": "화난 말투가 아닙니다. I'm afraid, seems to, slight로 세 번이나 부드럽게 말했습니다.",
    "The speaker agrees the date was correct.": "misunderstanding about the delivery date, 날짜에 착오가 있었다고 했습니다.",
  },
  "c1-u9-l3-e3": {
    "'Mind you' is a command to pay attention.": "주의하라는 명령이 아닙니다. Mind you는 '그렇긴 해도'라며 다른 면을 덧붙입니다.",
    "'Mind you' is unstressed and means 'because'.": "따로 떼어 또렷하게 읽었고, '왜냐하면'이 아니라 '그렇긴 해도'라는 뜻입니다.",
  },
  "c1-u9-l8-e1": {
    "Hana hated the concert.": "amazing과 incredible, 아주 좋았다고 했습니다. 아쉬운 것은 소리뿐입니다.",
    "Hana didn't go to the concert.": "소리와 분위기를 직접 평가했으니 공연에 갔습니다.",
  },
  "c1-u9-l8-e3": {
    "Hana agrees with Ben.": "Actually, no는 상대의 말을 부드럽게 바로잡는 표현입니다.",
    "Hana is unsure of the day.": "I double-checked, 두 번 확인했다고 했으니 확실합니다.",
  },
  "c1-u9-l8-e4": {
    "Ben definitely won't go.": "Mind you 뒤에서 마음이 바뀝니다. 샘을 오래 못 봐서 갈 수도 있다는 말입니다.",
    "Ben saw Sam yesterday.": "haven't seen Sam for ages, 오랫동안 못 만났습니다.",
  },
  "c1-u9-ex-e7": {
    "The speaker is returning after a digression.": "본론으로 돌아올 때는 Anyway를 씁니다. Speaking of는 나온 이야기에 이어 새 화제를 꺼냅니다.",
    "The speaker is concluding the meeting.": "끝내는 말이 아니라 휴가 이야기를 새로 시작하는 질문입니다.",
  },
  "c1-u10-l3-e3": {
    "The speaker is genuinely pleased.": "기차가 세 번째 취소된 상황입니다. wonderful을 낮고 평평하게 읽으면 반어입니다.",
    "The speaker is asking a question.": "끝을 올리지 않았고 의문문도 아닙니다. 상황과 반대되는 말로 불평했습니다.",
  },
  "c1-u10-l3-e6": {
    "The speaker is annoyed.": "억양이 크게 오르내리고 따뜻합니다. 비꼴 때는 느리고 평평합니다.",
    "The speaker is bored.": "지루한 말투는 평평합니다. 높낮이가 크고 따뜻하니 진심으로 기뻐하는 것입니다.",
  },
  "c1-u10-l8-e1": {
    "The host criticises the writing style.": "beautifully written은 칭찬입니다.",
    "The host hasn't read the book.": "읽지 않았다면 문체를 평가할 수 없습니다. beautifully written이라고 했습니다.",
  },
  "c1-u10-l8-e3": {
    "Early rising definitely caused her success.": "correlation doesn't mean causation, 함께 있다고 원인은 아니라며 의심합니다.",
    "The author wakes up late.": "waking up at five a.m., 저자는 일찍 일어납니다.",
  },
  "c1-u10-l8-e5": {
    "The host sincerely agrees.": "느리고 평평한 말투와 끝의 Obviously가 반어임을 알려 줍니다.",
    "The host is asking a real question.": "끝을 올리지 않았고 답을 기다리지도 않습니다. 비꼬는 말입니다.",
  },
  "c1-u10-ex-e7": {
    "The speaker is delighted.": "프린터가 again 고장 났는데 brilliant라고 평평하게 말했으니 반어입니다.",
    "The speaker fixed the printer.": "fixed가 아니라 broken again, 또 고장 났습니다.",
  },
  "c1-u11-l3-e3": {
    "reCORD both times": "a new 뒤의 record는 명사라서 앞을 강하게 REcord로 읽습니다.",
    "REcord both times": "will 뒤의 record는 동사라서 뒤를 강하게 reCORD로 읽습니다.",
  },
  "c1-u11-l8-e1": {
    "Inflation rose to 2.4%.": "rose가 아니라 fell to, 내려가서 2.4%가 되었습니다.",
    "Inflation was 3%.": "three는 비율이 아니라 in three years, 3년 만에 가장 낮다는 말입니다.",
  },
  "c1-u11-l8-e3": {
    "Both exports and imports fell.": "수출은 increased, 늘었습니다. 줄어든 것은 while 뒤의 수입입니다.",
    "Imports went up 8%.": "8%는 수출입니다. 수입은 a slight decrease, 조금 줄었습니다.",
  },
  "c1-u11-l8-e5": {
    "The government now has a surplus.": "surplus(흑자)가 아니라 deficit(적자)입니다.",
    "The budget problem is solved.": "still faces, 나아졌지만 문제가 아직 남아 있습니다.",
  },
  "c1-u11-ex-e7": {
    "OBject both times": "We 뒤의 object는 '반대하다'라는 동사라서 뒤를 강하게 obJECT로 읽습니다.",
    "obJECT both times": "The main 뒤의 object는 '목적'이라는 명사라서 앞을 강하게 OBject로 읽습니다.",
  },
  "c1-u12-l3-e6": {
    "What can you do about it?": "Whatcha는 What are you가 줄어든 소리이고 gonna는 going to입니다. can은 없었습니다.",
    "Watch out, do it!": "Whatcha는 Watch가 아니라 What are you입니다. 뒤에 gonna do(하려고)가 이어집니다.",
  },
  "c1-u12-l8-e1": {
    "B doesn't want coffee.": "Please는 Yes, please를 줄인 말입니다. 커피를 달라는 뜻입니다.",
    "B wants sugar but no milk.": "no는 sugar 앞에 있습니다. 우유는 넣고 설탕은 뺍니다.",
  },
  "c1-u12-l8-e3": {
    "Sara is definitely coming.": "I doubt it은 '아닐 것 같다'입니다. might도 확실하지 않다는 말입니다.",
    "Sara has no exam.": "she's got an exam, 시험이 있어서 못 올 것 같다고 했습니다.",
  },
  "c1-u12-l8-e5": {
    "B is angry with A.": "Fair enough는 '그럴 만하네'라며 받아들이는 말입니다.",
    "B didn't use the car.": "You brought it back with no petrol, 차를 빌려 쓰고 기름 없이 돌려주었습니다.",
  },
  "c1-u12-ex-e7": {
    "Lend me anything you need.": "Lemme는 Lend me가 아니라 Let me가 줄어든 소리입니다.",
    "Leave me if you need anything.": "Lemme는 Leave me가 아니라 Let me가 줄어든 소리입니다. 뒤에 know가 이어집니다.",
  },
  "c1-u13-l3-e3": {
    "Pauses: I have only one sister.": "쉼 없이 이어 읽었습니다. 자매가 한 명뿐이라면 My sister, who …처럼 앞뒤로 쉽니다.",
    "The speaker has no sister.": "My sister라고 했으니 자매가 있습니다. 쉼이 없으니 여럿 가운데 런던에 사는 사람입니다.",
  },
  "c1-u13-l8-e1": {
    "The scheme ended in March.": "ended가 아니라 starts in March, 3월에 시작합니다.",
    "Only some schemes start in March.": "which 앞뒤로 쉬었으니 덧붙인 설명입니다. 제도는 하나이고 3월에 시작합니다.",
  },
  "c1-u13-l8-e3": {
    "All applicants must be over 35.": "All … over가 아니라 most … under thirty-five, 대부분 35세 미만입니다.",
    "Applicants don't need to live in the area.": "must have lived in the area for two years, 2년 이상 살았어야 합니다.",
  },
  "c1-u13-l8-e5": {
    "Critics think the scheme is too small.": "small이 아니라 too much, 비용이 너무 많다고 했습니다.",
    "The scheme is free.": "will cost two billion pounds, 20억 파운드가 듭니다.",
  },
  "c1-u13-ex-e7": {
    "Only some employees got a bonus.": "쉼표처럼 앞뒤로 쉬었으니 직원 전체에 대한 덧붙임입니다. 일부만 뜻하려면 쉬지 않습니다.",
    "Nobody worked overtime.": "who had worked overtime, 초과 근무를 했다고 했습니다.",
  },
  "c1-u14-l3-e3": {
    "14,000": "forty는 앞이 강하고 짧게 끝납니다: FORty. 14는 끝을 길게 끌어 fourTEEN입니다.",
    "4,000": "four 뒤에 -ty가 더 있었습니다. forty thousand는 40,000입니다.",
  },
  "c1-u14-l8-e1": {
    "The speaker starts by apologising.": "사과하는 말이 없습니다. 눈을 감고 떠올려 보라고 한 뒤 질문했습니다.",
    "The speaker starts with a list of statistics.": "숫자가 없습니다. picture the street과 질문으로 청중을 끌어들입니다.",
  },
  "c1-u14-l8-e3": {
    "It rose for twenty years, then fell.": "순서가 반대입니다. fell이 먼저이고 and then rose가 나중입니다.",
    "It stayed the same for twenty years.": "fell steadily, 20년 동안 꾸준히 줄었습니다.",
  },
  "c1-u14-l8-e5": {
    "The speaker wants people to take trees home.": "take away는 여기서 '가져가다'가 아니라 '기억해 두다'입니다.",
    "The speaker is counting trees.": "counts는 '세다'가 아니라 '중요하다'입니다.",
  },
  "c1-u14-ex-e7": {
    "17": "seventy는 앞이 강하고 짧게 끝납니다: SEventy. 17은 끝을 길게 끌어 sevenTEEN입니다.",
    "7": "seven 뒤에 -ty가 더 있었습니다. 70명입니다.",
  },
  "c1-u15-l3-e3": {
    "Attendance is optional.": "essential은 '꼭 필요한'입니다. optional(선택인)과 반대입니다.",
    "Only some staff should attend.": "some이 아니라 all staff, 모든 직원입니다.",
  },
  "c1-u15-l8-e1": {
    "The dividend should be doubled.": "doubled가 아니라 held at last year's level, 작년 수준으로 유지합니다.",
    "The dividend should be cancelled.": "cancelled가 아니라 held, 그대로 유지하자고 했습니다.",
  },
  "c1-u15-l8-e3": {
    "The strong pound increased profits.": "Were it not for는 '~이 없었다면'입니다. 파운드 강세가 없었다면 이익이 더 컸을 것입니다.",
    "The pound had no effect.": "would have been higher, 파운드 강세 탓에 이익이 줄었습니다.",
  },
  "c1-u15-l8-e5": {
    "The regulator has already rejected the deal.": "If … were to는 가정입니다. 아직 거절하지 않았습니다.",
    "The deal is certain to be approved.": "거절될 경우를 대비하고 있으니 승인이 확실한 것은 아닙니다.",
  },
  "c1-u15-ex-e7": {
    "Some harassment is acceptable.": "not tolerate any form, 어떤 형태도 용납하지 않습니다.",
    "The company has no policy.": "will not tolerate라고 회사의 방침을 분명히 밝혔습니다.",
  },
  "c1-u16-l3-e3": {
    "The speaker is asking a question.": "끝을 올리지 않고 내렸습니다. 확신에 찬 평서문입니다.",
    "The speaker is joking.": "농담이 아니라 I'm confident라고 끝을 내려 단호하게 말했습니다.",
  },
  "c1-u16-l8-e1": {
    "The speaker fully agrees with a May launch.": "I take your point 뒤에 but I'm not entirely convinced가 왔습니다. 선뜻 동의하지 않습니다.",
    "The speaker wants to launch earlier.": "더 일찍이 아니라 5월에도 준비가 될지 걱정합니다.",
  },
  "c1-u16-l8-e3": {
    "The speaker is against any testing.": "Wouldn't로 시작하지만 부정이 아니라 '~하는 게 낫지 않을까요?'라는 제안입니다.",
    "The speaker is asking for a bigger budget.": "bigger budget이 아니라 a smaller group, 작은 집단으로 먼저 시험하자고 했습니다.",
  },
  "c1-u16-l8-e5": {
    "A full launch in April.": "4월에 하는 것은 full launch가 아니라 pilot, 시험 운영입니다.",
    "No decision until next year.": "a final decision in June, 올해 6월에 결정합니다.",
  },
  "c1-u16-ex-e7": {
    "A question": "끝을 내렸으니 질문이 아니라 자신 있는 평서문입니다.",
    "An apology": "sorry 같은 말이 없습니다. 적임자라고 자신 있게 말했습니다.",
  },
  "c2-u1-l3-e3": {
    "Excitement": "sorry to hear that은 안 좋은 소식을 들었을 때의 위로입니다. 신난 것이 아닙니다.",
    "Anger": "화난 것이 아니라 so sorry, 낮고 부드럽게 위로했습니다.",
  },
  "c2-u1-l8-e1": {
    "She is speaking to a close friend.": "친한 친구에게는 Mr Davies나 I'm afraid를 쓰지 않습니다. 격식을 갖춘 말입니다.",
    "She is speaking to a child.": "보고서가 늦는다고 Mr Davies에게 알리는 말이니 아이가 아니라 상사입니다.",
  },
  "c2-u1-l8-e3": {
    "A message to a family member": "Thank you for calling과 How may I help you?는 가족이 아니라 고객에게 하는 정해진 인사입니다.",
    "An angry complaint": "불평하는 쪽이 아니라 도와주겠다고 맞이하는 쪽입니다.",
  },
  "c2-u1-l8-e5": {
    "Formal, to a client": "Mum, yeah?, can't talk now처럼 주어를 뺀 말은 매우 편한 말투입니다.",
    "Neutral, to a colleague": "Mum이라고 불렀으니 동료가 아니라 가족입니다.",
  },
  "c2-u1-ex-e7": {
    "The speaker is genuinely excited.": "평평한 말투와 Another meeting(또 회의)이 단서입니다. 신난다는 말이 반어입니다.",
    "The speaker is frightened.": "무서워한다는 단서가 없습니다. How exciting을 평평하게 읽어 비꼬았습니다.",
  },
  "c2-u2-l3-e3": {
    "The speaker is very confident.": "강하게 읽은 MIGHT는 '될 수도 있지만 글쎄'라는 의심입니다.",
    "The speaker refuses to try.": "안 하겠다는 말이 아니라 될지 의심스럽다는 말입니다.",
  },
  "c2-u2-l8-e1": {
    "A crash is certain.": "wouldn't expect a crash, 폭락은 예상하지 않는다고 했습니다.",
    "Prices will definitely rise.": "rise가 아니라 may well fall, 내릴 가능성이 크다고 했습니다.",
  },
  "c2-u2-l8-e3": {
    "A ban will happen soon.": "remote possibility는 '희박한 가능성'입니다.",
    "A ban has already happened.": "아직 일어나지 않았습니다. at this stage, 지금으로서는 희박하다고 했습니다.",
  },
  "c2-u2-l8-e5": {
    "The expert is sure it will happen.": "강하게 읽은 COULD와 I wouldn't bet on it이 의심을 나타냅니다.",
    "The expert is going to bet money.": "wouldn't bet on it은 진짜 내기가 아니라 '그럴 것 같지 않다'입니다.",
  },
  "c2-u2-ex-e7": {
    "The speaker is guessing it was mentioned.": "추측이 아닙니다. MIGHT have를 강하게 말하면 '좀 말해 주지 그랬어'라는 핀잔입니다.",
    "The speaker is pleased.": "기쁜 것이 아니라 미리 말하지 않았다고 핀잔을 줍니다.",
  },
  "c2-u3-l3-e3": {
    "You were less lovely than the summer.": "less가 아니라 more lovely입니다. art는 옛말로 are입니다.",
    "The weather is very hot.": "temperate는 여기서 날씨가 아니라 '온화한' 사람의 성품입니다. Thou는 '당신'입니다.",
  },
  "c2-u3-l8-e1": {
    "The house is cheerful and busy.": "alone과 windows dark, 밝고 북적이는 곳이 아닙니다.",
    "The scene takes place on a sunny beach.": "beach는 나오지 않았습니다. at the end of the lane, 골목 끝의 어두운 집입니다.",
  },
  "c2-u3-l8-e3": {
    "The narrator is speaking directly to the reader.": "독자에게 말하는 you가 없습니다. So he was not coming back은 그녀의 생각입니다.",
    "Two characters are having a conversation.": "대화하는 사람이 없습니다. 혼자 하는 생각을 서술자의 말로 옮겼습니다.",
  },
  "c2-u3-l8-e5": {
    "He spoke loudly to break the spell.": "did not dare speak, 말하지 못했습니다. lest는 '~할까 봐'입니다.",
    "He did not know the words.": "말을 몰라서가 아니라 lest the spell be broken, 분위기가 깨질까 봐서입니다.",
  },
  "c2-u3-ex-e7": {
    "Summer is ending soon.": "eternal과 shall not fade, 끝나지 않는다는 뜻입니다.",
    "Your summer holiday is over.": "summer는 휴가가 아니라 아름다움의 비유입니다.",
  },
  "c2-u4-l3-e3": {
    "The speaker strongly opposes the idea.": "I support the idea, 반대하지는 않습니다. 다만 강한 PRINCIPLE이 단서를 답니다.",
    "The speaker supports the idea without any doubts.": "강하게 읽은 In PRINCIPLE은 '원칙적으로는'이라며 뒤에 걱정이 있음을 알립니다.",
  },
  "c2-u4-l8-e1": {
    "They will eliminate all accidents immediately.": "eliminate all이 아니라 reduce이고, once the technology matures라는 조건도 있습니다.",
    "They will increase accidents.": "increase가 아니라 reduce accidents, 사고를 줄입니다.",
  },
  "c2-u4-l8-e3": {
    "Everyone wants a utilitarian car.": "Would anyone buy it?은 '아무도 안 살 것이다'를 뜻하는 수사 의문문입니다.",
    "Pedestrians should buy the cars.": "보행자가 사야 한다는 말은 없었습니다. 승객을 희생하는 차를 누가 사겠느냐고 물었습니다.",
  },
  "c2-u4-l8-e5": {
    "The speaker thinks all drivers are careless.": "강하게 읽은 ALL 앞에 didn't say가 있었습니다. 말한 것은 MANY입니다.",
    "The speaker is talking about one driver.": "한 사람이 아니라 MANY, 많은 운전자입니다.",
  },
  "c2-u4-ex-e7": {
    "The results are extremely positive.": "강하게 읽은 SOMEWHAT은 '조금은'이라며 기대를 낮춥니다.",
    "The results are terrible.": "encouraging은 고무적이라는 좋은 말입니다. 정도가 약할 뿐입니다.",
  },
  "c2-u5-l3-e3": {
    "A serious complaint to a landlord": "상자를 열러 밖에 나간다는 것은 있을 수 없는 과장입니다. 진지한 항의가 아닙니다.",
    "A description of a pizza shop": "피자는 집이 작다는 것을 우습게 보여 주는 소재일 뿐입니다.",
  },
  "c2-u5-l8-e1": {
    "The heating was fixed quickly.": "soon이라고 한 것이 2019년이니 몇 년째 고치지 않았습니다.",
    "The comedian loves the landlord.": "집주인을 좋아하는 것이 아니라 약속을 안 지킨다고 비꼽니다.",
  },
  "c2-u5-l8-e3": {
    "She didn't hear the answer.": "못 들은 것이 아니라 slowly 다시 물었습니다. 커피는 밥이 아니라는 뜻입니다.",
    "She wanted a coffee too.": "커피를 달라는 말이 아니라 제대로 먹었는지 다시 물은 것입니다.",
  },
  "c2-u5-l8-e5": {
    "The comedian thinks rocks are comfortable.": "비를 맞으며 바위에서 자는 것이 relaxing일 수 없으니 반어입니다.",
    "The comedian is giving camping advice.": "조언이 아니라 캠핑의 불편함을 반대로 말한 농담입니다.",
  },
  "c2-u5-ex-e7": {
    "The speaker is delighted.": "Another가 '또'라는 짜증을 드러냅니다. Oh good은 반어입니다.",
    "The speaker is confused about email.": "헷갈린다는 말은 없습니다. '급함' 메일이 또 왔다며 비꼽니다.",
  },
  "c2-u6-l3-e3": {
    "Blood test": "test가 아니라 pressure, 혈압입니다. 앞 단어 BLOOD를 강하게 읽습니다.",
    "Heart rate": "heart rate는 심박수입니다. 들은 말은 blood pressure, 혈압입니다.",
  },
  "c2-u6-l8-e1": {
    "Acute pain is always worse than chronic pain.": "더 아프다는 비교는 없었습니다. acute는 '급성', chronic은 '만성'입니다.",
    "Chronic pain comes on suddenly.": "갑자기 오는 것은 acute입니다. chronic은 석 달 넘게 이어집니다.",
  },
  "c2-u6-l8-e3": {
    "MRI is a type of medicine.": "약이 아니라 magnetic resonance imaging, 영상 촬영입니다.",
    "MRI shows only bones.": "뼈가 아니라 soft tissue, 연한 조직을 자세히 봅니다.",
  },
  "c2-u6-l8-e5": {
    "Most patients will not survive.": "prognosis … very encouraging, 대부분 경과가 좋을 것이라고 했습니다.",
    "There is a guaranteed cure.": "I can't promise a cure, 완치를 약속할 수는 없다고 했습니다.",
  },
  "c2-u6-ex-e6": {
    "Risk management": "management가 아니라 assessment, 위험 '관리'가 아니라 '평가'입니다.",
    "Blood pressure": "blood pressure는 혈압입니다. 들은 말은 risk assessment입니다.",
  },
  "c2-u7-l8-e1": {
    "What did you want tonight?": "Whaddaya는 What did you가 아니라 What do you이고, wanna do의 do도 있었습니다.",
    "Where do you want to go tonight?": "Whaddaya는 Where가 아니라 What do you가 줄어든 소리입니다.",
  },
  "c2-u7-l8-e3": {
    "They will meet at exactly eight at a new place.": "-ish는 '~쯤'이라 정각이 아니고, usual place는 늘 가던 곳입니다.",
    "They will meet eight people.": "eightish는 사람 수가 아니라 '8시쯤'이라는 시각입니다.",
  },
  "c2-u7-l8-e5": {
    "B didn't hear because of noise.": "You've what?은 못 들어서가 아니라 놀라서 되묻는 말입니다. Seriously?가 단서입니다.",
    "B is angry with A.": "화난 것이 아니라 놀란 것입니다. '뭘 했다고? 정말?'이라고 확인합니다.",
  },
  "c2-u8-l3-e3": {
    "The sentence has no verbs.": "sells, said, sees라는 동사가 있습니다. 문제는 s 소리가 너무 많이 이어지는 것입니다.",
    "The sentence is in the passive.": "be + 과거분사가 없으니 능동태입니다. 문제는 s 소리가 너무 많이 이어지는 것입니다.",
  },
  "c2-u8-l8-e1": {
    "The first paragraph is always the best.": "가장 먼저 지우는(cut) 부분이라고 했으니 좋다는 말과 반대입니다.",
    "Writers should write longer introductions.": "길게 쓰라는 말이 아니라 첫 단락은 몸풀기라 지운다고 했습니다.",
  },
  "c2-u8-l8-e3": {
    "Reading aloud is only for poets.": "시인만이 아니라 I always tell writers, 글 쓰는 사람 모두에게 하는 조언입니다.",
    "You should never read your own work.": "read their work aloud, 자기 글을 소리 내어 읽으라고 했습니다.",
  },
  "c2-u8-l8-e5": {
    "Easy phrases are always the best.": "be suspicious, 쉽게 떠오른 표현은 의심하라고 했습니다.",
    "Writers should avoid all common words.": "흔한 단어를 다 피하라는 말이 아니라 너무 쉽게 떠오른 '표현'을 의심하라고 했습니다.",
  },
  "c2-u8-ex-e6": {
    "The speaker made a grammar mistake.": "실수가 아니라 일부러 짧게 끊었습니다. 긴 문장 뒤의 두 단어가 긴장을 만듭니다.",
    "The speaker prepared for nothing.": "prepared for every possible problem, 하나만 빼고 모두 대비했습니다.",
  },
  "c2-u9-l3-e3": {
    "All three words rhyme with 'cat' everywhere.": "북부 영어에서는 cat과 비슷하지만 남부에서는 길게 /ɑː/로 읽습니다. 어디서나 같지 않습니다.",
    "These words are pronounced the same in every accent.": "bath의 모음은 영국 남부와 북부가 다릅니다. 모든 억양에서 같지 않습니다.",
  },
  "c2-u9-l8-e1": {
    "Americans never pronounce 'r'.": "the 'r' after a vowel is pronounced, 미국에서는 대부분 r을 발음합니다.",
    "Only British accents pronounce 'r'.": "반대입니다. 모음 뒤의 r을 또렷이 내는 것은 American accents라고 했습니다.",
  },
  "c2-u9-l8-e3": {
    "Australians only ask questions.": "질문만 하는 것이 아니라 statements의 끝을 올려 질문처럼 들린다고 했습니다.",
    "Australian English has no intonation.": "억양이 없는 것이 아니라 a rising tone, 끝을 올린다고 했습니다.",
  },
  "c2-u9-l8-e5": {
    "Learners must copy a London accent exactly.": "원어민처럼 들리는 것보다 clarity matters far more, 분명함이 중요하다고 했습니다.",
    "Accents make communication impossible.": "억양 때문에 소통이 안 된다는 말은 없었습니다. 분명하게 말하면 된다고 했습니다.",
  },
  "c2-u9-ex-e6": {
    "Northern and southern English accents are identical.": "while로 둘을 대비했습니다. 북부는 math, 남부는 barth처럼 다릅니다.",
    "Only Americans say 'bath'.": "미국이 아니라 northern England와 the south를 비교했습니다.",
  },
  "c2-u10-l3-e3": {
    "The speaker is asking a question.": "의문문 어순도 올리는 억양도 없습니다. did not과 came here to를 맞세웠습니다.",
    "The speaker is apologising.": "사과하는 말이 없습니다. complain과 change를 강하게 읽어 대비했습니다.",
  },
  "c2-u10-l8-e1": {
    "Education is now finished.": "end of your education 앞에 not이 있었습니다. 이제 시작(beginning)이라고 했습니다.",
    "The speaker is leaving the university.": "말하는 사람이 떠난다는 말이 아니라 your education, 졸업생에게 하는 말입니다.",
  },
  "c2-u10-l8-e3": {
    "Count your money carefully.": "돈을 세라는 말이 아닙니다. by the life you live, 어떻게 사는지로 재라고 했습니다.",
    "Possessions are the most important thing.": "Don't measure your life by what you have, 가진 것으로 재지 말라고 했으니 반대입니다.",
  },
  "c2-u10-l8-e5": {
    "Their choices are unimportant.": "remembered long after you are gone, 세상을 떠난 뒤에도 기억된다고 했으니 중요합니다.",
    "They should not make any choices.": "선택하지 말라는 말은 없었습니다. 앞으로의 선택이 오래 남는다고 했습니다.",
  },
  "c2-u10-ex-e6": {
    "The speaker is unsure.": "We will not을 세 번 되풀이하고 끝을 내렸습니다. 망설임이 아니라 결의입니다.",
    "The speaker is asking a question.": "의문문 어순도 올리는 억양도 없습니다. 세 문장 모두 단호하게 내렸습니다.",
  },
  "c2-u11-l8-e1": {
    "A blend is a type of drink.": "blend에 '섞은 차'라는 뜻도 있지만, 여기서는 두 단어의 일부를 합쳐 만든 말입니다.",
    "Brunch is a clipped form of 'breakfast'.": "clipping은 한 단어를 자른 것입니다. brunch에는 the end of lunch도 들어 있습니다.",
  },
  "c2-u11-l8-e3": {
    "Shakespeare never used conversion.": "never가 아니라 all the time, 셰익스피어는 늘 명사를 동사로 바꾸었습니다.",
    "Conversion is a new invention.": "new가 아니라 a very old habit, 아주 오래된 습관이라고 했습니다.",
  },
  "c2-u11-l8-e5": {
    "Every new word goes into the dictionary.": "every가 아니라 Only the useful ones, 쓸모 있는 말만 사전에 오릅니다.",
    "Dictionaries create new words.": "사전이 만드는 것이 아니라 살아남은 말이 사전에 '도달한다'(reach)고 했습니다.",
  },
  "c2-u11-ex-e6": {
    "She sent too many messages.": "didn't reply to any, 메시지를 하나도 보내지 않았습니다.",
    "She is afraid of ghosts.": "유령을 무서워한다는 말이 아닙니다. 유령처럼 갑자기 연락을 끊었다는 ghost입니다.",
  },
  "c2-u12-l3-e3": {
    "A house painted green (green HOUSE)": "강세가 앞의 GREEN에 있으면 '온실'이라는 한 단어입니다. '초록색 집'은 HOUSE도 강하게 읽습니다.",
    "A garden shed": "창고는 shed입니다. 토마토를 기르는 GREENhouse는 유리로 된 온실입니다.",
  },
  "c2-u12-l8-e1": {
    "They misunderstood the place.": "장소 station은 둘 다 알고 있었습니다. 엇갈린 것은 six가 아침인지 저녁인지입니다.",
    "Both arrived at the same time.": "I thought you meant six in the morning, 서로 다른 때를 생각했으니 함께 도착하지 않았습니다.",
  },
  "c2-u12-l8-e3": {
    "Nobody has finished.": "not everyone은 '모두는 아니다'입니다. 두 명만 남았으니 나머지는 끝냈습니다.",
    "Everyone has finished.": "not everyone, 두 명이 아직 쓰고 있습니다.",
  },
  "c2-u12-l8-e5": {
    "B didn't hear the names.": "이름은 들었습니다. Sam or Alex?라고 둘 중 누구인지 물었습니다.",
    "B doesn't know Sam.": "샘을 모르는 것이 아니라 he가 누구를 가리키는지 알 수 없었습니다.",
  },
  "c2-u12-ex-e6": {
    "The sentence has only one possible meaning.": "she를 강조하면 '다른 사람', stole을 강조하면 '훔친 것은 아니다'처럼 뜻이 여러 가지입니다.",
    "The speaker is asking a question.": "의문문이 아니라 부정문입니다. 어느 단어를 강조하는지에 따라 뜻이 달라집니다.",
  },
  "c2-u13-l3-e3": {
    "Come and go whenever you like.": "오가라는 허락이 아닙니다. 쉽게 얻은 것은 쉽게 나간다는 속담입니다.",
    "Travel is easy.": "여행 이야기가 아닙니다. come은 '얻다', go는 '잃다'를 뜻합니다.",
  },
  "c2-u13-l8-e1": {
    "The weather was cloudy.": "날씨가 아니라 Every cloud has a silver lining의 앞부분입니다. 나쁜 일에도 좋은 면이 있다는 말입니다.",
    "He missed his wedding.": "놓친 것은 비행기이고, 그 덕분에 my future wife를 만났습니다.",
  },
  "c2-u13-l8-e3": {
    "B wants to buy chickens.": "닭을 사는 것이 아니라 don't count your chickens before they hatch의 앞부분입니다.",
    "B is congratulating A.": "축하가 아니라 Don't로 시작하는 경고입니다. 아직 결과가 나오지 않았습니다.",
  },
  "c2-u13-l8-e5": {
    "Proverbs are always in the past tense.": "past가 아니라 simple present, 현재 시제를 쓴다고 했습니다.",
    "Proverbs never use verbs.": "flies, talks, repeats라는 동사를 예로 들었습니다.",
  },
  "c2-u13-ex-e6": {
    "Someone has lost their glasses.": "안경을 잃었다는 말이 아닙니다. '눈에서 멀어지면 마음에서도 멀어진다'는 속담입니다.",
    "Someone is mentally ill.": "out of mind는 병이 아니라 '생각나지 않는'입니다. 안 보이면 잊는다는 속담입니다.",
  },
  "c2-u14-l3-e3": {
    "vi-TA-min (stress on the second syllable)": "둘째 음절은 약하게 지나갑니다. 첫 음절 VI를 길고 강하게 읽습니다.",
    "vi-ta-MIN (stress on the last syllable)": "한국어 '비타민'은 끝까지 고르게 읽지만, 영어는 첫 음절 VI만 강합니다.",
  },
  "c2-u14-l8-e1": {
    "Both happen after the speaker finishes.": "simultaneous는 almost the same time, 말하는 사람과 거의 동시에 합니다.",
    "Consecutive interpreting uses a booth.": "booth를 쓰는 것은 simultaneous입니다. consecutive는 말이 멈춘 뒤 메모를 보고 합니다.",
  },
  "c2-u14-l8-e3": {
    "Korean has no verbs.": "동사가 없는 것이 아니라 it comes at the end, 문장 끝에 온다고 했습니다.",
    "The interpreter always knows the verb first.": "I sometimes have to wait, or predict, 동사를 미리 알 수 없어 기다리거나 짐작합니다.",
  },
  "c2-u14-l8-e5": {
    "She always translates jokes word for word.": "always가 아닙니다. 영어로 통하지 않는 농담은 웃어 달라고 부탁합니다.",
    "She never interprets jokes.": "never가 아니라 a joke that won't work일 때만 I sometimes 그렇게 한다고 했습니다.",
  },
  "c2-u14-ex-e6": {
    "HO-tel (stress on the first syllable)": "한국어 '호텔'의 느낌으로 앞을 강하게 읽지 않습니다. 뒤가 강한 ho-TEL입니다.",
    "ho-te-ru (three syllables)": "끝의 l 뒤에 모음을 붙이지 않습니다. 두 음절 ho-TEL입니다.",
  },
  "c2-u15-l3-e3": {
    "50%": "fifty 앞에는 not이 있었습니다. 맞는 수는 끝이 길고 강한 fifTEEN입니다.",
    "51%": "숫자의 순서가 바뀌었습니다. fifteen은 15입니다.",
  },
  "c2-u15-l8-e1": {
    "The speaker agrees completely with earlier studies.": "however로 뒤집었습니다. 자기 자료는 나이에 따라 다르다(varies)고 보여 줍니다.",
    "The speaker has no data.": "Our data … demonstrates, 자기 자료를 근거로 들었습니다.",
  },
  "c2-u15-l8-e3": {
    "The findings have been confirmed in many countries.": "Has anyone managed …?에 Not yet, 아직 아무도 재현하지 못했습니다.",
    "The speaker refuses to answer.": "거절하지 않고 Not yet이라고 답하며 중요한 질문이라고 했습니다.",
  },
  "c2-u15-l8-e5": {
    "The speaker rejects the criticism.": "That's a fair point는 '맞는 지적입니다'라는 인정입니다.",
    "The audience member praises the study.": "With respect는 칭찬이 아니라 반대 의견을 정중히 꺼내는 말입니다.",
  },
  "c2-u15-ex-e6": {
    "16%": "sixteen 앞에는 not이 있었습니다. 맞는 수는 앞이 강한 SIXty입니다.",
    "6%": "six 뒤에 -ty가 더 있었습니다. 60%입니다.",
  },
  "c2-u16-l3-e3": {
    "The speaker is asking a question.": "do가 주어 뒤에 있으니 질문이 아닙니다. 강하게 읽은 do는 '정말로'라는 강조입니다.",
    "The speaker does not understand.": "not이 없습니다. do는 이해한다는 것을 강조합니다.",
  },
  "c2-u16-l8-e1": {
    "B has already accepted.": "I honestly can't decide, 아직 정하지 못했습니다.",
    "B is not interested at all.": "the salary's fantastic, 끌리는 점도 있어서 망설입니다.",
  },
  "c2-u16-l8-e3": {
    "The presentation was a great success.": "brilliant 뒤에 나쁜 일만 세 가지를 늘어놓았으니 반어입니다.",
    "The CEO enjoyed it.": "the CEO fell asleep, 대표가 잠들었습니다.",
  },
  "c2-u16-l8-e5": {
    "The speaker thinks every school has small classes.": "In an ideal world와 would는 실제가 아닌 가정입니다.",
    "The speaker wants to hire no more teachers.": "채용 이야기는 없었습니다. make the best use of the teachers we have, 지금 있는 교사를 잘 활용하자고 했습니다.",
  },
  "c2-u16-ex-e6": {
    "Nothing matters.": "Nothing이 아니라 What really matters, '정말 중요한 것은'입니다.",
    "The speaker is asking what matters.": "What으로 시작하지만 질문이 아니라 '~하는 것'입니다. is 뒤의 consistency가 답입니다.",
  },
  "x-toeic-u1-l1-e2": {
    "유리잔을 씻고 있다": "washing이 아니라 pouring water, 물을 따르고 있습니다.",
    "물을 마시고 있다": "drinking이 아니라 pouring … into a glass, 잔에 따르고 있습니다.",
  },
  "x-toeic-u1-l2-e2": {
    "깨끗하게 닦인 창문만": "are being cleaned는 '지금 닦이고 있다'입니다. 이미 닦였으면 have been cleaned입니다.",
    "열려 있는 창문": "열려 있으면 are open입니다. being cleaned이므로 닦는 사람이 보여야 합니다.",
  },
  "x-toeic-u1-l3-e1": {
    "In the main conference room.": "장소로 답했습니다. When은 때를 묻습니다. Where의 답을 섞은 함정입니다.",
    "Yes, it was very useful.": "의문사 질문에는 Yes로 답할 수 없습니다. 아직 시작 전인데 과거로 답하기도 했습니다.",
  },
  "x-toeic-u1-l3-e2": {
    "At Terminal 2.": "장소로 답했습니다. Who는 사람을 묻습니다. airport에서 떠오르는 Terminal로 유혹합니다.",
    "They picked the blue one.": "pick이라는 같은 소리를 되풀이한 함정입니다. pick up은 '데리러 가다', picked는 '골랐다'입니다.",
  },
  "x-toeic-u1-l3-e3": {
    "About fifty pages.": "수량으로 답했습니다. Where는 장소를 묻습니다. paper에서 떠오르는 pages로 유혹합니다.",
    "No, it's out of order.": "의문사 질문에는 No로 답할 수 없습니다. printer에서 떠오르는 out of order로 유혹합니다.",
  },
  "x-toeic-u1-l3-e4": {
    "Until next Wednesday.": "언제까지인지 답했습니다. Why는 이유를 묻습니다.",
    "Yes, in the post office.": "의문사 질문에는 Yes로 답할 수 없습니다. postponed와 post의 소리가 비슷한 함정입니다.",
  },
  "x-toeic-u1-l3-e5": {
    "It's three meters long.": "long을 길이로 쓴 함정입니다. How long will … take?는 걸리는 시간을 묻습니다.",
    "By credit card, please.": "내는 방법으로 답했습니다. 걸리는 시간을 물었습니다.",
  },
  "x-toeic-u1-l4-e1": {
    "Yes, I'd like that.": "A or B 가운데 고르라는 질문에는 Yes로 답할 수 없습니다. 하나를 고르거나 Either라고 합니다.",
    "We met last year.": "meet와 met을 섞은 함정입니다. 작년에 만났다는 말은 요일을 고른 답이 아닙니다.",
  },
  "x-toeic-u1-l4-e2": {
    "Yes, I'll contact him.": "contract와 contact의 소리가 비슷한 함정입니다. 연락하겠다는 말은 서명했는지에 대한 답이 아닙니다.",
    "The sign is over there.": "동사 sign(서명하다)을 명사 sign(표지판)으로 바꾼 함정입니다.",
  },
  "x-toeic-u1-l4-e3": {
    "Because it's higher.": "Why don't we …?는 이유가 아니라 제안입니다. hire와 higher의 소리가 같은 함정이기도 합니다.",
    "He's in a meeting.": "He가 누구인지 알 수 없습니다. 제안에는 좋다거나 싫다는 답이 와야 합니다.",
  },
  "x-toeic-u1-l4-e4": {
    "Thirty copies, please.": "printer에서 떠오르는 copies로 유혹합니다. 고장 났다는 말에는 고치겠다는 답이 어울립니다.",
    "I work from home on Fridays.": "working을 '일하다'로 바꾼 함정입니다. 여기서는 기계가 '작동하다'입니다.",
  },
  "x-toeic-u1-l4-e5": {
    "No, the surprise party.": "supplier와 surprise의 소리가 비슷한 함정입니다. 함께 일한 적이 있는지에 답해야 합니다.",
    "In the supply room.": "supplier와 supply를 섞은 함정입니다. 장소가 아니라 경험을 물었습니다.",
  },
  "x-toeic-u1-l4-e6": {
    "It was in the workshop.": "workshop을 되풀이한 함정입니다. 장소가 아니라 who, 누가 준비했는지 물었습니다.",
    "Yes, I know the shop.": "workshop에서 shop만 되풀이한 함정입니다. 간접 의문문은 가운데의 who에 답해야 합니다.",
  },
  "x-toeic-u1-l5-e3": {
    "At the front desk.": "장소로 답했습니다. When은 때를 묻습니다.",
    "Yes, they're ready to go.": "의문사 질문에는 Yes로 답할 수 없습니다. ready를 되풀이한 함정입니다.",
  },
  "x-toeic-u1-l5-e4": {
    "It's on sale this week.": "sales(매출)를 on sale(할인 중)로 바꾼 함정입니다. 부탁에는 해 주겠다는 답이 와야 합니다.",
    "I figured it out.": "명사 figures(수치)를 figured out(알아냈다)으로 바꾼 함정입니다.",
  },
  "x-toeic-u1-l5-e5": {
    "It's close to the lobby.": "closed와 close to의 소리가 비슷한 함정입니다. 위치가 아니라 문을 닫는지 물었습니다.",
    "I had a sandwich.": "cafeteria에서 떠오르는 sandwich로 유혹합니다. 주말에 닫는지에 답해야 합니다.",
  },
  "x-toeic-u1-l5-e6": {
    "The food was excellent.": "restaurant에서 떠오르는 food로 유혹합니다. 가는 방법을 물었습니다.",
    "Yes, we should.": "A or B 가운데 고르라는 질문에는 Yes로 답할 수 없습니다.",
  },
  "x-toeic-u1-l5-e7": {
    "By subway.": "go를 '가다'로 바꾼 함정입니다. How did … go?는 '어떻게 됐어요?'입니다.",
    "At two o'clock.": "시각은 When에 대한 답입니다. 면접이 어땠는지 물었습니다.",
  },
  "x-toeic-u1-l5-e8": {
    "In the parking garage.": "parking을 되풀이한 함정입니다. 장소가 아니라 Who, 누구에게 말할지 물었습니다.",
    "It's fifty dollars a month.": "주차 허가증에서 떠오르는 값으로 유혹합니다. 누구에게 말할지 물었습니다.",
  },
  "x-toeic-u2-l1-e1": {
    "At a repair school": "노트북이 고장 났지만 수리가 아니라 교환(exchange)하고 재고(in stock)를 확인하니 가게입니다.",
    "At a bank": "은행을 뜻하는 말이 없습니다. bought here, receipt, in stock은 가게의 말입니다.",
    "At a post office": "우체국을 뜻하는 말이 없습니다. bought here, receipt, in stock은 가게의 말입니다.",
  },
  "x-toeic-u2-l1-e2": {
    "To order some trees": "나무를 사는 것이 아니라 trim(다듬기) 일정을 옮기려고 전화했습니다.",
    "To report a problem with a bill": "청구서는 나오지 않았습니다. I'd like to move it to Tuesday가 목적입니다.",
    "To invite the woman to an event": "초대가 아닙니다. visitors는 여자의 사무실에 올 손님입니다.",
  },
  "x-toeic-u2-l1-e5": {
    "His room is not ready.": "방이 준비되지 않은 것이 아니라 left a pair of glasses, 안경을 두고 나왔습니다.",
    "He broke his glasses.": "broke가 아니라 left, 깨뜨린 것이 아니라 두고 나왔습니다.",
    "He was charged too much.": "요금 이야기는 없습니다. left a pair of glasses가 문제입니다.",
  },
  "x-toeic-u2-l2-e1": {
    "Give a presentation": "발표는 내일(tomorrow's)이고 남자의 슬라이드입니다. 여자는 I'll forward them now라고 했습니다.",
    "Visit the accounting office": "accounting은 숫자가 나오는 부서입니다. 여자가 이미 가지고 있어 보내 줍니다.",
    "Design some slides": "슬라이드는 남자가 만듭니다. 여자는 I'll forward them, 자료를 보냅니다.",
  },
  "x-toeic-u2-l2-e2": {
    "She has already finished a report.": "아직 끝내지 않았습니다. 내일 아침 9시가 마감이라 저녁에 못 간다는 말입니다.",
    "She wants the man to help her.": "도와 달라는 말은 없습니다. 남자의 Maybe next time이 거절로 알아들었다는 단서입니다.",
    "She will arrive late tomorrow.": "내일 늦는다는 말이 아닙니다. nine은 보고서 마감 시각입니다.",
  },
  "x-toeic-u2-l2-e3": {
    "By bringing ten friends": "단체 할인은 ten people or more인데 여자는 네 장을 삽니다.",
    "By taking the morning tour": "아침 투어는 full, 자리가 없습니다. 할인은 if you pay online 뒤에 나옵니다.",
    "By showing a student card": "학생증은 나오지 않았습니다. 할인은 if you pay online 뒤에 나옵니다.",
  },
  "x-toeic-u2-l2-e4": {
    "Stop B": "Stop B는 나오지 않았습니다. moved it to Stop A라고 했습니다.",
    "Stop C": "Stop C는 처음 말한 곳입니다. Actually 뒤에서 닫혔다고 했으니 옮긴 Stop A입니다.",
    "Stop D": "Stop D는 나오지 않았습니다. moved it to Stop A라고 했습니다.",
  },
  "x-toeic-u2-l3-e1": {
    "The weather is bad.": "날씨는 나오지 않았습니다. Due to 뒤의 a late arrival이 이유입니다.",
    "A gate is being repaired.": "게이트는 14에서 22로 바뀌었을 뿐입니다. 이유는 Due to 뒤에 있습니다.",
    "Some passengers are missing.": "승객이 없어졌다는 말은 없습니다. 이유는 Due to 뒤의 a late arrival입니다.",
  },
  "x-toeic-u2-l3-e2": {
    "Pick up an order": "찾으러 오라는 말이 아니라 I ship them, 보내 주기 전에 번호를 확인해 달라고 했습니다.",
    "Pay a bill": "돈 이야기는 없습니다. could you 뒤의 confirm the correct number가 부탁입니다.",
    "Visit a Web site": "웹사이트는 나오지 않았습니다. could you 뒤의 call me back and confirm이 부탁입니다.",
  },
  "x-toeic-u2-l3-e3": {
    "A free app": "free가 붙은 것은 앱이 아니라 delivery입니다. 앱은 내려받아 시작하는 도구입니다.",
    "A heavy-duty bag": "heavy bags는 광고 첫머리의 불편함입니다. 주는 것은 free delivery입니다.",
    "Two hours of free service": "two hours는 배송에 걸리는 시간입니다. 무료인 것은 delivery입니다.",
  },
  "x-toeic-u2-l3-e4": {
    "Carry a bag": "가방은 in front of you, 앞으로 메라고 했을 뿐 금지하지 않았습니다.",
    "Go upstairs": "move upstairs, 위층으로 올라갑니다. 금지는 isn't allowed 앞의 flash photography입니다.",
    "Visit the gift shop": "투어는 기념품점에서 끝납니다. 금지는 isn't allowed 앞의 flash photography입니다.",
  },
  "x-toeic-u2-l5-e1": {
    "Buying a car": "parking이 나오지만 차를 사는 이야기가 아닙니다. 첫 문장의 the new office가 주제입니다.",
    "Hiring an agent": "agent는 계약서를 보내 줄 중개인입니다. 첫 문장의 the new office가 주제입니다.",
    "Taking a business trip": "train은 직원의 출퇴근 이야기입니다. 첫 문장의 the new office가 주제입니다.",
  },
  "x-toeic-u2-l5-e2": {
    "To complain about traffic": "교통에 대한 불평이 아닙니다. 주차 자리가 모자라도 괜찮다는 뜻입니다.",
    "To recommend a train line": "노선을 권하는 것이 아닙니다. 바로 앞의 '주차가 부족하다'에 대한 대답입니다.",
    "To explain why he is late": "늦었다는 말은 없습니다. 바로 앞의 '주차가 부족하다'에 대한 대답입니다.",
  },
  "x-toeic-u2-l5-e3": {
    "Fix a computer": "컴퓨터는 약이 늦어진 이유입니다. We could also 뒤의 deliver it이 제안입니다.",
    "Call a doctor": "의사에게 전화한다는 말은 없습니다. We could also 뒤의 deliver it이 제안입니다.",
    "Give a refund": "환불 이야기는 없습니다. We could also 뒤의 deliver it이 제안입니다.",
  },
  "x-toeic-u2-l5-e4": {
    "A new break room": "break room은 신청서가 있는 곳입니다. 주제는 stay open until nine입니다.",
    "A clearance sale": "할인 판매는 나오지 않았습니다. 주제는 stay open until nine입니다.",
    "A change in dress code": "복장은 나오지 않았습니다. 주제는 stay open until nine입니다.",
  },
  "x-toeic-u2-l5-e5": {
    "Speak to a customer": "고객과 말하라는 부탁은 없습니다. please 뒤의 sign the sheet가 할 일입니다.",
    "Work an evening shift": "저녁 근무는 월요일부터입니다. 금요일까지는 신청서에 이름을 씁니다.",
    "Submit a time card": "sheet는 근무 시간표가 아니라 신청 명단입니다. sign the sheet라고 했습니다.",
  },
  "x-toeic-u2-l5-e6": {
    "A city official": "city는 상을 주는 이유에 나옵니다. its founder, Laura Chen이라고 소개했습니다.",
    "The host of the event": "사회자는 말하고 있는 사람입니다. 로라 첸은 its founder, 상을 받을 회사의 설립자입니다.",
    "A student": "교육받는 사람은 young people입니다. 로라 첸은 its founder입니다.",
  },
  "x-opic-u2-l2-e5": {
    "바로 집에 돌아갔다": "집에 간 것이 아니라 ended up eating instant noodles inside, 텐트 안에 있었습니다.",
    "식당을 찾아갔다": "식당은 나오지 않았습니다. eating instant noodles inside입니다.",
    "텐트를 치지 않았다": "as soon as we set up the tent, 텐트를 치자마자 비가 왔습니다.",
  },
  "x-opic-u3-l2-e5": {
    "할인 또는 수선": "할인이나 수선은 나오지 않았습니다. express delivery와 refund를 말했습니다.",
    "교환 또는 여행 취소": "여행은 급하게 필요한 이유입니다. 두 번째 해결책은 refund입니다.",
    "파란색 재킷 추가 주문": "파란색은 잘못 온 옷입니다. 원하는 것은 검은색을 빨리 받거나 환불받는 것입니다.",
  },
  "x-ielts-u1-l1-e1": {
    "0774931": "double four는 44입니다. 4를 한 번만 적었습니다.",
    "07794431": "double four가 nine보다 먼저 나왔습니다. 순서대로 적으면 077, 44, 931입니다.",
    "77044931": "맨 앞의 oh는 숫자 0입니다. 077로 시작합니다.",
  },
  "x-ielts-u1-l1-e2": {
    "12 March": "12일은 처음 말한 날입니다. Oh, wait 뒤에서 19일로 바꿨습니다.",
    "90 March": "3월에 90일은 없습니다. nineteenth는 뒤가 강한 19일입니다.",
    "9 March": "9일은 한 음절 the ninth입니다. nineteenth의 -teen-을 놓쳤습니다.",
  },
  "x-ielts-u1-l1-e5": {
    "Kiating": "글자 E는 한국어 '이'처럼, I는 '아이'처럼 읽습니다. K 뒤는 E, A입니다.",
    "Keeting": "E 뒤의 글자는 A('에이')입니다. E가 두 번 나온 것이 아닙니다.",
    "Kaeting": "순서가 바뀌었습니다. E('이')가 먼저, A('에이')가 나중입니다.",
  },
  "x-ielts-u1-l2-e1": {
    "분수에서 왼쪽, 오른편 첫 번째 건물": "Turn right와 second building on your left, 좌우와 순서가 모두 다릅니다.",
    "정문 바로 맞은편": "정문은 출발점입니다. 분수까지 곧장 가서 오른쪽으로 돌아야 합니다.",
    "서점 바로 앞, 오른편": "just after the bookshop, 서점을 지난 다음이고 왼편입니다.",
  },
  "x-ielts-u1-l2-e3": {
    "주차장 옆": "주차장 옆은 used to be, 예전 자리입니다. but it's now 뒤를 들어야 합니다.",
    "방문자 센터 남쪽": "방문자 센터 남쪽은 주차장의 위치입니다. 피크닉장은 but it's now 뒤에 나옵니다.",
    "남서쪽 구석": "south-west가 아니라 north-east corner, 북동쪽입니다.",
  },
  "x-ielts-u1-l3-e1": {
    "Wind power": "풍력은 다른 조가 이미 골랐다(another group has already chosen it)고 했습니다.",
    "Solar power": "태양광은 almost too much to cover, 다룰 것이 너무 많아 뺐습니다.",
  },
  "x-ielts-u1-l3-e2": {
    "The examples": "예시는 great라고 칭찬했습니다. 아쉬운 점은 I just wish 뒤에 나옵니다.",
    "The language used": "wasn't hard to follow, 말은 어렵지 않았습니다. 아쉬운 점은 I just wish 뒤에 나옵니다.",
  },
  "x-ielts-u1-l4-e1": {
    "oil lamps": "기름 램프는 Later, 그 전에 나온 것입니다. But the real breakthrough 뒤가 1820년대입니다.",
    "open fires": "모닥불은 originally, 맨 처음에 쓴 것입니다.",
    "electric light": "전기는 나오지 않았습니다. designed a new type of lens가 답입니다.",
  },
  "x-ielts-u1-l4-e2": {
    "low temperatures": "추위는 You might expect로 꺼냈다가 but in fact로 뒤집었습니다. The problem is 뒤가 답입니다.",
    "a lack of space": "공간 이야기는 없습니다. The problem is food가 답입니다.",
  },
  "x-ielts-u1-l5-e1": {
    "£90": "90파운드는 was, 지난달까지의 값입니다. It's … now 뒤의 95가 지금 값입니다.",
    "£59": "숫자의 순서가 바뀌었습니다. ninety-five는 95입니다.",
    "£99": "끝은 nine이 아니라 five입니다. 95파운드입니다.",
  },
  "x-ielts-u1-l5-e2": {
    "On the ground floor": "1층(ground floor)에 있는 것은 기념품점입니다. 카페는 up one level입니다.",
    "On the second floor": "한 층만 올라갑니다. 영국에서는 ground floor 바로 위가 first floor입니다.",
    "Beside the lifts": "엘리베이터 옆에 있는 것은 기념품점입니다. 카페는 그 바로 위층입니다.",
  },
  "x-ielts-u1-l5-e3": {
    "Questionnaires": "설문지는 people often don't return them, 돌려받기 어려워 뺐습니다.",
    "Phone calls": "전화는 nobody answers unknown numbers, 받지 않아서 뺐습니다.",
  },
  "x-ielts-u1-l5-e4": {
    "a tree": "나무는 often called, 흔히 그렇게 부를 뿐입니다. but actually 뒤가 답입니다.",
    "a flower": "꽃은 나오지 않았습니다. it is actually a type of grass입니다.",
  },
  "x-daily-u1-l1-e3": {
    "부칠 짐이 있는지": "Are you checking any bags?가 부칠 짐이 있는지 묻는 말입니다.",
    "짐을 직접 쌌는지": "did you pack your bags yourself?가 직접 쌌는지 묻는 말입니다.",
  },
  "x-daily-u1-l2-e3": {
    "30달러를 내고 2시에 나간다": "30달러짜리 늦은 체크아웃은 That's OK라며 사양했습니다.",
    "하루 더 묵는다": "더 묵는다는 말은 없습니다. Could I just leave my bags at the desk?가 부탁입니다.",
    "11시 전에 짐을 부친다": "11시는 체크아웃 시각입니다. 짐은 부치지 않고 프런트에 맡깁니다.",
  },
  "x-daily-u1-l3-e1": {
    "신호등 바로 옆": "신호등은 왼쪽으로 도는 곳입니다. 박물관은 across from a big bookstore입니다.",
    "두 블록 가서 왼편": "left는 도는 방향입니다. 박물관은 on your right, 오른편입니다.",
    "서점 안": "서점 안이 아니라 across from, 서점 맞은편입니다.",
  },
  "x-daily-u1-l4-e3": {
    "4번 승강장": "Platform 4 앞에 not이 있었습니다. now 뒤의 6번이 바뀐 승강장입니다.",
    "9번 승강장": "9는 출발 시각 9:15에서 나온 숫자입니다.",
    "10번 승강장": "10은 늦어지는 시간(ten minutes)입니다.",
  },
  "x-daily-u2-l1-e1": {
    "크기를 어떻게 할지": "크기는 묻지 않았습니다. for here or to go?는 먹고 갈지 가져갈지 묻는 말입니다.",
    "이름이 무엇인지": "이름은 묻지 않았습니다. for here or to go?는 먹고 갈지 가져갈지 묻는 말입니다.",
    "더 주문할 것이 있는지": "더 주문할지는 Anything else?입니다. 들은 말은 for here or to go?입니다.",
  },
  "x-daily-u2-l2-e3": {
    "완전히 익힌 스테이크와 샐러드": "완전히 익힌 것은 well-done입니다. medium-rare는 살짝 익힌 것입니다.",
    "살짝 익힌 스테이크와 감자튀김": "fries는 고를 수 있는 것 가운데 하나였고, I'll take the salad라고 했습니다.",
    "샐러드만": "스테이크를 Medium-rare로 주문하고 샐러드는 곁들였습니다.",
  },
  "x-daily-u2-l4-e3": {
    "음료가 나오지 않았다": "음료는 나왔습니다. had two drinks, 두 잔 마셨는데 세 잔 값이 나왔습니다.",
    "팁이 두 번 들어갔다": "팁은 나오지 않았습니다. charged for three, 세 잔 값이 청구되었습니다.",
    "음료가 잘못 나왔다": "음료 자체가 아니라 계산이 틀렸습니다. charged for three가 단서입니다.",
  },
  "x-daily-u3-l1-e2": {
    "회의에 참석하게 해 주는 것": "회의는 캐런이 지금 전화를 못 받는 이유입니다. ask her to call Peter back이 부탁입니다.",
    "다시 전화할 시간을 알려 주는 것": "시간을 알려 달라는 말은 없습니다. 내선 40번으로 전화해 달라고 했습니다.",
    "메일 주소를 알려 주는 것": "메일은 나오지 않았습니다. ask her to call Peter back이 부탁입니다.",
  },
  "x-daily-u3-l2-e3": {
    "목요일 9시 30분": "목요일 9시 30분은 제안된 시간이지만 정오까지 일해서 안 된다고 했습니다.",
    "목요일 12시": "목요일 정오는 남자의 일이 끝나는 시각입니다.",
    "수요일 9시 30분": "9시 30분은 목요일 자리입니다. 수요일은 at two입니다.",
  },
  "x-daily-u3-l3-e3": {
    "bince85@quickmail.com": "V as in Victor라고 했으니 b가 아니라 v입니다. 한국어에 없는 소리라 이렇게 확인합니다.",
    "vince58@quickmail.com": "숫자의 순서가 바뀌었습니다. eight, five, 85입니다.",
    "vincent85@quickmail.com": "철자는 V, I, N, C, E까지입니다. 뒤에 n, t는 없었습니다.",
  },
  "x-daily-u3-l4-e3": {
    "내일 3시 전에 전화한다": "3시는 예약 시각입니다. 전화는 before six today, 오늘 6시 전입니다.",
    "목요일에 방문한다": "목요일은 예약한 날입니다. 바꾸려면 please call us before six today입니다.",
    "문자로 답한다": "문자가 아니라 please call us, 전화하라고 했습니다.",
  },
  "x-daily-u4-l1-e5": {
    "일요일마다": "일요일은 아프기 시작한 때(since Sunday)입니다. 심해지는 때는 when 뒤에 나옵니다.",
    "아침에 일어날 때": "아침은 나오지 않았습니다. gets worse when I sit for a long time입니다.",
    "무거운 것을 들 때": "무거운 것은 나오지 않았습니다. gets worse when I sit for a long time입니다.",
  },
  "x-daily-u4-l2-e2": {
    "눕는다": "눕는 것은 Then 뒤에 나온 두 번째 일입니다. 먼저 roll up your sleeve입니다.",
    "숨을 깊게 쉰다": "숨을 쉬라는 말은 없었습니다. 먼저 roll up your sleeve, 소매를 걷습니다.",
    "배를 누른다": "배를 살펴보는 사람은 의사입니다. 환자는 먼저 소매를 걷습니다.",
  },
  "x-daily-u4-l2-e5": {
    "나아지면 약을 그만 먹어도 된다": "don't stop early, even if you feel better, 나아져도 끝까지 먹으라고 했습니다.",
    "커피를 마시면 안 된다": "Coffee is fine, 커피는 괜찮습니다. 피할 것은 alcohol입니다.",
    "하루에 한 번 먹는다": "once가 아니라 three times a day, 하루 세 번입니다.",
  },
  "x-daily-u4-l4-e3": {
    "남편을 병원에 데려간다": "구급차가 오고 있습니다. Don't try to move him, 움직이지 말라고 했습니다.",
    "계단을 치운다": "계단은 넘어진 곳일 뿐입니다. 지시는 Don't try to move him입니다.",
    "남편을 깨운다": "He's awake, 이미 깨어 있습니다.",
  },
  "x-daily-u5-l1-e4": {
    "회색 라지": "회색은 라지가 없습니다(Not in gray). 남색 라지를 입어 보기로 했습니다.",
    "회색 미디엄": "지금 옷은 어깨가 꽉 껴서 더 큰 라지를 찾았습니다. 회색은 라지가 없습니다.",
    "남색 미디엄": "navy는 맞지만 크기는 a large입니다.",
  },
  "x-daily-u5-l2-e3": {
    "환불": "환불(refund)은 직원이 물은 것 가운데 하나이고, 남자는 A new pair라고 답했습니다.",
    "새 영수증": "영수증은 잃어버린 것입니다. 카드로 확인하고 새 헤드폰을 받습니다.",
    "적립금": "적립금은 나오지 않았습니다. A new pair, please라고 답했습니다.",
  },
  "x-daily-u6-l1-e4": {
    "이 식당에 자주 온다": "이번이 처음이냐는 질문에 Yeah라고 답했습니다.",
    "여자와 아는 사이다": "처음 온 곳에서 줄을 서다 나눈 대화입니다. 아는 사이라는 단서가 없습니다.",
    "팬케이크를 싫어한다": "the pancakes are worth it, 기다릴 만하다고 들었다며 기대합니다.",
  },
  "x-daily-u6-l2-e3": {
    "자기 이야기로 바꾼다": "자기 이야기는 한마디뿐이고 What did you make?, Was it expensive?로 상대에게 물었습니다.",
    "주제를 바꾼다": "계속 요리 수업 이야기입니다. 반응한 뒤 같은 주제로 질문합니다.",
    "조언을 한다": "조언(You should …)이 없습니다. Oh, nice!처럼 반응하고 질문합니다.",
  },
  "x-daily-u6-l4-e4": {
    "너를 해고하겠다": "let someone go가 직장에서는 '해고하다'지만, 대화 끝에서는 '이만 끊을게'입니다.",
    "먼저 출발해라": "출발하라는 명령이 아닙니다. Anyway와 함께 대화를 마무리하는 말입니다.",
    "동생을 보내 주겠다": "you는 남자입니다. 여동생은 Say hi to your sister에서만 나옵니다.",
  },
  "x-work-u2-l2-e4": {
    "마감을 거절했다": "거절하지 않고 Got it, Thursday at the latest라고 받아들였습니다.",
    "고객에게 전화했다": "고객은 금요일에 방문합니다. 남자는 soon이 언제인지 물었습니다.",
    "마감을 다음 주로 미뤘다": "다음 주가 아니라 늦어도 이번 목요일로 정했습니다.",
  },
  "x-work-u2-l3-e4": {
    "오늘 인쇄소에 연락한다": "인쇄소에 연락하는 사람은 Ana입니다.",
    "장소를 예약한다": "장소를 예약하는 사람은 말하는 사람(I'll book the venue)입니다.",
    "수요일 회의를 준비한다": "수요일은 모두 다시 만나는 날입니다. 벤은 finish the text by Tuesday입니다.",
  },
  "x-work-u4-l1-e5": {
    "15일에 공개하지 못한다": "we'll launch on the fifteenth as planned, 문제가 없으면 예정대로 공개합니다.",
    "홈페이지 디자인을 다시 하고 있다": "The home page is done, 홈페이지는 끝났습니다.",
    "이미 공개했다": "아직 testing 중이고 15일에 공개합니다.",
  },
  "x-work-u5-l3-e4": {
    "한 명을 다른 팀으로 보냈다": "다른 팀으로 보낸 것이 아니라 clearer roles, 역할을 분명히 정했습니다.",
    "상사에게 보고했다": "상사는 나오지 않았습니다. 본인이 팀장이라 직접 만났습니다.",
    "프로젝트를 혼자 끝냈다": "혼자가 아니라 we finished the project, 함께 끝냈습니다.",
  },
  "x-natural-u1-l1-e5": {
    "불을 끄지 않아서": "I turned off the lights, 불은 껐습니다. 잊은 것은 the heater입니다.",
    "열쇠를 두고 와서": "열쇠는 나오지 않았습니다. I forgot the heater입니다.",
    "문을 잠그지 않아서": "문은 나오지 않았습니다. I forgot the heater입니다.",
  },
  "x-natural-u1-l4-e4": {
    "레오를 데리러 간다": "레오를 데리러 갈지 물었더니 No, 축구 때문에 늦는다고 했습니다.",
    "축구 연습을 한다": "축구 연습을 하는 사람은 레오입니다. 여자는 pick up some bread입니다.",
    "학교에 간다": "학교에는 레오가 있고 데리러 가지 않아도 됩니다. 빵만 사면 됩니다.",
  },
  "x-natural-u2-l1-e4": {
    "둘 다 뽑는다": "둘 다 great라고 했을 뿐 뽑는다는 말은 없습니다. sleep on it, 하룻밤 생각합니다.",
    "경험 많은 사람을 뽑는다": "아직 정하지 않았습니다. tough call은 '어려운 결정'입니다.",
    "아무도 뽑지 않는다": "안 뽑는다는 말이 아니라 decide tomorrow, 내일 정합니다.",
  },
  "x-natural-u2-l3-e3": {
    "화성": "화성은 농담입니다. pulling my leg(놀리다)에 OK, Not Mars라고 했습니다.",
    "이사하지 않는다": "But I am moving에서 am을 강하게 말했습니다. 이사는 정말 합니다.",
    "여자의 집 근처": "여자의 집은 나오지 않았습니다. to Madrid입니다.",
  },
  "x-natural-u3-l1-e4": {
    "동생과 약속이 있다고 했다": "동생과의 약속은 오늘 밤입니다. 다음 주 금요일에는 I'm down이라고 했습니다.",
    "모르겠다고 했다": "I'm down은 '좋아, 할래'입니다. 모르겠다는 말이 아닙니다.",
    "싫다고 했다": "down이 부정으로 들리지만 I'm down은 '좋아, 할래'입니다.",
  },
  "x-natural-u4-l2-e3": {
    "답장이 오지 않아서": "답장은 왔습니다. He just wrote 'Fine.'이라고 했습니다.",
    "생일을 잊어버려서": "생일은 전에 받은 메시지 이야기입니다. 걱정한 이유는 with a period, 마침표입니다.",
    "아버지가 전화를 끊어서": "전화가 아니라 문자입니다. with a period, 마침표 때문에 걱정했습니다.",
  },
  "x-natural-u4-l5-e1": {
    "음악을 들으러 간다": "play it by ear는 음악이 아니라 '상황을 보고 정하다'입니다.",
    "무조건 해변에 간다": "비가 올 수 있어 확정하지 않았습니다. 아침에 문자하기로 했습니다.",
    "일요일로 미룬다": "일요일은 나오지 않았습니다. 토요일 아침에 날씨를 보고 정합니다.",
  },
  "x-stories-u1-l3-e4": {
    "4시에 연다": "4시는 평일마다 빵을 만드는 시각입니다. But 뒤에서 일요일은 closed라고 했습니다.",
    "미나가 일한다": "일요일에는 Leo and I sleep late, 늦잠을 잡니다.",
    "빵을 두 배로 만든다": "두 배라는 말은 없습니다. on Sundays, the bakery is closed입니다.",
  },
  "x-stories-u2-l1-e5": {
    "아침 10시": "ten은 p.m., 밤에 닫는 시각입니다. 여는 시각은 앞의 eight a.m.입니다.",
    "밤 10시": "밤 10시는 닫는 시각입니다. eight a.m. to ten p.m.에서 앞이 여는 시각입니다.",
    "지금 바로": "We are closed now, 지금은 닫았습니다.",
  },
  "x-stories-u3-l2-e4": {
    "색을 본다": "색은 나오지 않았습니다. knock on the bottom, 바닥을 두드립니다.",
    "시간을 잰다": "시간은 나오지 않았습니다. sounds hollow, 속이 빈 소리로 압니다.",
    "문을 두드린다": "like a door는 소리의 비유입니다. 두드리는 것은 빵의 바닥입니다.",
  },
  "x-stories-u4-l1-e5": {
    "바람": "Wind northwest, 바람은 북서풍이라고 했습니다.",
    "시야": "visibility poor, 시야가 나쁘다고 했습니다.",
    "커피 맛": "coffee worse, 커피가 더 나쁘다고 농담했습니다.",
  },
  "x-stories-u5-l3-e5": {
    "재앙을 막은 공로": "재앙을 막은 것은 may even be true로 인정만 합니다. But 뒤가 진짜 하고 싶은 말입니다.",
    "두 사람이 자신을 속였다는 것": "두 사람이 속인 것이 아니라 자신이 한 문장을 다르게 전했습니다.",
    "아홉째 날이 너무 길었다는 것": "날이 길었다는 말은 없습니다. I was asked to …, I did not에 힘이 있습니다.",
  },
  "x-stories-u6-l3-e5": {
    "앞으로는 부재를 수집하지 말아야 한다": "반대입니다. we have never accessioned anything else, 지금까지 모은 것이 모두 부재였다고 합니다.",
    "사람들은 소리를 너무 빨리 가져온다": "빨리가 아니라 until they have begun to miss it, 그리워지기 시작해야 가져온다고 했습니다.",
    "관장의 말에 전적으로 동의한다": "관장의 말을 먼저 옮긴 뒤 It seems to me that으로 다른 생각을 말합니다.",
  },
};
