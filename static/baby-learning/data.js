window.BABY_DATA = (() => {
  const hanziBase = [
    ["日", "rì", "☀️", "日光", "太阳出来了。", "nature"], ["月", "yuè", "🌙", "月亮", "月亮挂在天上。", "nature"],
    ["山", "shān", "⛰️", "大山", "大山高高的。", "nature"], ["水", "shuǐ", "💧", "水滴", "小花要喝水。", "nature"],
    ["木", "mù", "🌳", "树木", "小树慢慢长。", "nature"], ["雨", "yǔ", "🌧️", "下雨", "小雨沙沙下。", "nature"],
    ["天", "tiān", "🌤️", "天空", "天空蓝蓝的。", "nature"], ["地", "dì", "🌍", "大地", "小草长在大地上。", "nature"],
    ["云", "yún", "☁️", "白云", "白云像棉花糖。", "nature"], ["风", "fēng", "🍃", "微风", "微风吹过来了。", "nature"],
    ["星", "xīng", "⭐", "星星", "星星眨眼睛。", "nature"], ["花", "huā", "🌸", "花朵", "花朵真漂亮。", "nature"],
    ["鸟", "niǎo", "🐦", "小鸟", "小鸟会飞。", "animals"], ["鱼", "yú", "🐟", "小鱼", "小鱼游呀游。", "animals"],
    ["马", "mǎ", "🐴", "小马", "小马跑得快。", "animals"], ["牛", "niú", "🐮", "小牛", "小牛吃青草。", "animals"],
    ["羊", "yáng", "🐑", "小羊", "小羊咩咩叫。", "animals"], ["兔", "tù", "🐰", "小兔", "小兔蹦蹦跳。", "animals"],
    ["狗", "gǒu", "🐶", "小狗", "小狗摇尾巴。", "animals"], ["猫", "māo", "🐱", "小猫", "小猫喵喵叫。", "animals"],
    ["虫", "chóng", "🐛", "毛毛虫", "毛毛虫慢慢爬。", "animals"], ["虎", "hǔ", "🐯", "老虎", "老虎有条纹。", "animals"],
    ["狮", "shī", "🦁", "狮子", "狮子真威风。", "animals"], ["熊", "xióng", "🐻", "小熊", "小熊抱一抱。", "animals"],
    ["人", "rén", "🧍", "一个人", "我会自己走。", "body"], ["口", "kǒu", "👄", "嘴巴", "张开嘴巴笑一笑。", "body"],
    ["手", "shǒu", "✋", "小手", "我有两只小手。", "body"], ["足", "zú", "🦶", "小脚", "小脚走呀走。", "body"],
    ["目", "mù", "👁️", "眼睛", "眼睛看一看。", "body"], ["耳", "ěr", "👂", "耳朵", "耳朵听一听。", "body"],
    ["头", "tóu", "🙂", "点头", "我点点头。", "body"], ["脸", "liǎn", "😊", "笑脸", "笑脸真可爱。", "body"],
    ["牙", "yá", "🦷", "牙齿", "牙齿刷干净。", "body"], ["鼻", "bí", "👃", "鼻子", "鼻子闻一闻。", "body"],
    ["舌", "shé", "👅", "舌头", "舌头尝味道。", "body"], ["发", "fà", "💇", "头发", "头发香香的。", "body"],
    ["爸", "bà", "👨", "爸爸", "爸爸陪我玩。", "family"], ["妈", "mā", "👩", "妈妈", "妈妈抱抱我。", "family"],
    ["家", "jiā", "🏠", "家里", "我们回到家。", "family"], ["儿", "ér", "🧒", "儿童", "儿童一起玩游戏。", "family"],
    ["女", "nǚ", "👧", "女孩", "女孩笑起来。", "family"], ["子", "zǐ", "👶", "孩子", "孩子真可爱。", "family"],
    ["父", "fù", "👨", "父亲", "父亲爱我。", "family"], ["母", "mǔ", "👩", "母亲", "母亲爱我。", "family"],
    ["哥", "gē", "👦", "哥哥", "哥哥搭积木。", "family"], ["姐", "jiě", "👧", "姐姐", "姐姐讲故事。", "family"],
    ["弟", "dì", "👦", "弟弟", "弟弟笑哈哈。", "family"], ["妹", "mèi", "👧", "妹妹", "妹妹拍皮球。", "family"],
    ["一", "yī", "1️⃣", "一个", "我有一个苹果。", "numbers"], ["二", "èr", "2️⃣", "两只", "两只小鸟飞。", "numbers"],
    ["三", "sān", "3️⃣", "三个", "三个气球飘呀飘。", "numbers"], ["四", "sì", "4️⃣", "四只", "四只小兔跳。", "numbers"],
    ["五", "wǔ", "5️⃣", "五朵", "五朵小花开了。", "numbers"], ["六", "liù", "6️⃣", "六颗", "六颗星星亮晶晶。", "numbers"],
    ["七", "qī", "7️⃣", "七块", "七块积木搭高楼。", "numbers"], ["八", "bā", "8️⃣", "八只", "八只小鸭排队走。", "numbers"],
    ["九", "jiǔ", "9️⃣", "九个", "九个果子香又甜。", "numbers"], ["十", "shí", "🔟", "十个", "我有十根手指。", "numbers"],
    ["百", "bǎi", "💯", "一百", "一百是很大的数。", "numbers"], ["千", "qiān", "🔢", "一千", "一千比一百多。", "numbers"],
    ["吃", "chī", "🍽️", "吃饭", "宝宝吃饭香。", "actions"], ["喝", "hē", "🥤", "喝水", "小口喝水。", "actions"],
    ["走", "zǒu", "🚶", "走路", "我们慢慢走。", "actions"], ["跑", "pǎo", "🏃", "跑步", "向前跑一跑。", "actions"],
    ["看", "kàn", "👀", "看见", "看见一朵花。", "actions"], ["听", "tīng", "👂", "听话", "竖起耳朵听。", "actions"],
    ["说", "shuō", "🗣️", "说话", "我会说你好。", "actions"], ["笑", "xiào", "😄", "笑声", "宝宝笑哈哈。", "actions"],
    ["开", "kāi", "🚪", "开门", "轻轻打开门。", "actions"], ["关", "guān", "🚪", "关门", "轻轻关上门。", "actions"],
    ["坐", "zuò", "🪑", "坐下", "坐在小椅子上。", "actions"], ["睡", "shuì", "😴", "睡觉", "宝宝要睡觉。", "actions"],
    ["米", "mǐ", "🌾", "大米", "大米煮成饭。", "food"], ["饭", "fàn", "🍚", "米饭", "米饭香喷喷。", "food"],
    ["面", "miàn", "🍜", "面条", "面条长长的。", "food"], ["果", "guǒ", "🍎", "水果", "水果甜又甜。", "food"],
    ["菜", "cài", "🥬", "青菜", "青菜绿油油。", "food"], ["蛋", "dàn", "🥚", "鸡蛋", "鸡蛋圆溜溜。", "food"],
    ["奶", "nǎi", "🥛", "牛奶", "牛奶有营养。", "food"], ["糖", "táng", "🍬", "糖果", "糖果要少吃。", "food"],
    ["汤", "tāng", "🍲", "热汤", "热汤吹一吹。", "food"], ["茶", "chá", "🍵", "茶水", "茶水慢慢喝。", "food"],
    ["肉", "ròu", "🍖", "肉丸", "肉丸真香。", "food"], ["饼", "bǐng", "🥞", "小饼", "小饼圆圆的。", "food"],
    ["大", "dà", "🐘", "大象", "大象个子大。", "opposites"], ["小", "xiǎo", "🐭", "小鼠", "小鼠个子小。", "opposites"],
    ["多", "duō", "🍇", "许多", "葡萄有许多。", "opposites"], ["少", "shǎo", "🍒", "很少", "樱桃有两颗。", "opposites"],
    ["上", "shàng", "⬆️", "向上", "气球向上飞。", "opposites"], ["下", "xià", "⬇️", "向下", "雨点向下落。", "opposites"],
    ["左", "zuǒ", "⬅️", "左边", "小车向左边。", "opposites"], ["右", "yòu", "➡️", "右边", "小车向右边。", "opposites"],
    ["高", "gāo", "🦒", "高高", "长颈鹿高高的。", "opposites"], ["低", "dī", "🐜", "低低", "蚂蚁低低爬。", "opposites"],
    ["长", "cháng", "🚂", "长长", "火车长长的。", "opposites"], ["短", "duǎn", "✏️", "短短", "铅笔短短的。", "opposites"]
  ].map(([char, pinyin, emoji, word, sentence, category]) => ({ char, pinyin, emoji, word, sentence, category, level: "seed" }));

  const englishBase = [
    ["cat", "猫", "🐱", "The cat is cute.", "animals"], ["dog", "狗", "🐶", "The dog can run.", "animals"],
    ["rabbit", "兔子", "🐰", "The rabbit can hop.", "animals"], ["bird", "鸟", "🐦", "The bird can fly.", "animals"],
    ["fish", "鱼", "🐟", "The fish can swim.", "animals"], ["duck", "鸭子", "🦆", "The duck says quack.", "animals"],
    ["lion", "狮子", "🦁", "The lion is strong.", "animals"], ["tiger", "老虎", "🐯", "The tiger has stripes.", "animals"],
    ["bear", "熊", "🐻", "Give the bear a hug.", "animals"], ["elephant", "大象", "🐘", "The elephant is big.", "animals"],
    ["monkey", "猴子", "🐵", "The monkey can climb.", "animals"], ["zebra", "斑马", "🦓", "The zebra has stripes.", "animals"],
    ["apple", "苹果", "🍎", "An apple a day.", "fruits"], ["banana", "香蕉", "🍌", "The banana is yellow.", "fruits"],
    ["orange", "橙子", "🍊", "The orange is sweet.", "fruits"], ["grapes", "葡萄", "🍇", "I like purple grapes.", "fruits"],
    ["strawberry", "草莓", "🍓", "The strawberry is red.", "fruits"], ["watermelon", "西瓜", "🍉", "The watermelon is big.", "fruits"],
    ["pear", "梨", "🍐", "The pear is juicy.", "fruits"], ["peach", "桃子", "🍑", "The peach is soft.", "fruits"],
    ["pineapple", "菠萝", "🍍", "The pineapple is sweet.", "fruits"], ["mango", "芒果", "🥭", "The mango is yellow.", "fruits"],
    ["lemon", "柠檬", "🍋", "The lemon is sour.", "fruits"], ["cherry", "樱桃", "🍒", "The cherry is small.", "fruits"],
    ["red", "红色", "🟥", "The flower is red.", "colors"], ["yellow", "黄色", "🟨", "The sun is yellow.", "colors"],
    ["blue", "蓝色", "🟦", "The sky is blue.", "colors"], ["green", "绿色", "🟩", "The leaf is green.", "colors"],
    ["purple", "紫色", "🟪", "The grapes are purple.", "colors"], ["pink", "粉色", "🌸", "The flower is pink.", "colors"],
    ["gold", "金色", "🟨", "The star is gold.", "colors"], ["black", "黑色", "⬛", "The cat is black.", "colors"],
    ["white", "白色", "⬜", "The cloud is white.", "colors"], ["brown", "棕色", "🟫", "The bear is brown.", "colors"],
    ["gray", "灰色", "🩶", "The elephant is gray.", "colors"], ["rainbow", "彩虹色", "🌈", "The rainbow has many colors.", "colors"],
    ["hand", "手", "✋", "Wave your hand.", "body"], ["foot", "脚", "🦶", "Stamp your foot.", "body"],
    ["head", "头", "🙂", "Nod your head.", "body"], ["eye", "眼睛", "👁️", "Blink your eye.", "body"],
    ["ear", "耳朵", "👂", "Listen with your ear.", "body"], ["nose", "鼻子", "👃", "Touch your nose.", "body"],
    ["mouth", "嘴巴", "👄", "Open your mouth.", "body"], ["hair", "头发", "💇", "Brush your hair.", "body"],
    ["arm", "手臂", "💪", "Raise your arm.", "body"], ["leg", "腿", "🦵", "Bend your leg.", "body"],
    ["tummy", "肚子", "🧸", "Rub your tummy.", "body"], ["teeth", "牙齿", "🦷", "Brush your teeth.", "body"],
    ["ball", "球", "⚽", "Kick the ball.", "toys"], ["doll", "娃娃", "🪆", "Hug the doll.", "toys"],
    ["blocks", "积木", "🧱", "Build with blocks.", "toys"], ["kite", "风筝", "🪁", "Fly the kite.", "toys"],
    ["teddy", "泰迪熊", "🧸", "Hug your teddy.", "toys"], ["robot", "机器人", "🤖", "The robot can dance.", "toys"],
    ["puzzle", "拼图", "🧩", "Finish the puzzle.", "toys"], ["balloon", "气球", "🎈", "The balloon floats up.", "toys"],
    ["scooter", "滑板车", "🛴", "Ride the scooter.", "toys"], ["bubbles", "泡泡", "🫧", "Pop the bubbles.", "toys"],
    ["drum", "小鼓", "🥁", "Play the drum.", "toys"], ["crayons", "蜡笔", "🖍️", "Draw with crayons.", "toys"],
    ["car", "小汽车", "🚗", "The car goes beep.", "vehicles"], ["bus", "公交车", "🚌", "The bus stops here.", "vehicles"],
    ["train", "火车", "🚂", "The train goes choo-choo.", "vehicles"], ["airplane", "飞机", "✈️", "The airplane flies high.", "vehicles"],
    ["boat", "小船", "⛵", "The boat floats.", "vehicles"], ["bicycle", "自行车", "🚲", "Ride the bicycle.", "vehicles"],
    ["truck", "卡车", "🚚", "The truck carries boxes.", "vehicles"], ["rocket", "火箭", "🚀", "The rocket goes up.", "vehicles"],
    ["taxi", "出租车", "🚕", "The taxi is yellow.", "vehicles"], ["ambulance", "救护车", "🚑", "The ambulance helps people.", "vehicles"],
    ["fire engine", "消防车", "🚒", "The fire engine is red.", "vehicles"], ["submarine", "潜水艇", "🌊", "The submarine goes underwater.", "vehicles"]
  ].map(([word, zh, emoji, sentence, category]) => ({ word, zh, emoji, sentence, category, level: "seed" }));

  const hanziEmoji = { nature: "🌿", animals: "🐾", body: "🧍", family: "🏠", numbers: "🔢", actions: "👋", food: "🍽️", opposites: "↔️" };
  const hanziSentences = {
    nature: ["我看见了{word}。", "一起观察{word}。", "{word}真有趣。"],
    animals: ["{word}真可爱。", "我喜欢{word}。", "一起看看{word}。"],
    body: ["我认识{word}。", "一起读一读{word}。", "{word}很重要。"],
    family: ["一起读一读{word}。", "{word}和家人有关。", "我会说{word}。"],
    numbers: ["一起数一数{word}。", "{word}和数量有关。", "我会读{word}。"],
    actions: ["我会{word}。", "一起{word}。", "宝宝试试{word}。"],
    food: ["我认识{word}。", "一起读一读{word}。", "这里有{word}。"],
    opposites: ["一起读{word}。", "找一找{word}。", "我会说{word}。"]
  };
  const hanziGroups = {
    nature: {
      grow: [["石","shí","石头"],["沙","shā","沙子"],["田","tián","田地"],["土","tǔ","土地"],["树","shù","树木"],["草","cǎo","小草"],["叶","yè","叶子"],["河","hé","河水"],["海","hǎi","大海"],["湖","hú","湖水"],["雪","xuě","雪花"],["冰","bīng","冰块"],["雷","léi","雷声"]],
      explore: [["电","diàn","闪电"],["虹","hóng","彩虹"],["露","lù","露水"],["霞","xiá","朝霞"],["岛","dǎo","小岛"],["峰","fēng","山峰"],["谷","gǔ","山谷"],["泉","quán","泉水"],["溪","xī","小溪"],["潮","cháo","潮水"],["浪","làng","浪花"],["森","sēn","森林"],["林","lín","树林"],["岩","yán","岩石"]]
    },
    animals: {
      grow: [["猪","zhū","小猪"],["鸡","jī","小鸡"],["鸭","yā","小鸭"],["鹅","é","白鹅"],["蛇","shé","小蛇"],["蛙","wā","青蛙"],["蜂","fēng","蜜蜂"],["蝶","dié","蝴蝶"],["蚁","yǐ","蚂蚁"],["猴","hóu","猴子"],["象","xiàng","大象"],["鹿","lù","小鹿"],["狼","láng","大灰狼"]],
      explore: [["鲸","jīng","鲸鱼"],["豚","tún","海豚"],["鲨","shā","鲨鱼"],["龟","guī","乌龟"],["蟹","xiè","螃蟹"],["虾","xiā","小虾"],["鹰","yīng","老鹰"],["雁","yàn","大雁"],["鸽","gē","鸽子"],["鹦","yīng","鹦鹉"],["鹉","wǔ","鹦鹉"],["蜗","wō","蜗牛"],["蛛","zhū","蜘蛛"],["蚕","cán","蚕宝宝"]]
    },
    body: {
      grow: [["身","shēn","身体"],["心","xīn","心里"],["眼","yǎn","眼睛"],["眉","méi","眉毛"],["唇","chún","嘴唇"],["齿","chǐ","牙齿"],["脖","bó","脖子"],["肩","jiān","肩膀"],["背","bèi","后背"],["腰","yāo","腰身"],["肚","dù","肚子"],["皮","pí","皮肤"],["肤","fū","皮肤"]],
      explore: [["骨","gǔ","骨头"],["肌","jī","肌肉"],["脑","nǎo","大脑"],["血","xuè","血液"],["汗","hàn","汗水"],["泪","lèi","眼泪"],["脉","mài","脉搏"],["肺","fèi","肺部"],["胃","wèi","胃口"],["肝","gān","肝脏"],["肠","cháng","肠道"],["瞳","tóng","瞳孔"],["睫","jié","睫毛"],["掌","zhǎng","手掌"]]
    },
    family: {
      grow: [["爷","yé","爷爷"],["伯","bó","伯父"],["姥","lǎo","姥姥"],["婆","pó","外婆"],["叔","shū","叔叔"],["姨","yí","阿姨"],["舅","jiù","舅舅"],["姑","gū","姑姑"],["兄","xiōng","兄长"],["嫂","sǎo","嫂子"],["侄","zhí","侄子"],["孙","sūn","孙子"],["亲","qīn","亲人"]],
      explore: [["祖","zǔ","祖先"],["宗","zōng","宗族"],["曾","zēng","曾孙"],["姻","yīn","婚姻"],["堂","táng","堂兄"],["表","biǎo","表姐"],["婚","hūn","结婚"],["育","yù","养育"],["养","yǎng","养育"],["陪","péi","陪伴"],["伴","bàn","伙伴"],["团","tuán","团圆"],["聚","jù","团聚"],["孝","xiào","孝顺"]]
    },
    numbers: {
      grow: [["零","líng","零个"],["两","liǎng","两个"],["双","shuāng","一双"],["对","duì","一对"],["单","dān","单个"],["数","shù","数字"],["第","dì","第一"],["排","pái","一排"],["组","zǔ","一组"],["半","bàn","一半"],["每","měi","每个"],["共","gòng","一共"],["计","jì","计算"]],
      explore: [["万","wàn","一万"],["亿","yì","一亿"],["序","xù","顺序"],["量","liàng","数量"],["倍","bèi","倍数"],["加","jiā","加法"],["减","jiǎn","减法"],["乘","chéng","乘法"],["除","chú","除法"],["等","děng","等于"],["于","yú","等于"],["奇","jī","奇数"],["偶","ǒu","偶数"],["剩","shèng","剩下"]]
    },
    actions: {
      grow: [["跳","tiào","跳高"],["爬","pá","爬行"],["站","zhàn","站立"],["拿","ná","拿来"],["放","fàng","放下"],["推","tuī","推车"],["拉","lā","拉手"],["拍","pāi","拍手"],["抱","bào","拥抱"],["指","zhǐ","指一指"],["点","diǎn","点一点"],["挥","huī","挥手"],["找","zhǎo","找一找"]],
      explore: [["读","dú","读书"],["写","xiě","写字"],["画","huà","画画"],["唱","chàng","唱歌"],["舞","wǔ","跳舞"],["想","xiǎng","想一想"],["认","rèn","认识"],["记","jì","记住"],["学","xué","学习"],["问","wèn","问题"],["答","dá","回答"],["玩","wán","玩耍"],["哭","kū","哭鼻子"],["帮","bāng","帮忙"]]
    },
    food: {
      grow: [["粥","zhōu","米粥"],["包","bāo","包子"],["饺","jiǎo","饺子"],["馒","mán","馒头"],["糕","gāo","蛋糕"],["粽","zòng","粽子"],["薯","shǔ","红薯"],["瓜","guā","西瓜"],["豆","dòu","豆子"],["芝","zhī","芝麻"],["麻","má","芝麻"],["酱","jiàng","果酱"],["盐","yán","食盐"]],
      explore: [["油","yóu","食油"],["醋","cù","香醋"],["胡","hú","胡萝卜"],["萝","luó","萝卜"],["卜","bo","萝卜"],["蘑","mó","蘑菇"],["菇","gū","蘑菇"],["菠","bō","菠菜"],["芹","qín","芹菜"],["椒","jiāo","青椒"],["姜","jiāng","生姜"],["蒜","suàn","大蒜"],["燕","yàn","燕麦"],["麦","mài","燕麦"]]
    },
    opposites: {
      grow: [["前","qián","前面"],["后","hòu","后面"],["里","lǐ","里面"],["外","wài","外面"],["东","dōng","东边"],["西","xī","西边"],["南","nán","南边"],["北","běi","北边"],["中","zhōng","中间"],["间","jiān","中间"],["远","yuǎn","远处"],["近","jìn","近处"],["快","kuài","快快"]],
      explore: [["慢","màn","慢慢"],["轻","qīng","轻轻"],["重","zhòng","重重"],["深","shēn","深深"],["浅","qiǎn","浅浅"],["冷","lěng","寒冷"],["热","rè","炎热"],["干","gān","干燥"],["湿","shī","湿润"],["软","ruǎn","柔软"],["硬","yìng","坚硬"],["亮","liàng","明亮"],["暗","àn","黑暗"],["静","jìng","安静"]]
    }
  };
  const hanzi = [
    ...hanziBase,
    ...Object.entries(hanziGroups).flatMap(([category, levels]) => Object.entries(levels).flatMap(([level, entries]) => entries.map(([char, pinyin, word], index) => ({
      char, pinyin, word, category, level, emoji: hanziEmoji[category], sentence: hanziSentences[category][index % 3].replace("{word}", word)
    }))))
  ];

  const englishEmoji = { animals: "🐾", fruits: "🍎", colors: "🎨", body: "🧍", toys: "🧸", vehicles: "🚗" };
  const englishSentences = ["I can say {word}.", "Let's learn {word}.", "I like {word}."];
  const englishGroups = {
    animals: {
      grow: [["pig","猪"],["sheep","绵羊"],["cow","奶牛"],["horse","马"],["chicken","鸡"],["goose","鹅"],["snake","蛇"],["frog","青蛙"],["bee","蜜蜂"],["butterfly","蝴蝶"],["ant","蚂蚁"],["mouse","老鼠"],["deer","鹿"],["wolf","狼"],["fox","狐狸"],["panda","熊猫"],["giraffe","长颈鹿"],["turtle","乌龟"],["spider","蜘蛛"],["owl","猫头鹰"]],
      explore: [["whale","鲸鱼"],["dolphin","海豚"],["shark","鲨鱼"],["octopus","章鱼"],["crab","螃蟹"],["shrimp","虾"],["eagle","鹰"],["camel","骆驼"],["kangaroo","袋鼠"],["koala","考拉"],["squirrel","松鼠"],["hedgehog","刺猬"],["leopard","豹"],["cheetah","猎豹"],["rhino","犀牛"],["hippo","河马"],["crocodile","鳄鱼"],["flamingo","火烈鸟"],["peacock","孔雀"],["hamster","仓鼠"]]
    },
    fruits: {
      grow: [["carrot","胡萝卜"],["potato","土豆"],["tomato","西红柿"],["cucumber","黄瓜"],["pumpkin","南瓜"],["corn","玉米"],["peas","豌豆"],["beans","豆子"],["cabbage","卷心菜"],["lettuce","生菜"],["spinach","菠菜"],["onion","洋葱"],["garlic","大蒜"],["ginger","姜"],["mushroom","蘑菇"],["broccoli","西兰花"],["cauliflower","花椰菜"],["eggplant","茄子"],["zucchini","西葫芦"],["radish","萝卜"]],
      explore: [["rice","米饭"],["noodles","面条"],["bread","面包"],["egg","鸡蛋"],["milk","牛奶"],["cheese","奶酪"],["yogurt","酸奶"],["butter","黄油"],["soup","汤"],["salad","沙拉"],["sandwich","三明治"],["hamburger","汉堡包"],["pizza","披萨"],["pancake","薄煎饼"],["waffle","华夫饼"],["cookie","饼干"],["cake","蛋糕"],["ice cream","冰淇淋"],["juice","果汁"],["cereal","麦片"]]
    },
    colors: {
      grow: [["silver","银色"],["beige","米色"],["turquoise","青绿色"],["navy","藏青色"],["violet","紫罗兰色"],["indigo","靛蓝色"],["magenta","洋红色"],["lime","青柠色"],["mint","薄荷色"],["lavender","淡紫色"],["coral","珊瑚色"],["amber","琥珀色"],["bronze","古铜色"],["charcoal","炭灰色"],["ivory","象牙白"],["cream","奶油色"],["maroon","栗色"],["teal","蓝绿色"],["rose","玫瑰色"],["sage","鼠尾草绿"]],
      explore: [["circle","圆形"],["square","正方形"],["triangle","三角形"],["rectangle","长方形"],["oval","椭圆形"],["star","星形"],["heart shape","心形"],["diamond","菱形"],["crescent","月牙形"],["spiral","螺旋形"],["cube","立方体"],["sphere","球体"],["cone","圆锥体"],["cylinder","圆柱体"],["pyramid","金字塔形"],["ring","环形"],["line","线条"],["dot","圆点"],["zigzag","锯齿形"],["arrow","箭头"]]
    },
    body: {
      grow: [["finger","手指"],["toe","脚趾"],["wrist","手腕"],["ankle","脚踝"],["elbow","手肘"],["knee","膝盖"],["shoulder","肩膀"],["neck","脖子"],["chest","胸口"],["back","后背"],["waist","腰"],["chin","下巴"],["cheek","脸颊"],["forehead","额头"],["lip","嘴唇"],["tongue","舌头"],["tooth","牙齿"],["nail","指甲"],["skin","皮肤"],["bone","骨头"]],
      explore: [["heart","心脏"],["brain","大脑"],["blood","血液"],["lung","肺"],["stomach","胃"],["muscle","肌肉"],["joint","关节"],["pupil","瞳孔"],["eyebrow","眉毛"],["eyelash","睫毛"],["thumb","拇指"],["palm","手掌"],["fist","拳头"],["heel","脚跟"],["hip","髋部"],["rib","肋骨"],["spine","脊柱"],["throat","喉咙"],["breath","呼吸"],["smile","微笑"]]
    },
    toys: {
      grow: [["top","陀螺"],["yo-yo","悠悠球"],["marble","弹珠"],["puppet","木偶"],["dollhouse","娃娃屋"],["slide","滑梯"],["swing","秋千"],["seesaw","跷跷板"],["tricycle","三轮车"],["rattle","拨浪鼓"],["toy box","玩具箱"],["playdough","彩泥"],["stickers","贴纸"],["coloring book","涂色书"],["storybook","故事书"],["flashlight","手电筒"],["bubble wand","泡泡棒"],["toy phone","玩具电话"],["music box","音乐盒"],["building set","拼搭套装"]],
      explore: [["board game","桌游"],["cards","纸牌"],["dice","骰子"],["jigsaw","拼图游戏"],["maze","迷宫"],["puppet show","木偶剧"],["treasure hunt","寻宝游戏"],["hide and seek","捉迷藏"],["hopscotch","跳房子"],["jump rope","跳绳"],["hula hoop","呼啦圈"],["frisbee","飞盘"],["sandbox","沙坑"],["water table","玩水桌"],["science kit","科学套装"],["magic set","魔术套装"],["remote control car","遥控车"],["model train","火车模型"],["toy doctor","玩具医生套装"],["costume","装扮服"]]
    },
    vehicles: {
      grow: [["van","厢式货车"],["minivan","小型面包车"],["jeep","吉普车"],["motorcycle","摩托车"],["tram","有轨电车"],["subway","地铁"],["ferry","渡轮"],["yacht","游艇"],["canoe","独木舟"],["kayak","皮划艇"],["helicopter","直升机"],["glider","滑翔机"],["spaceship","宇宙飞船"],["tractor","拖拉机"],["bulldozer","推土机"],["excavator","挖掘机"],["crane","起重机"],["dump truck","自卸卡车"],["garbage truck","垃圾车"],["police car","警车"]],
      explore: [["delivery van","送货车"],["tow truck","拖车"],["cement mixer","混凝土搅拌车"],["forklift","叉车"],["snowplow","扫雪车"],["combine harvester","联合收割机"],["hot air balloon","热气球"],["blimp","飞艇"],["sailboat","帆船"],["speedboat","快艇"],["cruise ship","游轮"],["cargo ship","货轮"],["tugboat","拖船"],["lifeboat","救生艇"],["hovercraft","气垫船"],["monorail","单轨列车"],["freight train","货运火车"],["steam train","蒸汽火车"],["electric car","电动汽车"],["race car","赛车"]]
    }
  };
  const english = [
    ...englishBase,
    ...Object.entries(englishGroups).flatMap(([category, levels]) => Object.entries(levels).flatMap(([level, entries]) => entries.map(([word, zh], index) => ({
      word, zh, category, level, emoji: englishEmoji[category], sentence: englishSentences[index % 3].replace("{word}", word)
    }))))
  ];

  const examples = [
    ["apple", "🍎"], ["banana", "🍌"], ["cat", "🐱"], ["dog", "🐶"], ["egg", "🥚"], ["fish", "🐟"],
    ["grapes", "🍇"], ["hat", "🎩"], ["ice cream", "🍦"], ["juice", "🧃"], ["kite", "🪁"], ["lion", "🦁"],
    ["moon", "🌙"], ["nose", "👃"], ["orange", "🍊"], ["pig", "🐷"], ["queen", "👑"], ["rabbit", "🐰"],
    ["sun", "☀️"], ["tiger", "🐯"], ["umbrella", "☂️"], ["violin", "🎻"], ["watermelon", "🍉"], ["xylophone", "🎼"],
    ["yo-yo", "🪀"], ["zebra", "🦓"]
  ];
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter, index) => ({ letter, word: examples[index][0], emoji: examples[index][1] }));

  return { hanzi, english, letters };
})();
