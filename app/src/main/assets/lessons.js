// 92 more ready-made lessons, by theme. "@" starts a lesson: id|title|subtitle|extra search words.
// W: words. P: phrases. T: tip title|explanation|example|its English.
const THEMES = [
["First steps","words",[],`
@greetings|Saying hello and goodbye|Any time of day|hi bye greet morning
W 早上好|good morning;下午好|good afternoon;晚上好|good evening;晚安|good night;再见|goodbye;拜拜|bye;明天见|see you tomorrow;好久不见|long time no see
P 早！|Morning!;你最近怎么样？|How have you been lately?;我很好，你呢？|I'm fine, and you?;我先走了。|I'm off now.;路上小心。|Get home safely.;周末愉快！|Have a nice weekend!
T Have you eaten?|Older people may greet you with “吃了吗？”. It isn't an invitation, just a warm hello.|吃了，你呢？|I have, and you?
@introduce|Introducing yourself|Name, country, job|name from country language age job
W 姓|surname;叫|to be called;国家|country;语言|language;年龄|age;工作|job;中国人|Chinese person;外国人|foreigner
P 您贵姓？|What's your surname? (polite);我姓王。|My surname is Wang.;我是西班牙人。|I'm Spanish.;你做什么工作？|What do you do for work?;我是老师。|I'm a teacher.;我今年三十岁。|I'm thirty this year.
T Surname first|The surname comes first in Chinese: in 王小明, the family name is 王.|王老师，您好！|Hello, Teacher Wang!
@dontget|I don't understand|Asking for help with Chinese|repeat slow english meaning understand
W 明白|to understand;意思|meaning;汉语|Chinese language;翻译|to translate;重复|to repeat;发音|pronunciation;慢|slow;清楚|clear
P 我没听懂。|I didn't understand.;你说什么？|What did you say?;这个词是什么意思？|What does this word mean?;这个用中文怎么说？|How do you say this in Chinese?;你会说英语吗？|Do you speak English?;请写下来。|Please write it down.
T 听懂 and 看懂|Add 懂 to a verb to say you understood by hearing or by reading.|我看懂了。|I've read it and understood.
@numbers|Numbers and prices|Counting and paying|count yuan price how much hundred
W 零|zero;两|two (of something);十|ten;百|hundred;千|thousand;万|ten thousand;半|half;号码|number
P 一百块。|One hundred yuan.;我要三个。|I'd like three.;你的电话号码是多少？|What's your phone number?;一共二十五块。|That's twenty-five yuan altogether.;给你五十。|Here's fifty.;找你二十。|Here's twenty change.
T Counting in 万|Big numbers go by ten thousands: twenty thousand is “two ten-thousands”.|两万块|twenty thousand yuan
@clock|Telling the time|Hours and quarters|time hour half quarter late early
W 点|o'clock;分钟|minute;小时|hour;半|half;一刻|quarter;早|early;晚|late;准时|on time
P 现在几点？|What time is it now?;三点一刻。|Quarter past three.;差五分六点。|Five to six.;几点开始？|What time does it start?;我迟到了。|I'm late.;还有半个小时。|There's still half an hour.
T 点 or 小时|点 is a point on the clock, 小时 is a length of time.|我等了两个小时。|I waited for two hours.
@dates|Days, months and dates|Making an appointment|week month year calendar monday
W 星期一|Monday;星期六|Saturday;周末|weekend;日期|date;今年|this year;明年|next year;上个月|last month;下个星期|next week
P 今天几号？|What's the date today?;今天星期三。|Today is Wednesday.;我的生日是五月八号。|My birthday is on the eighth of May.;下个星期我没空。|I'm not free next week.;你哪天有时间？|Which day are you free?;星期一见！|See you on Monday!
T Up is past, down is next|上 (up) means last and 下 (down) means next, as on a hanging calendar.|上个星期我很忙。|I was busy last week.
@weather|Talking about the weather|Rain, wind and sun|rain sun wind cold hot umbrella
W 天气|weather;晴天|sunny day;阴天|overcast day;下雨|to rain;刮风|to be windy;温度|temperature;度|degree;雨伞|umbrella
P 今天天气怎么样？|What's the weather like today?;今天很冷。|It's cold today.;外面在下雨。|It's raining outside.;明天二十度。|It'll be twenty degrees tomorrow.;带把雨伞吧。|Take an umbrella.;北京的冬天很干。|Winters in Beijing are very dry.
T Air quality counts too|In big cities people check the air as well as the rain.|今天空气不好。|The air is bad today.
@feelings|How do you feel?|Happy, tired, nervous|happy sad angry tired emotion
W 开心|happy;难过|sad;生气|angry;累|tired;紧张|nervous;担心|to worry;害怕|to be afraid;激动|excited
P 你怎么了？|What's wrong?;我有点儿累。|I'm a bit tired.;别生气。|Don't be angry.;别担心，没事的。|Don't worry, it'll be fine.;我为你高兴。|I'm happy for you.;我很想家。|I'm homesick.
T 有点儿 for bad things|Use 有点儿 before feelings you'd rather not have: a bit cold, a bit sad.|我有点儿紧张。|I'm a bit nervous.
@describe|Describing people|Hair, eyes, character|look tall hair eyes personality
W 头发|hair;眼睛|eyes;个子|height;胖|fat;瘦|thin;帅|handsome;可爱|cute;聪明|clever
P 他长什么样？|What does he look like?;她的头发很长。|She has long hair.;他个子很高。|He's tall.;我哥哥戴眼镜。|My older brother wears glasses.;她又聪明又漂亮。|She's both clever and pretty.;你像你妈妈。|You look like your mum.
T 又…又…|Use it for “both … and …”.|他又高又瘦。|He's tall and thin.
`],
["Food and drink","cafe",["cafe","dinner"],`
@restaurant|Getting a table|At the door|reserve reservation queue seat booking
W 餐厅|restaurant;位子|seat, table;预订|to book;排队|to queue;包间|private room;号|number;几位|how many people?;靠窗|by the window
P 请问几位？|How many are you?;我们四个人。|There are four of us.;我预订了位子。|I've booked a table.;要等多久？|How long is the wait?;有靠窗的位子吗？|Do you have a table by the window?;请跟我来。|Please follow me.
T Take a number|Popular places hand out queue numbers. Listen for yours, or watch it on your phone.|我们是八号。|We're number eight.
@orderfood|Ordering in a restaurant|From menu to table|menu waiter dish eat recommend
W 菜单|menu;服务员|waiter;点菜|to order;招牌菜|signature dish;米饭|rice;牛肉|beef;鸡肉|chicken;素菜|vegetable dish
P 服务员，点菜！|Waiter, we'd like to order!;有什么好吃的？|What's good here?;来一个宫保鸡丁。|One kung pao chicken, please.;不要太辣。|Not too spicy.;再来两碗米饭。|Two more bowls of rice.;菜还没来。|The food hasn't come yet.
T Calling the waiter|Waiting for eye contact won't work. Calling out “服务员！” is normal, not rude.|服务员，加点水！|Waiter, some more water!
@bill|Paying the bill|Cash or phone|pay check split scan receipt
W 买单|to pay the bill;结账|to settle the bill;扫码|to scan a code;现金|cash;发票|official receipt;打折|discount;请客|to treat;分开|separately
P 服务员，买单！|The bill, please!;我来付。|I'll pay.;怎么付？|How would you like to pay?;我扫你。|I'll scan your code.;我们分开付。|We'll pay separately.;不用找了。|Keep the change.
T No tipping|You don't tip in mainland China. Someone may run after you with the money.|这是您的钱。|This is your money.
@delivery|Ordering delivery|Food to your door|takeaway app courier order
W 外卖|food delivery;点外卖|to order delivery;送|to deliver;地址|address;小哥|delivery man;门口|doorway;订单|order;备注|note
P 我们点外卖吧。|Let's order in.;您的外卖到了。|Your food has arrived.;请放在门口。|Please leave it at the door.;我马上下来。|I'll come right down.;少了一份面条。|One portion of noodles is missing.;还要多久？|How much longer will it be?
T A phone call in fast Chinese|Couriers often ring when they arrive. “放门口就行” is all you need.|放门口就行，谢谢。|Just leave it at the door, thanks.
@streetfood|Street food|Snacks on a stick|snack stall skewer pancake night market
W 小吃|snack;夜市|night market;煎饼|savoury pancake;烤串|grilled skewers;臭豆腐|stinky tofu;串|stick of;香菜|coriander;微辣|mildly spicy
P 这是什么？|What is this?;来十串羊肉。|Ten lamb skewers, please.;不要香菜。|No coriander.;要加鸡蛋吗？|Would you like an egg in it?;闻起来很香！|It smells great!;小心烫！|Careful, it's hot!
T How spicy?|You'll be asked 微辣, 中辣 or 特辣: mild, medium or extra hot. Start with 微辣.|微辣就行。|Mild is fine.
@breakfast|Breakfast|Buns and soy milk|morning bun porridge soy milk
W 早饭|breakfast;包子|steamed bun;豆浆|soy milk;油条|fried dough stick;粥|rice porridge;鸡蛋|egg;面包|bread;牛奶|milk
P 你吃早饭了吗？|Have you had breakfast?;我要两个肉包子。|Two meat buns, please.;来一杯热豆浆。|A cup of hot soy milk.;要甜的还是咸的？|Sweet or salty?;早上我只喝咖啡。|I only drink coffee in the morning.;趁热吃！|Eat it while it's hot!
T 碗, 杯, 根|Porridge comes by the bowl (碗), soy milk by the cup (杯) and 油条 by the stick (根).|一碗粥，一根油条。|A bowl of porridge and a dough stick.
@cooking|Cooking at home|Stir, boil, steam|recipe kitchen cut boil fry
W 做饭|to cook;切|to cut;炒|to stir-fry;煮|to boil;蒸|to steam;盐|salt;酱油|soy sauce;油|oil
P 你会做饭吗？|Can you cook?;先把菜洗干净。|First wash the vegetables.;把肉切成小块。|Cut the meat into small pieces.;放一点儿盐。|Add a little salt.;煮十分钟。|Boil it for ten minutes.;尝尝！|Have a taste!
T 把 moves the object|“把 + thing + verb + result” says what you do to something.|把鸡蛋放进去。|Put the egg in.
@allergies|Food you can't eat|Allergies and diets|allergy nuts vegetarian halal meat diet
W 过敏|to be allergic;花生|peanut;海鲜|seafood;牛奶|milk;素食|vegetarian food;猪肉|pork;清真|halal;忌口|foods to avoid
P 我对花生过敏。|I'm allergic to peanuts.;我吃素。|I'm vegetarian.;我不吃猪肉。|I don't eat pork.;里面有海鲜吗？|Is there seafood in it?;可以不放肉吗？|Can you leave out the meat?;你有什么忌口吗？|Is there anything you don't eat?
T “No meat” may not be enough|Vegetable dishes can contain minced pork or meat stock. Ask clearly.|这个菜里有没有肉？|Is there meat in this dish?
@teahouse|At the teahouse|Green, black and oolong|tea pot cup leaves pour
W 茶馆|teahouse;茶叶|tea leaves;绿茶|green tea;红茶|black tea;乌龙茶|oolong tea;茶壶|teapot;倒茶|to pour tea;泡茶|to make tea
P 您喝什么茶？|What tea would you like?;来一壶绿茶。|A pot of green tea.;请加点儿热水。|Some more hot water, please.;这个茶很香。|This tea is fragrant.;茶太浓了。|The tea is too strong.;慢慢喝。|Take your time drinking.
T Black tea is red|What English calls black tea is 红茶, “red tea”, after the colour in the cup.|我喜欢喝红茶。|I like black tea.
@hotpot|Eating hot pot|Cook it yourself|hotpot soup dip spicy beef
W 火锅|hot pot;锅底|soup base;鸳鸯锅|two-flavour pot;牛肉片|sliced beef;蘑菇|mushroom;蘸料|dipping sauce;麻辣|numbing and spicy;熟|cooked
P 要辣的还是不辣的？|Spicy or not spicy?;来一个鸳鸯锅。|A two-flavour pot, please.;水开了，放肉吧。|It's boiling, put the meat in.;熟了吗？|Is it cooked?;可以吃了！|It's ready to eat!;我去调蘸料。|I'll go and mix my sauce.
T Half and half|鸳鸯锅, the “mandarin duck pot”, has a spicy side and a mild side, so everyone is happy.|鸳鸯锅最好。|The two-flavour pot is best.
`],
["Shopping","market",["market"],`
@supermarket|At the supermarket|Trolley to checkout|groceries checkout bag milk
W 超市|supermarket;购物车|trolley;收银台|checkout;牛奶|milk;零食|snacks;纸巾|tissues;塑料袋|plastic bag;保质期|best-before date
P 牛奶在哪儿？|Where is the milk?;在那边，第三排。|Over there, third aisle.;需要袋子吗？|Do you need a bag?;不用，谢谢。|No need, thanks.;有会员卡吗？|Do you have a membership card?;这个过期了。|This is out of date.
T 不用 is a soft no|Instead of 不要, say 不用: “no need”. It's friendlier.|不用了，谢谢。|No, thank you.
@clothes|Buying clothes|Sizes and fitting rooms|size fit try trousers shirt dress
W 衣服|clothes;裤子|trousers;裙子|skirt;外套|coat;大号|large;小号|small;试衣间|fitting room;合适|to fit well
P 可以试试吗？|May I try it on?;试衣间在哪儿？|Where is the fitting room?;有大一点儿的吗？|Do you have a bigger one?;这个颜色不适合我。|This colour doesn't suit me.;有别的颜色吗？|Do you have other colours?;我要这件。|I'll take this one.
T 件 and 条|Tops are counted with 件; trousers and skirts with 条.|一件衬衫，两条裤子|one shirt, two pairs of trousers
@shoes|Buying shoes|Comfort first|boots trainers size sandals
W 鞋子|shoes;运动鞋|trainers;皮鞋|leather shoes;靴子|boots;双|pair;号|size;舒服|comfortable;紧|tight
P 你穿多大号？|What size do you wear?;我穿四十号。|I'm a size forty.;有点儿紧。|They're a bit tight.;走两步试试。|Walk a few steps in them.;这双很舒服。|This pair is comfortable.;有黑色的吗？|Do you have them in black?
T 双 for pairs|Shoes, socks and chopsticks come in 双.|一双运动鞋|a pair of trainers
@returns|Returning something|Exchange or money back|refund exchange broken receipt
W 退货|to return goods;换|to exchange;退款|refund;小票|receipt;坏|broken;质量|quality;问题|problem;客服|customer service
P 我想退货。|I'd like to return this.;可以换一个吗？|Can I exchange it?;这个坏了。|This is broken.;您有小票吗？|Do you have the receipt?;昨天买的。|I bought it yesterday.;什么时候能退款？|When will I get the refund?
T Seven days|Most online purchases can be sent back within seven days without giving a reason.|七天内可以退货。|You can return it within seven days.
@online|Shopping online|Baskets and reviews|app order cart review internet
W 网购|online shopping;购物车|basket;下单|to place an order;包邮|free delivery;优惠券|coupon;评价|review;卖家|seller;便宜|cheap
P 你在哪儿买的？|Where did you buy it?;我在网上买的。|I bought it online.;现在下单，明天到。|Order now and it arrives tomorrow.;包邮吗？|Is delivery free?;先看看评价。|Look at the reviews first.;我有一张优惠券。|I have a coupon.
T 亲 from sellers|Online shops call customers 亲, “dear”. It's just friendly shop talk.|亲，已经发货了。|Dear customer, it has been sent.
@parcel|Picking up a parcel|Codes and lockers|package delivery courier locker code
W 快递|parcel, courier;取|to pick up;取件码|pick-up code;快递柜|parcel locker;寄|to send;签收|to sign for;单号|tracking number;收件人|recipient
P 我来取快递。|I've come to pick up a parcel.;取件码是多少？|What's the pick-up code?;快递到了吗？|Has the parcel arrived?;请放在快递柜里。|Please put it in the locker.;我想寄一个包裹。|I'd like to send a package.;几天能到？|How many days will it take?
T Every estate has one|Parcels usually go to a locker or a small shop near your building, and you get a code by phone.|快递在楼下。|The parcel is downstairs.
@bookshop|In the bookshop|Finding a good read|book novel dictionary read
W 书店|bookshop;小说|novel;词典|dictionary;杂志|magazine;作者|author;页|page;有意思|interesting;本|copy (of a book)
P 我想找一本小说。|I'm looking for a novel.;有没有简单一点儿的？|Is there an easier one?;这本书有拼音吗？|Does this book have pinyin?;这本很有意思。|This one is interesting.;汉语书在几楼？|Which floor are the Chinese books on?;可以坐着看吗？|May I sit and read?
T Graded readers|Ask for 分级读物: real stories that use only the first few hundred characters.|我要一本分级读物。|I'd like a graded reader.
@gifts|Choosing a present|What do you give?|present gift wrap surprise
W 礼物|present;送|to give;包装|to wrap;水果|fruit;茶叶|tea;惊喜|surprise;贺卡|greeting card;心意|kind thought
P 送他什么好呢？|What shall we give him?;她喜欢什么？|What does she like?;请帮我包装一下。|Please wrap it for me.;一点儿小心意。|Just a little something.;你太客气了！|You shouldn't have!;我很喜欢，谢谢！|I love it, thank you!
T Not a clock|送钟, “to give a clock”, sounds like attending a funeral. Fruit and tea are safe.|送水果最好。|Fruit is the best gift.
@electronics|In the phone shop|Chargers and SIM cards|phone charger sim data computer battery
W 手机|mobile phone;充电器|charger;充电宝|power bank;手机卡|SIM card;流量|mobile data;屏幕|screen;电池|battery;修|to repair
P 我的手机没电了。|My phone is out of battery.;我想办一张手机卡。|I'd like to get a SIM card.;一个月多少流量？|How much data per month?;屏幕碎了，能修吗？|The screen is cracked. Can you repair it?;多长时间能修好？|How long will the repair take?;可以借个充电宝吗？|Can I borrow a power bank?
T Rent a battery|Restaurants and shops have boxes of 充电宝 that you rent by scanning a code.|哪儿有充电宝？|Where can I find a power bank?
@convenience|At the convenience store|Open all night|kiosk shop snack water heat
W 便利店|convenience store;矿泉水|mineral water;饭团|rice ball;关东煮|simmered snacks;加热|to heat up;吸管|straw;冰|ice-cold;二十四小时|24 hours
P 需要加热吗？|Shall I heat it up?;帮我加热一下。|Please heat it up.;有冰的吗？|Do you have a cold one?;再来一瓶水。|And a bottle of water.;给我一根吸管。|A straw, please.;你们几点关门？|What time do you close?
T Cold isn't the default|Water and beer may come at room temperature. Ask for 冰的.|我要冰的。|I'd like a cold one.
`],
["Getting around","taxi",["taxi"],`
@metro|On the metro|Lines and exits|subway underground station line change
W 地铁|metro;地铁站|metro station;号线|line number;换乘|to change;出口|exit;安检|security check;下一站|next stop;方向|direction
P 去天安门怎么走？|How do I get to Tiananmen?;坐一号线。|Take line one.;在哪儿换乘？|Where do I change?;从A口出去。|Take exit A.;还有几站？|How many more stops?;请先下后上。|Let people off first, please.
T Bags through the scanner|At every station your bag goes through 安检. Take drinks out if they ask.|请过安检。|Security check, please.
@bus|Taking the bus|Around the city|public transport stop driver card
W 公交车|bus;公交站|bus stop;司机|driver;路|route number;刷卡|to swipe a card;座位|seat;上车|to get on;下车|to get off
P 这路车到火车站吗？|Does this bus go to the railway station?;坐几路车？|Which bus should I take?;在哪儿下车？|Where do I get off?;到了请告诉我。|Please tell me when we get there.;下车吗？|Are you getting off?;您坐这儿吧。|Please, have my seat.
T Asking to get past|On a full bus, “下车吗？” means “are you getting off?”. If not, let the person through.|我不下，你先过。|I'm not, you go ahead.
@highspeed|The high-speed train|Across the country fast|rail station platform carriage ticket
W 高铁|high-speed train;火车站|railway station;检票|ticket check;站台|platform;车厢|carriage;靠窗|window seat;行李|luggage;晚点|to be delayed
P 高铁几点开？|What time does the train leave?;在哪儿检票？|Where is the ticket check?;你坐错位子了。|You're in the wrong seat.;这是我的座位。|This is my seat.;到上海要四个半小时。|It takes four and a half hours to Shanghai.;火车晚点了。|The train is delayed.
T Your passport is your ticket|There's no paper ticket. You enter with the ID you booked with.|请出示护照。|Please show your passport.
@tickets|Buying train tickets|Dates and seats|book rail seat class sold out
W 车票|ticket;票价|fare;二等座|second-class seat;一等座|first-class seat;单程|single;往返|return;改签|to change a ticket;退票|to refund a ticket
P 我要一张去西安的票。|A ticket to Xi'an, please.;明天早上的。|For tomorrow morning.;还有票吗？|Are there any tickets left?;卖完了。|They're sold out.;我想改签。|I'd like to change my ticket.;请给我靠窗的。|A window seat, please.
T Holidays sell out|Around Spring Festival and in the first week of October, tickets go within minutes.|国庆节的票很难买。|Tickets for National Day are hard to get.
@directions|Asking for directions|Left, right, straight on|way map lost street corner where
W 路口|crossroads;左边|left side;右边|right side;一直|straight on;拐|to turn;对面|opposite;附近|nearby;迷路|to get lost
P 请问，洗手间在哪儿？|Excuse me, where is the toilet?;一直往前走。|Go straight on.;到路口往左拐。|Turn left at the crossroads.;在银行对面。|It's opposite the bank.;走路要多久？|How long is it on foot?;我迷路了。|I'm lost.
T 请问 opens doors|Begin with 请问, “may I ask”, before any question to a stranger.|请问，这是南京路吗？|Excuse me, is this Nanjing Road?
@airport|At the airport|Check-in and gate|flight plane passport boarding security
W 飞机|plane;航班|flight;登机口|gate;登机牌|boarding pass;护照|passport;托运|to check in luggage;起飞|to take off;海关|customs
P 在哪儿办登机手续？|Where do I check in?;我要托运一个箱子。|I'd like to check in one suitcase.;请给我靠过道的座位。|An aisle seat, please.;登机口在哪儿？|Where is the gate?;航班取消了。|The flight has been cancelled.;一路平安！|Have a safe trip!
T Power banks stay with you|充电宝 go in your hand luggage, and staff do check.|箱子里有充电宝吗？|Is there a power bank in the suitcase?
@sharedbike|Shared bikes|Scan and ride|bicycle rent helmet lock app
W 共享单车|shared bike;自行车|bicycle;骑|to ride;扫码|to scan a code;开锁|to unlock;关锁|to lock;刹车|brake;头盔|helmet
P 我们骑车去吧。|Let's go by bike.;怎么开锁？|How do I unlock it?;先扫码。|Scan the code first.;这辆车坏了。|This bike is broken.;可以停在这儿吗？|Can I leave it here?;骑慢一点儿。|Ride a bit slower.
T 骑 or 坐|You 骑 anything you sit astride, like a bike or a horse. You 坐 buses, trains and planes.|我不会骑马。|I can't ride a horse.
@driving|Driving a car|Roads and petrol|car licence petrol traffic motorway park
W 开车|to drive;驾照|driving licence;加油站|petrol station;高速公路|motorway;堵车|traffic jam;停车场|car park;红灯|red light;罚款|fine
P 你会开车吗？|Can you drive?;前面堵车了。|There's a traffic jam ahead.;我们得加油了。|We need to fill up.;请加满。|Fill it up, please.;这儿能停车吗？|Can I park here?;开车别看手机。|Don't look at your phone while driving.
T A Chinese licence|Foreign and international licences aren't enough in mainland China. You need a local one.|我没有中国驾照。|I don't have a Chinese licence.
`],
["Travel","travel",[],`
@hotel|Checking in at a hotel|Rooms and keys|room reservation night breakfast reception
W 酒店|hotel;前台|reception;房间|room;房卡|key card;单人间|single room;双人间|double room;入住|to check in;退房|to check out
P 我预订了一个房间。|I've booked a room.;请给我看一下护照。|May I see your passport?;住几个晚上？|How many nights are you staying?;有早餐吗？|Is there breakfast?;几点退房？|What time is check-out?;房间在八楼。|The room is on the eighth floor.
T A deposit|Hotels may take a 押金 when you arrive and give it back when you leave.|押金可以退吗？|Is the deposit refundable?
@hotelproblem|A problem with the room|Noise, heat, no water|complaint broken shower noise towel
W 空调|air conditioner;热水|hot water;毛巾|towel;吵|noisy;灯|light;脏|dirty;打扫|to clean;换房间|to change rooms
P 空调坏了。|The air conditioner is broken.;没有热水。|There's no hot water.;隔壁太吵了。|It's too noisy next door.;可以换个房间吗？|Can I change rooms?;请再给我一条毛巾。|Another towel, please.;房卡打不开门。|The key card doesn't open the door.
T 打不开|Put 不 in the middle to say you can't manage something: 打开, 打不开.|窗户打不开。|The window won't open.
@sights|Seeing the sights|The Great Wall and more|tourist guide tour ticket famous palace
W 景点|sight;长城|the Great Wall;故宫|the Forbidden City;导游|guide;门票|entrance ticket;地图|map;参观|to visit;有名|famous
P 门票多少钱？|How much is the entrance ticket?;学生有优惠吗？|Is there a discount for students?;有英文导游吗？|Is there an English-speaking guide?;可以帮我们拍张照吗？|Could you take a photo of us?;人太多了！|There are too many people!;这里真美。|It's really beautiful here.
T People mountain, people sea|人山人海 describes a huge crowd. You'll need it on public holidays.|长城上人山人海。|The Great Wall is packed.
@climb|Climbing a mountain|Steps to the top|hike nature walk view cable car
W 爬山|to climb a mountain;山顶|summit;缆车|cable car;台阶|steps;风景|scenery;日出|sunrise;休息|to rest;加油|keep going!
P 我们几点出发？|What time do we set off?;还有多远？|How much further is it?;我爬不动了。|I can't climb any further.;休息一会儿吧。|Let's rest for a while.;坐缆车上去吧。|Let's take the cable car up.;风景太美了！|The view is gorgeous!
T Stairs, not paths|Famous mountains have thousands of stone steps. Bring water, and go early for the sunrise.|我们去看日出。|We're going to see the sunrise.
@museum|At the museum|History and art|art painting exhibition ticket history
W 博物馆|museum;展览|exhibition;历史|history;艺术|art;画|painting;免费|free of charge;入口|entrance;存包|to leave a bag
P 博物馆几点开门？|What time does the museum open?;星期一不开门。|It's closed on Mondays.;需要预约吗？|Do I need to book?;这里可以拍照吗？|May I take photos here?;请不要摸。|Please don't touch.;这幅画有三百年了。|This painting is three hundred years old.
T Free, but booked|Many museums are free, but you have to reserve a time with your passport number.|我已经预约了。|I've already booked.
@luggage|Lost luggage|Where is my suitcase?|suitcase bag missing airport claim
W 行李|luggage;箱子|suitcase;丢|to lose;颜色|colour;标签|label;填表|to fill in a form;联系|to contact;找到|to find
P 我的行李没到。|My luggage hasn't arrived.;箱子是什么颜色的？|What colour is the suitcase?;一个蓝色的大箱子。|A big blue suitcase.;请填一下这张表。|Please fill in this form.;找到了我们联系您。|We'll contact you when we find it.;请送到我的酒店。|Please deliver it to my hotel.
T 找 and 找到|找 is to look for, 找到 is to find. The 到 shows success.|我找到了！|I found it!
@holiday|Planning a trip|Where shall we go?|vacation plan travel book weekend
W 旅游|to travel;计划|plan;放假|to have a holiday;机票|plane ticket;海边|seaside;南方|the south;打算|to intend;一起|together
P 放假你打算去哪儿？|Where are you going for the holiday?;我想去云南。|I'd like to go to Yunnan.;你去过几个城市？|How many cities have you been to?;我们一起去吧！|Let's go together!;什么时候去最好？|When is the best time to go?;我还没决定。|I haven't decided yet.
T 去过 for places you've been|Put 过 after the verb for an experience.|我去过两次。|I've been there twice.
`],
["At home","flat",["flat"],`
@moving|Moving house|Boxes and helping hands|move boxes new house van
W 搬家|to move house;箱子|box;家具|furniture;沙发|sofa;重|heavy;帮忙|to help;电梯|lift;新家|new home
P 我下个星期搬家。|I'm moving next week.;你能来帮忙吗？|Can you come and help?;这个箱子很重。|This box is heavy.;沙发放在哪儿？|Where does the sofa go?;小心，别碰坏了。|Careful, don't damage it.;欢迎来我的新家！|Welcome to my new home!
T Which floor?|Older buildings of six floors often have no lift. Ask before you move in.|没有电梯怎么办？|What if there's no lift?
@cleaning|Cleaning the house|Sweep, mop, tidy|clean dust tidy chores
W 打扫|to clean;扫地|to sweep the floor;拖地|to mop;擦|to wipe;垃圾|rubbish;干净|clean;脏|dirty;整理|to tidy
P 今天谁打扫？|Who's cleaning today?;我扫地，你擦桌子。|I'll sweep, you wipe the table.;房间太乱了。|The room is a mess.;请把窗户擦干净。|Please clean the windows.;地还没干。|The floor isn't dry yet.;终于干净了！|Clean at last!
T Shoes off|At the door, take off your shoes. Your host will hand you slippers.|请换拖鞋。|Please put on slippers.
@laundry|Doing the laundry|Washing and drying|wash clothes iron dry stain
W 洗衣服|to do the laundry;洗衣机|washing machine;洗衣液|liquid detergent;晾|to hang out to dry;湿|wet;干|dry;熨|to iron;干洗|to dry-clean
P 我要洗衣服。|I have to do the laundry.;洗衣机怎么用？|How does the washing machine work?;衣服洗好了。|The washing is done.;帮我晾一下。|Please hang it up for me.;还是湿的。|It's still wet.;这件要干洗。|This one needs dry-cleaning.
T Balcony, not dryer|Hardly anyone has a dryer. Clothes hang on the balcony, 阳台.|衣服在阳台上。|The clothes are on the balcony.
@repair|Something is broken|Calling a repair person|leak repair plumber electricity tap
W 坏了|broken;修理|to repair;水管|water pipe;漏水|to leak;停电|power cut;马桶|toilet;师傅|repair man;物业|building management
P 水管漏水了。|The pipe is leaking.;马桶堵了。|The toilet is blocked.;家里停电了。|The power is out at home.;什么时候能来修？|When can you come and fix it?;给物业打个电话。|Call the building management.;修好了！|It's fixed!
T 物业 first|Most estates have a management office, 物业, that sends someone for small repairs.|我去找物业。|I'll go to the management office.
@noise|Noisy neighbours|A friendly complaint|loud music party quiet upstairs
W 邻居|neighbour;楼上|upstairs;声音|sound;吵|noisy;安静|quiet;音乐|music;小声|quietly;睡觉|to sleep
P 不好意思，声音有点儿大。|Sorry, it's a bit loud.;可以小声一点儿吗？|Could you be a bit quieter?;我睡不着。|I can't sleep.;对不起，我没注意。|Sorry, I didn't realise.;孩子在睡觉。|The child is asleep.;以后不会了。|It won't happen again.
T 不好意思 softens it|It means “I'm embarrassed” and works for “excuse me” and small apologies.|不好意思，打扰了。|Sorry to bother you.
@internet|Getting internet|Wifi that works|wifi router connection password
W 网络|network;无线网|wifi;密码|password;信号|signal;路由器|router;断|to cut out;连接|to connect;上网|to go online
P 无线网密码是多少？|What's the wifi password?;我连不上网。|I can't get online.;网速太慢了。|The connection is too slow.;信号不好。|The signal is bad.;重启一下路由器。|Restart the router.;现在好了。|It's working now.
T Different apps|Many foreign sites and apps don't work in mainland China. Sort out what you need before you travel.|这个网站打不开。|This website won't open.
@housemates|Living with housemates|Sharing a kitchen|flatmate share room kitchen rules
W 室友|housemate;合租|to share a flat;厨房|kitchen;冰箱|fridge;洗碗|to wash up;水电费|water and electricity bill;轮流|to take turns;规定|rule
P 今天轮到谁洗碗？|Whose turn is it to wash up?;这是谁的牛奶？|Whose milk is this?;我可以用一下吗？|May I use it for a moment?;水电费怎么分？|How do we split the bills?;晚上我朋友要来。|A friend of mine is coming tonight.;一起吃饭吧！|Let's eat together!
T 一下 makes it light|Add 一下 after a verb for “for a moment”. It turns an order into a small favour.|等一下！|Wait a moment!
@rubbish|Rubbish and recycling|Which bin?|waste bin garbage sort recycle
W 垃圾|rubbish;垃圾桶|bin;分类|to sort;厨余垃圾|food waste;可回收|recyclable;塑料|plastic;纸|paper;扔|to throw away
P 垃圾扔在哪儿？|Where do I throw the rubbish?;这是什么垃圾？|What kind of rubbish is this?;瓶子可以回收。|Bottles can be recycled.;请分类。|Please sort it.;我下楼扔垃圾。|I'm going down to take out the rubbish.;别乱扔垃圾。|Don't litter.
T Sorting is serious|In cities such as Shanghai, rubbish is sorted into four bins, often at fixed hours.|几点可以扔垃圾？|What time can I take out the rubbish?
`],
["Health","doctor",["doctor"],`
@pharmacy|At the pharmacy|Medicine and advice|medicine tablet drug painkiller cold
W 药店|pharmacy;感冒药|cold medicine;止痛药|painkiller;片|tablet;次|time (how often);饭后|after meals;咳嗽|to cough;嗓子|throat
P 我想买感冒药。|I'd like some cold medicine.;有没有止痛药？|Do you have painkillers?;一天吃几次？|How many times a day?;一天三次，一次两片。|Three times a day, two tablets each time.;饭前还是饭后吃？|Before or after meals?;我嗓子疼。|I have a sore throat.
T Medicine is eaten|In Chinese you “eat” medicine: 吃药.|你吃药了吗？|Have you taken your medicine?
@dentist|At the dentist|Check-ups and toothache|tooth teeth pain filling
W 牙医|dentist;牙|tooth;牙疼|toothache;洗牙|to have teeth cleaned;补牙|to fill a tooth;拔牙|to pull a tooth;麻药|anaesthetic;刷牙|to brush teeth
P 我牙疼。|I have toothache.;哪颗牙疼？|Which tooth hurts?;张开嘴。|Open your mouth.;要补牙。|You need a filling.;会疼吗？|Will it hurt?;两个小时不要吃东西。|Don't eat anything for two hours.
T 颗 for small round things|Teeth, stars and beans are counted with 颗.|我有一颗坏牙。|I have a bad tooth.
@hospital|At the hospital|Registering and tests|operation nurse ward test register
W 医院|hospital;挂号|to register;护士|nurse;检查|examination;抽血|to take blood;住院|to stay in hospital;手术|operation;结果|result
P 在哪儿挂号？|Where do I register?;您挂什么科？|Which department do you need?;要抽血检查。|You need a blood test.;什么时候出结果？|When will the results be ready?;需要住院吗？|Do I have to stay in hospital?;早日康复！|Get well soon!
T Register first|You see a doctor at the hospital, even for small things. First pay to register, 挂号, then wait for your number.|我要挂内科。|I'd like to register for internal medicine.
@emergency|In an emergency|Calling for help|ambulance fire police help accident
W 救命|help!;救护车|ambulance;警察|police officer;着火|to catch fire;受伤|to be injured;危险|dangerous;报警|to call the police;快|quick
P 救命！|Help!;快叫救护车！|Call an ambulance, quickly!;着火了！|Fire!;有人受伤了。|Someone is injured.;我们在人民公园门口。|We're at the entrance of People's Park.;别动！|Don't move!
T Three numbers|In mainland China: 120 for an ambulance, 119 for fire, 110 for the police.|请打一二〇。|Please call 120.
@injury|I've hurt myself|Cuts, falls and bruises|cut fall burn bandage plaster ankle
W 摔倒|to fall over;流血|to bleed;创可贴|plaster;脚踝|ankle;膝盖|knee;肿|swollen;骨折|fracture;疼|to hurt
P 我摔倒了。|I fell over.;我的手流血了。|My hand is bleeding.;有创可贴吗？|Do you have a plaster?;脚踝肿了。|My ankle is swollen.;能动吗？|Can you move it?;最好去医院看看。|You'd better have it looked at in hospital.
T 被 for things done to you|被 marks who or what did it: “by a dog”, “by a car”.|我被狗咬了。|I was bitten by a dog.
@stress|Stress and rest|Taking care of yourself|sleep busy tired mental relax
W 压力|pressure;放松|to relax;失眠|to have insomnia;熬夜|to stay up late;健康|health;散步|to take a walk;心情|mood;忙|busy
P 最近压力很大。|I've been under a lot of pressure lately.;我昨晚没睡好。|I didn't sleep well last night.;早点儿睡吧。|Go to bed early.;出去散散步。|Go out for a walk.;想聊聊吗？|Do you want to talk?;别太累了。|Don't wear yourself out.
T 多喝热水|“Drink more hot water” is the famous cure for everything. It's meant kindly.|多喝热水，早点儿休息。|Drink plenty of hot water and rest early.
@optician|At the optician|Eyes and glasses|glasses eye test lenses see
W 眼镜|glasses;眼镜店|optician's;隐形眼镜|contact lenses;近视|short-sighted;视力|eyesight;镜框|frame;清楚|clear;配|to have made
P 我想配一副眼镜。|I'd like to get a pair of glasses.;先检查一下视力。|Let's test your eyesight first.;看得清楚吗？|Can you see clearly?;我看不清楚。|I can't see clearly.;这个镜框适合你。|This frame suits you.;一个小时就好。|It'll be ready in an hour.
T 副 for sets|Glasses, gloves and playing cards come in 副.|一副太阳镜|a pair of sunglasses
@tcm|Chinese medicine|Pulse, herbs and needles|traditional acupuncture herbs massage
W 中医|Chinese medicine;中药|herbal medicine;针灸|acupuncture;按摩|massage;号脉|to take the pulse;舌头|tongue;苦|bitter;拔罐|cupping
P 你看过中医吗？|Have you ever seen a Chinese doctor?;伸出舌头。|Stick out your tongue.;我给你号号脉。|Let me take your pulse.;中药很苦。|Herbal medicine is very bitter.;针灸疼吗？|Does acupuncture hurt?;少吃凉的。|Eat fewer cold things.
T Hot and cold foods|Food is “hot” or “cold” by nature, not by temperature. Lychees are hot, watermelon is cold.|西瓜是凉的。|Watermelon is a cooling food.
`],
["Work and study","work",[],`
@interview|A job interview|Getting the job|job application cv apply experience
W 面试|interview;简历|CV;经验|experience;公司|company;职位|position;工资|salary;申请|to apply;能力|ability
P 我明天有面试。|I have an interview tomorrow.;请介绍一下自己。|Please introduce yourself.;我有五年工作经验。|I have five years' work experience.;你为什么想来我们公司？|Why do you want to join our company?;什么时候可以上班？|When can you start?;我们会通知你。|We'll let you know.
T Modest and prepared|Say what you've done, and thank them for their time.|谢谢您的时间。|Thank you for your time.
@firstday|First day at work|Meeting your colleagues|new job colleague office desk start
W 同事|colleague;经理|manager;办公室|office;办公桌|desk;会议室|meeting room;打卡|to clock in;新人|newcomer;部门|department
P 我是新来的。|I'm new here.;这是你的办公桌。|This is your desk.;我带你看看。|I'll show you around.;中午一起吃饭吧。|Let's have lunch together.;几点上班？|What time does work start?;请多关照。|I look forward to working with you.
T Titles, not first names|Call your boss by surname and title: 王经理, 李总.|李总，早上好！|Good morning, Director Li!
@meeting|In a meeting|Plans and opinions|agenda discuss decision team
W 会议|meeting;讨论|to discuss;意见|opinion;方案|plan;同意|to agree;决定|to decide;总结|to sum up;重点|main point
P 我们开始吧。|Let's start.;今天讨论三个问题。|Today we'll discuss three questions.;大家有什么意见？|What does everyone think?;我同意。|I agree.;我补充一点。|I'd like to add something.;今天就到这儿。|That's all for today.
T A quiet no|“再考虑一下” (let's think about it) often means no.|我们再考虑一下。|We'll think it over.
@phonecall|Making a phone call|Business calls|telephone call answer message speak
W 打电话|to make a call;接电话|to answer the phone;挂|to hang up;留言|to leave a message;占线|line is busy;分机|extension;稍等|one moment;回电话|to call back
P 喂，你好！|Hello?;请问王经理在吗？|Is Manager Wang in, please?;他不在，您是哪位？|He isn't here. Who's calling?;请稍等。|One moment, please.;我等会儿再打。|I'll call again later.;请让他给我回电话。|Please ask him to call me back.
T 喂 on the phone|Phone calls start with 喂. Said with a rising tone, it's friendly.|喂，哪位？|Hello, who is it?
@email|Emails and messages|Files, replies and WeChat|mail letter reply attachment wechat
W 邮件|email;附件|attachment;发|to send;收到|received;回复|to reply;文件|file;微信|WeChat;群|group chat
P 我给你发邮件。|I'll send you an email.;请看附件。|Please see the attachment.;收到，谢谢。|Received, thanks.;加个微信吧。|Let's add each other on WeChat.;我扫你还是你扫我？|Shall I scan you or you scan me?;请尽快回复。|Please reply as soon as possible.
T 收到 is enough|At work, a one-word 收到 confirms that you've read a message.|收到！|Got it!
@sick|Calling in sick|I can't come today|ill absent work flu fever
W 生病|to be ill;请病假|to take sick leave;发烧|to have a fever;感冒|to have a cold;拉肚子|to have diarrhoea;休息|to rest;医生|doctor;好多了|much better
P 我生病了，今天不能上班。|I'm ill and can't come to work today.;我想请一天病假。|I'd like to take a day of sick leave.;你去看医生了吗？|Have you seen a doctor?;医生让我休息两天。|The doctor told me to rest for two days.;好好休息。|Have a good rest.;我好多了。|I feel much better.
T Keep the note|Employers usually ask for a doctor's note, 病假条.|我有病假条。|I have a doctor's note.
@leave|Asking for time off|Holidays and days off|holiday vacation day off request
W 请假|to ask for leave;年假|annual leave;几天|a few days;批准|to approve;安排|to arrange;代替|to stand in for;原因|reason;回来|to come back
P 我想请三天假。|I'd like to take three days off.;从星期三到星期五。|From Wednesday to Friday.;有什么事吗？|Is something the matter?;我要回老家。|I'm going back to my home town.;没问题，注意安全。|No problem, take care.;我的工作小李来做。|Xiao Li will do my work.
T 老家|Your 老家 is where your family comes from, even if you've never lived there.|你老家在哪儿？|Where is your family from?
@class|In Chinese class|Learning together|school course teacher homework language
W 上课|to have class;下课|class is over;作业|homework;练习|exercise;汉字|character;拼音|pinyin;声调|tone;复习|to revise
P 现在开始上课。|Class is starting.;请打开书，第十页。|Open your books at page ten, please.;老师，我有一个问题。|Teacher, I have a question.;这个字怎么写？|How do you write this character?;请跟我读。|Read after me, please.;今天的作业是什么？|What's today's homework?
T 老师 is a title|Call your teacher 老师, not by name.|谢谢老师！|Thank you, teacher!
@exam|Taking an exam|HSK and results|test hsk pass study score
W 考试|exam;准备|to prepare;通过|to pass;成绩|result;分|point, mark;难|difficult;容易|easy;水平|level
P 我下个月考试。|I have an exam next month.;你准备好了吗？|Are you ready?;听力太难了。|The listening part was too hard.;我通过了！|I passed!;考了多少分？|How many marks did you get?;祝你考试顺利！|Good luck with your exam!
T HSK|The HSK is the official Chinese test. Its first levels need only a few hundred words.|我想考HSK二级。|I want to take HSK level two.
@overtime|A long day at work|Busy, busy, busy|deadline late project tired boss
W 加班|to work overtime;老板|boss;项目|project;完成|to finish;来得及|to have enough time;出差|to go on a business trip;奖金|bonus;辛苦|hard, tiring
P 今天又要加班。|I have to work late again today.;什么时候要？|When do you need it?;明天早上以前。|Before tomorrow morning.;来不及了！|There isn't enough time!;我下周去广州出差。|I'm going to Guangzhou on business next week.;大家辛苦了！|Well done, everyone!
T 来得及, 来不及|Will you make it in time? 得 says yes, 不 says no.|别急，来得及。|Don't rush, there's time.
`],
["People","neighbours",["neighbours"],`
@family|Talking about family|Who's who|mother father brother sister children parents
W 父母|parents;孩子|child;女儿|daughter;儿子|son;丈夫|husband;妻子|wife;外公|grandpa (mother's side);外婆|grandma (mother's side)
P 你家有几口人？|How many people are in your family?;我家有五口人。|There are five of us.;你有兄弟姐妹吗？|Do you have brothers and sisters?;我是独生子。|I'm an only child. (man);你结婚了吗？|Are you married?;我女儿三岁。|My daughter is three.
T 口 for family members|Family members are counted with 口, “mouth”: mouths to feed.|三口人|a family of three
@birthday|At a birthday party|Cake and noodles|party cake present celebrate age
W 生日|birthday;蛋糕|cake;蜡烛|candle;许愿|to make a wish;长寿面|long-life noodles;礼物|present;祝|to wish;派对|party
P 生日快乐！|Happy birthday!;祝你身体健康！|I wish you good health!;许个愿吧。|Make a wish.;吹蜡烛！|Blow out the candles!;我们来切蛋糕。|Let's cut the cake.;谢谢大家来。|Thank you all for coming.
T Long noodles, long life|Alongside cake, you eat a bowl of 长寿面. Don't bite them short.|过生日要吃面条。|You eat noodles on your birthday.
@wedding|At a wedding|Red envelopes and toasts|marry bride groom ceremony love
W 结婚|to get married;婚礼|wedding;新娘|bride;新郎|groom;红包|red envelope;喜糖|wedding sweets;敬酒|to toast;幸福|happiness
P 恭喜恭喜！|Congratulations!;新娘真漂亮！|The bride is so beautiful!;祝你们幸福！|I wish you happiness!;你们是怎么认识的？|How did you two meet?;红包给多少合适？|How much should I put in the envelope?;来，喝一杯！|Come, let's have a drink!
T Lucky numbers|Give money in even amounts with a 6 or 8, never with a 4, which sounds like “death”.|六百六十六块|six hundred and sixty-six yuan
@baby|A new baby|Visiting the parents|born birth pregnant newborn visit
W 宝宝|baby;怀孕|pregnant;出生|to be born;男孩|boy;女孩|girl;抱|to hold, to hug;尿布|nappy;满月|one month old
P 恭喜你当妈妈了！|Congratulations on becoming a mum!;男孩还是女孩？|A boy or a girl?;宝宝叫什么名字？|What's the baby's name?;我可以抱抱她吗？|May I hold her?;眼睛像爸爸。|He has his dad's eyes.;他睡着了。|He's fallen asleep.
T The first month|New mothers rest at home for a month, 坐月子. Families celebrate when the baby is a month old.|她在坐月子。|She's in her month of rest.
@dating|Going on a date|Nerves and butterflies|love relationship romantic boyfriend girlfriend
W 约会|date;男朋友|boyfriend;女朋友|girlfriend;喜欢|to like;爱|to love;单身|single;牵手|to hold hands;浪漫|romantic
P 你有男朋友吗？|Do you have a boyfriend?;周末想一起看电影吗？|Would you like to see a film at the weekend?;你今天真好看。|You look lovely today.;我喜欢你。|I like you.;做我女朋友吧。|Be my girlfriend.;到家告诉我。|Tell me when you're home.
T 520|五二〇 (wǔ èr líng) sounds a bit like 我爱你. The 20th of May is a day for couples.|五月二十号快乐！|Happy 20th of May!
@plans|Making plans|When are you free?|invite meet free appointment weekend
W 有空|to be free;见面|to meet;约|to arrange;一起|together;地方|place;时间|time;可以|can, okay;改天|another day
P 周六有空吗？|Are you free on Saturday?;几点见？|What time shall we meet?;在哪儿见面？|Where shall we meet?;六点，老地方。|Six o'clock, the usual place.;不好意思，我有事。|Sorry, I have something on.;不见不散！|See you there, don't leave without me!
T 改天 may never come|“改天吧” (another day) is often just a gentle no.|改天一起吃饭。|Let's have a meal some time.
@sorry|Saying sorry|Making it right|apologise apology mistake forgive
W 对不起|sorry;抱歉|to be sorry (formal);错|wrong, mistake;故意|on purpose;误会|misunderstanding;原谅|to forgive;忘|to forget;没事|it's nothing
P 真对不起！|I'm really sorry!;是我的错。|It's my fault.;我不是故意的。|I didn't do it on purpose.;这是个误会。|It's a misunderstanding.;请原谅我。|Please forgive me.;没事，别放在心上。|It's nothing, don't worry about it.
T 不好意思 or 对不起|不好意思 is for small things, like being two minutes late. 对不起 is a real apology.|不好意思，我来晚了。|Sorry I'm late.
@compliments|Giving compliments|Kind words|nice praise beautiful well done
W 厉害|impressive;漂亮|beautiful;棒|great;聪明|clever;好听|nice to hear;好看|good-looking;进步|progress;哪里|not at all
P 你的中文真好！|Your Chinese is really good!;哪里哪里。|Oh, not at all.;你太厉害了！|You're amazing!;这件衣服很适合你。|These clothes really suit you.;你做的菜真好吃。|Your cooking is delicious.;你进步很大。|You've made a lot of progress.
T Turning praise away|The modest answer to a compliment is 哪里哪里 (“where, where?”) or 过奖了. A simple 谢谢 is fine too.|您过奖了。|You flatter me.
@opinions|Giving your opinion|Agree or disagree|think agree disagree believe
W 觉得|to think, to feel;认为|to believe (formal);同意|to agree;对|right;不一定|not necessarily;可能|maybe;当然|of course;道理|reason, sense
P 你觉得怎么样？|What do you think?;我觉得不错。|I think it's quite good.;你说得对。|You're right.;我不这么觉得。|I don't think so.;有道理。|That makes sense.;看情况吧。|It depends.
T Soften it with 觉得|Starting with 我觉得 makes any opinion gentler.|我觉得有点儿贵。|I think it's a bit expensive.
`],
["Free time","free",[],`
@cinema|At the cinema|Films and popcorn|film movie ticket seat watch
W 电影|film;电影院|cinema;电影票|film ticket;座位|seat;字幕|subtitles;爆米花|popcorn;好看|good, worth watching;演员|actor
P 最近有什么好电影？|Are there any good films on?;两张七点的票。|Two tickets for seven o'clock.;有英文字幕吗？|Are there English subtitles?;坐前面还是后面？|Front or back?;电影快开始了。|The film is about to start.;我觉得有点儿无聊。|I found it a bit boring.
T Subtitles everywhere|Nearly every film and series has Chinese subtitles, because accents differ so much. They're great for learning.|我看字幕学中文。|I learn Chinese from subtitles.
@gym|At the gym|Moving and sweating|sport fitness training yoga swim run
W 健身房|gym;运动|to exercise, sport;跑步|to run;瑜伽|yoga;教练|coach;会员|member;出汗|to sweat;减肥|to lose weight
P 你喜欢什么运动？|What sport do you like?;我每天跑步。|I run every day.;我想办一张会员卡。|I'd like to become a member.;更衣室在哪儿？|Where are the changing rooms?;我不行了，休息一下。|I'm done for. Let me rest.;坚持！|Keep it up!
T 打 or 踢|Hand sports use 打, football uses 踢.|他打网球，我踢足球。|He plays tennis, I play football.
@basketball|Watching a match|Cheer them on|sport football game team score
W 比赛|match;篮球|basketball;足球|football;球队|team;球迷|fan;赢|to win;输|to lose;比分|score
P 今晚有比赛。|There's a match tonight.;谁赢了？|Who won?;几比几？|What's the score?;二比一。|Two to one.;好球！|Great shot!;我们输了，太可惜了。|We lost, what a pity.
T 加油 is the chant|Everyone in the stadium shouts 加油 with the name of the team.|中国队，加油！|Come on, China!
@karaoke|A night of karaoke|Grab the microphone|sing song music party ktv
W 唱歌|to sing;歌|song;话筒|microphone;点歌|to choose a song;歌词|lyrics;跑调|to sing out of tune;鼓掌|to clap;拿手|to be good at
P 我们去唱歌吧！|Let's go and sing!;你想唱什么歌？|What do you want to sing?;我唱得不好。|I don't sing well.;你先唱。|You go first.;再来一首！|One more song!;你唱得真好听！|You sing beautifully!
T Private rooms|You hire a room with friends, order snacks and sing for hours. Nobody minds if you're bad.|没关系，随便唱。|It doesn't matter, just sing.
@hobbies|Talking about hobbies|What do you like doing?|hobby like interests music reading games
W 爱好|hobby;看书|to read;听音乐|to listen to music;画画|to paint, to draw;拍照|to take photos;打游戏|to play video games;钓鱼|to go fishing;旅行|to travel
P 你有什么爱好？|What are your hobbies?;我喜欢画画。|I like painting.;你周末做什么？|What do you do at weekends?;在家打游戏。|I play games at home.;你学了多久？|How long have you been learning?;我也喜欢！|I like that too!
T 得 for how well|Put 得 after the verb to say how you do it.|他画得很好。|He paints very well.
@park|A morning in the park|Tai chi and dancing|taichi dance exercise chess walk outside
W 公园|park;太极拳|tai chi;广场舞|square dancing;下棋|to play chess;散步|to walk;锻炼|to exercise;退休|to retire;空气|air
P 早上公园里很热闹。|The park is lively in the morning.;我能跟你们一起练吗？|May I practise with you?;慢一点儿，别着急。|Slowly, no hurry.;你会下象棋吗？|Can you play Chinese chess?;每天早上六点。|Every morning at six.;对身体很好。|It's good for your health.
T 热闹 is a compliment|热闹 means lively and full of people. For Chinese people that's usually a good thing.|这里真热闹！|It's so lively here!
@newyear|Spring Festival|The biggest holiday|chinese new year red envelope lantern dumplings
W 春节|Spring Festival;除夕|New Year's Eve;红包|red envelope;鞭炮|firecrackers;饺子|dumplings;春联|door couplets;团圆|to reunite;拜年|to pay a New Year visit
P 新年快乐！|Happy New Year!;恭喜发财！|Wishing you wealth!;红包拿来！|Hand over the red envelope!;你属什么？|What's your zodiac animal?;我属龙。|I'm a dragon.;年夜饭真丰盛！|What a rich New Year's Eve dinner!
T Fish is left over|You eat fish because 年年有余 (“something left every year”) sounds like “fish every year”.|年年有余！|May you have plenty every year!
@midautumn|The Moon Festival|Mooncakes under the moon|mid-autumn mooncake moon family lantern
W 中秋节|Mid-Autumn Festival;月饼|mooncake;月亮|moon;圆|round;家人|family;灯笼|lantern;甜|sweet;想念|to miss
P 中秋节快乐！|Happy Mid-Autumn Festival!;今晚的月亮真圆。|The moon is so round tonight.;尝尝这个月饼。|Try this mooncake.;有点儿甜。|It's a bit sweet.;我想家人了。|I miss my family.;我们一起看月亮。|Let's look at the moon together.
T Round means together|The full moon and round cakes stand for a family that is complete.|月圆人团圆。|The moon is full and people are together.
`],
["Services","post",["phone"],`
@bank|At the bank|Accounts and cards|money account card transfer exchange
W 银行|bank;账户|account;银行卡|bank card;密码|PIN, password;取钱|to withdraw money;存钱|to deposit money;转账|to transfer;换钱|to change money
P 我想开一个账户。|I'd like to open an account.;请取一个号。|Please take a number.;请输入密码。|Please enter your PIN.;我想换人民币。|I'd like to change money into yuan.;今天汇率是多少？|What's the exchange rate today?;请在这儿签字。|Please sign here.
T Bring your passport|For almost anything at a bank you need the passport itself, not a copy.|我带了护照。|I've brought my passport.
@mobilepay|Paying by phone|Scan here|wechat alipay qr code payment cash
W 微信支付|WeChat Pay;支付宝|Alipay;二维码|QR code;扫|to scan;付款|to pay;收款|to receive money;余额|balance;零钱|small change
P 可以用微信吗？|Can I use WeChat?;我扫您还是您扫我？|Shall I scan you or will you scan me?;付好了。|I've paid.;没收到。|It hasn't come through.;可以用现金吗？|Can I pay in cash?;网络不好，等一下。|The connection is bad, one moment.
T Even the fruit seller|From street stalls to taxis, everyone has a QR code. Link a foreign card in the app before you travel.|扫这儿。|Scan here.
@post|At the post office|Stamps and postcards|stamp letter mail package send
W 邮局|post office;邮票|stamp;信封|envelope;明信片|postcard;包裹|parcel;航空|by air;寄|to send;公斤|kilogram
P 我想寄一张明信片。|I'd like to send a postcard.;寄到哪里？|Where is it going?;寄到德国。|To Germany.;要贴多少钱的邮票？|How much postage does it need?;里面是什么？|What's inside?;要多长时间？|How long will it take?
T Chinese address order|A Chinese address runs from big to small: province, city, street, number, name.|北京市南京路八号|8 Nanjing Road, Beijing
@police|Registering with the police|Address and visa|visa residence passport register foreigner document
W 派出所|police station;登记|to register;签证|visa;护照|passport;居留证|residence permit;复印件|photocopy;照片|photo;延期|to extend
P 我来登记住宿。|I've come to register my address.;请出示护照和签证。|Your passport and visa, please.;我的签证快到期了。|My visa is about to expire.;需要什么材料？|Which documents do I need?;要两张照片。|You need two photos.;什么时候能拿？|When can I pick it up?
T Within 24 hours|In a hotel this happens for you. If you stay in a private home, register at the local police station within 24 hours.|我住在朋友家。|I'm staying at a friend's.
@hairdresser|At the hairdresser|Just a trim|haircut hair barber cut wash colour
W 理发店|hairdresser's;剪头发|to cut hair;洗头|to wash hair;短|short;刘海|fringe;染|to dye;吹|to blow-dry;样子|look, style
P 我想剪头发。|I'd like a haircut.;剪短一点儿。|A bit shorter.;别剪太短！|Don't cut it too short!;要不要先洗头？|Shall we wash it first?;跟这张照片一样。|Like in this photo.;好了，你看看怎么样？|Done. What do you think?
T Wash with massage|A wash often includes a long head massage. Enjoy it.|洗剪吹多少钱？|How much is a wash, cut and blow-dry?
`]
];
const OWN = LESSONS.slice();
const LIBRARY = THEMES.map(([name, icon, own, text]) => ({name, icon, lessons:[...own.map(id => OWN.find(l => l.id === id)), ...text.trim().split("\n@").map(b => {
  const [top, w, p, t] = b.replace(/^@/, "").split("\n"), [id, title, sub, find] = top.split("|"), [tt, body, hz, en] = t.slice(2).split("|");
  return {id, title, sub, find, words:w.slice(2).split(";"), phrases:p.slice(2).split(";"), tips:[[tt, body, hz + "|" + en]]};
})].map(l => Object.assign(l, {theme:name, icon}))}));
LESSONS.splice(0, LESSONS.length, ...LIBRARY.flatMap(t => t.lessons));
