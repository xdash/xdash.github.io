window.BABY_DATA = (() => {
  const hanzi = [
    ["日", "rì", "☀️", "日光", "太阳出来了。", "nature"], ["月", "yuè", "🌙", "月亮", "月亮挂在天上。", "nature"],
    ["山", "shān", "⛰️", "大山", "大山高高的。", "nature"], ["水", "shuǐ", "💧", "水滴", "小花要喝水。", "nature"],
    ["木", "mù", "🌳", "树木", "小树慢慢长。", "nature"], ["雨", "yǔ", "🌧️", "下雨", "小雨沙沙下。", "nature"],
    ["鸟", "niǎo", "🐦", "小鸟", "小鸟会飞。", "animals"], ["鱼", "yú", "🐟", "小鱼", "小鱼游呀游。", "animals"],
    ["马", "mǎ", "🐴", "小马", "小马跑得快。", "animals"], ["牛", "niú", "🐮", "小牛", "小牛吃青草。", "animals"],
    ["羊", "yáng", "🐑", "小羊", "小羊咩咩叫。", "animals"], ["兔", "tù", "🐰", "小兔", "小兔蹦蹦跳。", "animals"],
    ["人", "rén", "🧍", "一个人", "我会自己走。", "body"], ["口", "kǒu", "👄", "嘴巴", "张开嘴巴笑一笑。", "body"],
    ["手", "shǒu", "✋", "小手", "我有两只小手。", "body"], ["足", "zú", "🦶", "小脚", "小脚走呀走。", "body"],
    ["目", "mù", "👁️", "眼睛", "眼睛看一看。", "body"], ["耳", "ěr", "👂", "耳朵", "耳朵听一听。", "body"],
    ["爸", "bà", "👨", "爸爸", "爸爸陪我玩。", "family"], ["妈", "mā", "👩", "妈妈", "妈妈抱抱我。", "family"],
    ["家", "jiā", "🏠", "家里", "我们回到家。", "family"], ["儿", "ér", "🧒", "儿童", "儿童一起玩游戏。", "family"],
    ["女", "nǚ", "👧", "女孩", "女孩笑起来。", "family"], ["子", "zǐ", "👶", "孩子", "孩子真可爱。", "family"]
  ].map(([char, pinyin, emoji, word, sentence, category]) => ({ char, pinyin, emoji, word, sentence, category }));

  const english = [
    ["cat", "猫", "🐱", "The cat is cute.", "animals"], ["dog", "狗", "🐶", "The dog can run.", "animals"],
    ["rabbit", "兔子", "🐰", "The rabbit can hop.", "animals"], ["bird", "鸟", "🐦", "The bird can fly.", "animals"],
    ["fish", "鱼", "🐟", "The fish can swim.", "animals"], ["duck", "鸭子", "🦆", "The duck says quack.", "animals"],
    ["apple", "苹果", "🍎", "An apple a day.", "fruits"], ["banana", "香蕉", "🍌", "The banana is yellow.", "fruits"],
    ["orange", "橙子", "🍊", "The orange is sweet.", "fruits"], ["grapes", "葡萄", "🍇", "I like purple grapes.", "fruits"],
    ["strawberry", "草莓", "🍓", "The strawberry is red.", "fruits"], ["watermelon", "西瓜", "🍉", "The watermelon is big.", "fruits"],
    ["red", "红色", "🟥", "The flower is red.", "colors"], ["yellow", "黄色", "🟨", "The sun is yellow.", "colors"],
    ["blue", "蓝色", "🟦", "The sky is blue.", "colors"], ["green", "绿色", "🟩", "The leaf is green.", "colors"],
    ["purple", "紫色", "🟪", "The grapes are purple.", "colors"], ["pink", "粉色", "🌸", "The pig is pink.", "colors"]
  ].map(([word, zh, emoji, sentence, category]) => ({ word, zh, emoji, sentence, category }));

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
