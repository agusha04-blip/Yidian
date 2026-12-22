// Pinyin: letters|what to say aloud|how it sounds|example words.
const pyRow = r => { const [s, say, how, ex] = r.split("|"); return {s, say, how, ex:ex.split(";").map(x => x.replace("=", "|"))}; };
const INITIALS = `b|玻|Like p in “spin”: no puff of air.|爸爸=dad;不=not;北京=Beijing
p|坡|Like p in “pot”, with a strong puff of air.|朋友=friend;苹果=apple;便宜=cheap
m|摸|As in English.|妈妈=mum;买=to buy;忙=busy
f|佛|As in English.|饭=meal;飞机=plane;风=wind
d|得|Like t in “stop”: no puff of air.|大=big;到=to arrive;弟弟=younger brother
t|特|Like t in “top”, with a puff of air.|他=he;天=sky, day;听=to listen
n|讷|As in English.|你=you;年=year;女儿=daughter
l|勒|As in English.|来=to come;老师=teacher;冷=cold
g|哥|Like k in “sky”: no puff of air.|哥哥=older brother;高=tall;贵=expensive
k|科|Like k in “kite”, with a puff of air.|看=to look;开=to open;咖啡=coffee
h|喝|A rough h, a little like ch in Scottish “loch”.|好=good;喝=to drink;很=very
j|基|Like j in “jeep”, with a smile and the tongue low.|家=home;九=nine;今天=today
q|欺|Like ch in “cheap”, with a smile and a puff of air.|七=seven;去=to go;钱=money
x|希|Between s and sh. Smile and let the air hiss.|小=small;谢谢=thank you;学习=to study
zh|知|Like j in “jungle”, with the tongue curled back.|中国=China;这=this;住=to live
ch|吃|Like ch in “church”, tongue curled back, with a puff of air.|吃=to eat;茶=tea;车=car
sh|诗|Like sh in “shop”, tongue curled back.|是=to be;书=book;水=water
r|日|Between English r and the s in “measure”.|人=person;热=hot;日本=Japan
z|资|Like ds in “beds”.|在=at;早=early;做=to do
c|次|Like ts in “cats”, with a puff of air.|菜=vegetable, dish;从=from;错=wrong
s|思|Like s in “sun”.|三=three;四=four;岁=years old
y|衣|Like y in “yes”. Before i you hardly hear it.|一=one;有=to have;要=to want
w|乌|Like w in “we”. Before u you hardly hear it.|我=I;五=five;晚上=evening`.split("\n").map(pyRow);
const FINALS = `a||Like a in “father”.|他=he;大=big;茶=tea
o||Like “wo” in “worn”. It follows b, p, m and f.|我=I;婆婆=mother-in-law;佛=Buddha
e||Like u in “fur”, without the r.|喝=to drink;热=hot;车=car
i||Like ee in “see”. After z, c, s, zh, ch, sh and r it's only a buzz.|你=you;七=seven;是=to be
u||Like oo in “moon”.|书=book;五=five;不=not
ü||Say “ee” and round your lips. After j, q, x and y it's written u.|女=woman;去=to go;鱼=fish
ai||Like “eye”.|爱=love;买=to buy;来=to come
ei||Like ay in “say”.|谁=who;黑=black;飞=to fly
ao||Like ow in “cow”.|好=good;高=tall;早=early
ou||Like o in “go”.|狗=dog;手=hand;走=to walk
an||Like “an” in “fan”, a bit more open.|看=to look;三=three;饭=meal
en||Like “un” in “under”.|人=person;很=very;门=door
ang||The a of “father” plus ng.|忙=busy;上=up;长=long
eng||Like “ung” in “hung”.|冷=cold;朋友=friend;风=wind
ong||The oo of “book” plus ng.|中=middle;红=red;东西=thing
er||Like “are” with a curled tongue.|二=two;儿子=son;耳朵=ear
ia||“ya”.|家=home;下=down;夏天=summer
ie||“yeh”.|谢谢=thank you;鞋=shoes;姐姐=older sister
iao||“yow”.|小=small;要=to want;票=ticket
iu||“yo”, as in “yo-yo”.|六=six;九=nine;牛=cow
ian||“yen”, not “yan”.|天=sky, day;钱=money;面条=noodles
in||Like “een” in “seen”, but shorter.|今天=today;音乐=music;您=you (polite)
iang||“yang”.|想=to want, to think;两=two;漂亮=pretty
ing||Like “ing” in “sing”.|明天=tomorrow;请=please;听=to listen
iong||“yong”, with round lips.|熊猫=panda;穷=poor;用=to use
ua||“wa”.|花=flower;画=painting;西瓜=watermelon
uo||“wo”, as in “wore”.|多=many;国家=country;说=to speak
uai||“why”.|快=fast;坏=bad;外面=outside
ui||“way”.|水=water;贵=expensive;对=right
uan||“wan”.|晚=late;换=to change;玩=to play
un||“wun”, short.|春天=spring;问=to ask;困=sleepy
uang||“wang”.|黄=yellow;床=bed;忘=to forget
üe||ü plus “eh”.|学习=to study;月=month, moon;下雪=to snow
üan||ü plus “en”.|远=far;元=yuan;选=to choose
ün||ü plus n.|云=cloud;裙子=skirt;运动=sport`.split("\n").map(pyRow);
