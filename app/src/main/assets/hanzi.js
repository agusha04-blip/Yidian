// 120 first characters in 12 steps: character, meaning, how to remember it, example word, its meaning.
const STEPS = [
["Numbers",`一|one|One line.|一起|together
二|two|Two lines.|二月|February
三|three|Three lines.|三月|March
四|four|A window with two curtains. Four sides.|四月|April
五|five|Drawn with a few strokes that cross in the middle.|五月|May
六|six|A lid on two legs.|六月|June
七|seven|An upside-down European 7.|七月|July
八|eight|Something split in two.|八月|August
九|nine|A bent arm.|九月|September
十|ten|A plus sign.|十月|October`],
["People",`人|person|Two legs walking.|人们|people
大|big|A person with arms stretched wide.|大人|adult
小|small|Something tiny between two dots.|小时|hour
女|woman|A figure with crossed legs.|女人|woman
子|child|A baby in a wrap, arms out.|孩子|child
男|man|Strength (力) in the field (田).|男人|man
好|good|Woman (女) and child (子) together.|你好|hello
我|I, me|A hand holding a weapon: defending myself.|我们|we
你|you|The person sign 亻 is on the left.|你们|you (several)
他|he|Also starts with the person sign 亻.|他们|they`],
["Nature",`日|sun, day|A square sun with a spot in it.|日本|Japan
月|moon, month|A crescent moon.|月亮|moon
山|mountain|Three peaks.|爬山|to climb a mountain
水|water|A stream with splashes.|水果|fruit
火|fire|Flames with sparks.|火车|train
木|wood|A tree with branches and roots.|木头|wood
土|earth, soil|A shoot growing out of the ground.|土豆|potato
天|sky, day|One line above a big person (大).|今天|today
雨|rain|Drops behind a window.|下雨|to rain
风|wind|Air moving inside a sail.|台风|typhoon`],
["Little words",`是|to be|The sun (日) above, standing upright.|不是|is not
不|not|A bird that flies up and doesn't come back.|不好|not good
有|to have|A hand holding meat (月).|没有|to not have
在|at, in|Earth (土) in the corner: a place.|现在|now
的|'s, of|White (白) on the left.|我的|my, mine
了|done|A simple hook. Finished in two strokes.|好了|done, ready
吗|question word|A mouth (口) asks, 马 gives the sound.|好吗|okay?
这|this|The walking sign 辶 runs along the bottom.|这儿|here
那|that|The ear-shaped sign 阝 is on the right.|那儿|there
个|measure word|An umbrella on a stick.|一个|one (thing)`],
["The body",`口|mouth|An open mouth.|门口|doorway
手|hand|A hand with fingers.|手机|mobile phone
目|eye|An eye turned on its side.|目的|purpose
耳|ear|The outline of an ear.|耳朵|ear
心|heart|A heart with three drops.|开心|happy
头|head|Two dots above a big (大) body.|头发|hair
足|foot|A mouth (口) above a running foot.|足球|football
力|strength|A flexed arm.|努力|to work hard
身|body|A side view of a body.|身体|body, health
牙|tooth|Interlocking teeth.|牙医|dentist`],
["Places",`上|up, on|A mark above the line.|上班|to go to work
下|down, under|A mark below the line.|下班|to finish work
中|middle|A line right through the middle.|中国|China
门|door|A door frame.|大门|main gate
里|inside|A field (田) on earth (土).|里面|inside
外|outside|Evening (夕) and fortune-telling (卜).|外面|outside
家|home, family|A pig under a roof.|大家|everyone
国|country|Jade (玉) inside a border.|国家|country
左|left|A hand with a tool (工).|左边|left side
右|right|A hand with a mouth (口). You eat with the right.|右边|right side`],
["Food",`米|rice|Grains scattered around a cross.|米饭|cooked rice
饭|meal, rice|The food sign 饣 is on the left.|吃饭|to eat
茶|tea|Grass 艹, a person 人, a tree 木.|绿茶|green tea
肉|meat|Ribs inside a carcass.|牛肉|beef
鱼|fish|Head, scales and a tail line.|金鱼|goldfish
菜|vegetable, dish|Grass 艹 on top: it's a plant.|菜单|menu
果|fruit|Fruit on a tree (木).|苹果|apple
吃|to eat|A mouth (口) on the left.|好吃|tasty
喝|to drink|A mouth (口) again, wide open.|喝水|to drink water
面|noodles, face|A face with a nose in a frame.|面条|noodles`],
["Time",`年|year|A person carrying the harvest home.|今年|this year
今|now, today|A person (人) under a roof.|今晚|tonight
明|bright|Sun (日) and moon (月) together.|明天|tomorrow
早|early|The sun (日) just over the horizon.|早上|morning
晚|late, evening|The sun (日) on the left is slipping away.|晚上|evening
点|o'clock, dot|Four dots at the bottom.|一点|a little, one o'clock
分|minute, to divide|A knife (刀) splits something in two.|分钟|minute
时|time|The sun (日) measured by an inch (寸).|时间|time
号|number, date|A mouth (口) calling out a number.|几号|which date?
生|to be born, life|A plant growing from the soil.|学生|student`],
["Verbs",`看|to look|A hand (手) shading an eye (目).|看见|to see
听|to listen|A mouth (口) speaks, you listen.|好听|nice to hear
说|to speak|The speech sign 讠 is on the left.|说话|to talk
读|to read aloud|Speech 讠 again: you say it out loud.|读书|to study
写|to write|A cover with a pen moving under it.|写字|to write characters
走|to walk, to leave|Earth (土) with a foot stepping off.|走路|to walk
来|to come|Grain (米) with a line on top.|回来|to come back
去|to go|Earth (土) and a private corner (厶).|去年|last year
买|to buy|A head (头) with a hook on top.|买单|to pay the bill
开|to open|Two hands lifting the bar of a gate.|开门|to open the door`],
["Things",`书|book|A pen stroke running through pages.|看书|to read
车|car, vehicle|A cart seen from above, with its axle.|汽车|car
衣|clothes|A collar with two sleeves.|衣服|clothes
钱|money|The metal sign 钅 is on the left.|多少钱|how much money?
本|root, book counter|A tree (木) with its root marked.|本子|notebook
电|electricity|Lightning with a tail.|电话|phone
店|shop|A roof 广 over a stall.|书店|bookshop
路|road|A foot (足) on the left.|马路|road
票|ticket|West (西) over show (示).|车票|train or bus ticket
包|bag, to wrap|Something wrapped inside an arm.|钱包|wallet`],
["Describing",`多|many|Evening (夕) after evening: a lot.|多少|how many
少|few|Small (小) with a bit cut off.|不少|quite a few
高|tall|A tower with a roof and a gate.|高兴|happy
长|long|Long hair blowing in the wind.|长城|the Great Wall
白|white|A ray above the sun (日).|明白|to understand
红|red|The silk sign 纟 is on the left: dyed thread.|红色|red
黑|black|Soot above a fire (灬).|黑色|black
新|new|An axe (斤) cutting fresh wood.|新年|New Year
热|hot|Fire 灬 burns along the bottom.|热水|hot water
冷|cold|The ice sign 冫 is on the left.|冷水|cold water`],
["Family and friends",`爸|dad|Father (父) on top, 巴 gives the sound.|爸爸|dad
妈|mum|Woman (女), and 马 gives the sound.|妈妈|mum
哥|older brother|Two mouths, one above the other: 可 twice.|哥哥|older brother
姐|older sister|Woman (女) on the left.|姐姐|older sister
弟|younger brother|A bow (弓) with a string around it.|弟弟|younger brother
妹|younger sister|Woman (女), and 未 gives the sound.|妹妹|younger sister
朋|friend|Two moons (月) side by side.|朋友|friend
友|friend|Two hands reaching for each other.|友好|friendly
爱|love|A friend (友) at the bottom.|可爱|cute
名|name|Evening (夕) and mouth (口): call a name in the dark.|名字|name`]
].map(([title, t]) => ({title, chars:t.split("\n").map(r => { const [c, en, hint, word, wordEn] = r.split("|"); return {c, en, hint, word, wordEn}; })}));
const CHARS = STEPS.flatMap(s => s.chars), CHAR = Object.fromEntries(CHARS.map(x => [x.c, x]));
// Characters that are easy to mix up, used as wrong answers.
const ALIKE = ["大天人","日目白月","木本米来","土上下","小少","口日国","你他","这那","左右有在","吃喝听吗","说读","妈姐妹好","火水","开天","早是","力九","牙开","爸友","车年","家国","晚明时","店点","面白","走足","里黑","冷今","分八"];
// Pronunciation pages, shown on the Characters tab.
const SOUNDS = [
{id:"tones",title:"The four tones",sub:"The same sound, four meanings",tones:true,
text:["In Chinese, the melody of a syllable is part of the word. Say “ma” four ways and you get mum, hemp, horse and scold.","This app colours pinyin by tone, so you learn the melody with the word: <span class=\"t1\">1 high</span>, <span class=\"t2\">2 rising</span>, <span class=\"t3\">3 low</span>, <span class=\"t4\">4 falling</span>, <span class=\"t0\">light, without a tone</span>.","Two third tones in a row are hard to say, so the first becomes a second tone: “你好” is spoken as “ní hǎo”. “不” becomes “bú” before a fourth tone."],
table:[["Tone","How","Example"],["1","high and flat, like singing a note","妈"],["2","rising, like asking “what?”","麻"],["3","low, dips down","马"],["4","falling, like a firm “no!”","骂"],["none","short and light","吗"]],
ex:["你好|hello","谢谢|thank you","妈妈骂马。|Mum scolds the horse."],
quiz:[["Which tone rises, like “what?”",["the second","the first","the fourth"],"Second tone: from the middle up."],["Which mark is the fourth tone?",["à","á","ǎ"],"The line falls, just like the tone."],["“mǎ” means",["horse","mum","to scold"],"Third tone: 马, horse."],["How is “你好” really spoken?",["ní hǎo","nǐ hǎo with two low tones","nì hāo"],"Before another third tone, the first one rises."],["Which tone is high and flat?",["the first","the third","the light one"],"First tone: hold one high note."]]},
{id:"sounds",title:"Tricky sounds",sub:"x, q, zh, c, ü",
text:["Pinyin uses our letters, but some of them stand for other sounds.","For j, q and x, smile and keep your tongue low behind your teeth. For zh, ch, sh and r, curl your tongue back."],
table:[["Pinyin","Sounds like","Example"],["x","a thin, smiling sh","小"],["q","a thin, smiling ch","七"],["j","a thin, smiling j","家"],["zh","j with the tongue curled back","中"],["c","ts in “cats”","菜"],["z","ds in “beds”","在"],["r","between r and the s in “measure”","人"],["ü","say ee with round lips","女"],["e","a bit like u in “fur”","喝"]],
ex:["谢谢|thank you","去中国|to go to China","热茶|hot tea"],
quiz:[["How do you say “c”?",["ts, as in “cats”","k, as in “cat”","s, as in “sun”"],"“菜” starts with ts."],["“q” sounds most like",["a thin ch","k","kw"],"Smile and say ch."],["“x” sounds most like",["a thin sh","ks","z"],"“小” starts with a thin sh."],["For “zh” your tongue is",["curled back","between your teeth","flat and low"],"Curl it back, then say j."],["“ü” is",["ee with round lips","oo as in “moon”","u as in “cut”"],"“女” has it."]]}
];
