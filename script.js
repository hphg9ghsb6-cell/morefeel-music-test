const results = {
  tape: {
    song: "《磁带里的人》",
    title: "复古回忆收藏家",
    keywords: "复古、怀旧、细腻、慢热、旧电影感",
    description:
      "你像一盘被反复倒带的旧磁带，表面看起来安静，其实心里一直保存着很多没有说出口的片段。你不是那种很快向前走的人，过去发生过的事、某个人说过的话、某个傍晚的光线，都会在你心里留下很久的回声。别人以为你已经放下了，其实你只是把情绪收进了更隐蔽的地方。你有很强的感受力，也很擅长从回忆里提炼意义。对你来说，怀旧不是软弱，而是一种确认自己曾经认真生活过的方式。",
    time: "适合你在凌晨整理旧照片、翻聊天记录、坐车看窗外，或者突然想起某个人的时候听。",
    audio: "music/bgm.mp3"
  },

  date: {
    song: "《约会在星期天晚上》",
    title: "浪漫预告片主角",
    keywords: "暧昧、城市、夜晚、心动、电影感",
    description:
      "你是那种会把普通生活过成电影预告片的人。别人眼里的星期天晚上可能只是周末快要结束的时刻，但在你这里，它可以变成一场浪漫故事的开头。你很容易被城市夜晚的细节打动：便利店的灯光、街边吹来的风、手机里突然弹出的消息、两个人并肩走路时短暂的沉默。你不是随便心动的人，但一旦有了期待，就会自动给生活加上滤镜。",
    time: "适合你在出门前、等某个人消息时、夜晚散步时，或者幻想一场还没发生的约会时听。",
    audio: "music/bgm.mp3"
  },

  star: {
    song: "《纸星星》",
    title: "温柔愿望保存者",
    keywords: "温柔、愿望、敏感、治愈、轻盈",
    description:
      "你像一颗被认真折好的纸星星，外表轻轻的，里面却藏着很多认真许下的愿望。你不是没有情绪，只是习惯把很多话放在心里，不轻易打扰别人。你很容易被细小的善意打动，比如别人记得你随口说过的话，或者在你不开心时用很自然的方式陪着你。你的敏感有时候会让你疲惫，但它也是你珍贵的地方。",
    time: "适合你在想哭但不想太狼狈、睡前发呆、写日记，或者需要一点温柔支撑的时候听。",
    audio: "music/bgm.mp3"
  },

  comet: {
    song: "《I Met a Comet》",
    title: "宇宙偶遇幻想家",
    keywords: "宇宙、偶遇、幻想、疏离、心动",
    description:
      "你像一个暂时生活在人群里的外星人。表面上你可以正常上课、工作、聊天，但你的脑子里经常飞过很多奇怪又美丽的想法。你不太满足于太普通、太确定、太按部就班的人生，你总觉得生活应该在某个瞬间突然偏离轨道，比如遇见一个人、听到一首歌、看见一片奇异的天空。你相信偶遇，也相信人与人之间某种无法解释的吸引力。",
    time: "适合你在坐车看窗外、夜晚散步、独自旅行，或者觉得人生应该发生点什么的时候听。",
    audio: "music/bgm.mp3"
  },

  romantic: {
    song: "《罗曼蒂克终曲》",
    title: "清醒的浪漫主义者",
    keywords: "告别、克制、成熟、漂亮、清醒",
    description:
      "你不是不浪漫，你只是已经过了盲目相信一切的阶段。你知道很多关系不会永远热烈，很多心动会慢慢变淡，很多故事也不会像电影里那样拥有完美结局。但你依然愿意认真感受，依然愿意在一段关系里投入真心。你最特别的地方在于：你一边清醒，一边浪漫。你不会为了爱完全失去自己，也不会因为曾经受伤就假装什么都不在乎。",
    time: "适合你在一段关系结束后、想体面告别时，或者想把过去重新整理成回忆的时候听。",
    audio: "music/bgm.mp3"
  },

  bella: {
    song: "《Bella Vita》",
    title: "优雅生活逃亡者",
    keywords: "优雅、微醺、逃离、审美、复古",
    description:
      "你喜欢漂亮的生活，但不是肤浅的漂亮。你会被黄昏的街道、餐桌上的烛光、复古的衣服、微醺的空气、老电影里的房间和城市夜景吸引。现实生活常常琐碎、混乱、让人疲惫，所以你总想为自己制造一个短暂出走的空间。你不是逃避责任，只是需要一点审美、一点浪漫、一点仪式感，来证明生活不应该只有重复和消耗。",
    time: "适合你在黄昏散步、独自喝饮料、整理房间、微醺，或者想把普通一天过得漂亮一点的时候听。",
    audio: "music/bgm.mp3"
  }
};

const questions = [
  {
    question: "如果你的生活是一部电影，你希望它是什么质感？",
    options: [
      { text: "胶片旧电影，画面有颗粒感，像一段被保存很久的回忆", type: "tape" },
      { text: "都市爱情片，故事发生在星期天夜晚的街头", type: "date" },
      { text: "柔软的青春片，里面有小愿望、小夜灯和安静的心事", type: "star" },
      { text: "科幻爱情片，两个人像在宇宙里短暂相遇", type: "comet" },
      { text: "漂亮的告别电影，克制、体面，但后劲很大", type: "romantic" },
      { text: "欧洲复古电影，黄昏、餐桌、微醺和漂亮衣服", type: "bella" }
    ]
  },

  {
    question: "你最容易被哪种瞬间打动？",
    options: [
      { text: "翻到一张很久以前的照片，突然想起当时的自己", type: "tape" },
      { text: "和喜欢的人在夜晚并肩走，谁也没有先说破", type: "date" },
      { text: "别人记得你随口说过的一句话，让你觉得被好好放在心上", type: "star" },
      { text: "在陌生地方遇见一个人，像命运突然发出信号", type: "comet" },
      { text: "明知道故事快结束，却还是认真感受最后一刻", type: "romantic" },
      { text: "黄昏时走在街上，突然觉得普通生活也可以很漂亮", type: "bella" }
    ]
  },

  {
    question: "面对喜欢的人，你通常是什么状态？",
    options: [
      { text: "表面平静，心里已经把对方的话反复播放很多遍", type: "tape" },
      { text: "会制造一点偶遇，但又假装一切都很自然", type: "date" },
      { text: "很小心，怕自己的喜欢给对方压力", type: "star" },
      { text: "一旦心动就像彗星撞进生活，很难再回到原来的轨道", type: "comet" },
      { text: "会心动，但也会保留自己的清醒和边界", type: "romantic" },
      { text: "会想把约会变得漂亮一点，有灯光、音乐和仪式感", type: "bella" }
    ]
  },

  {
    question: "哪一句话最像你的内心独白？",
    options: [
      { text: "有些人已经离开，但声音还留在磁带里。", type: "tape" },
      { text: "这个夜晚很普通，但因为你变得像约会。", type: "date" },
      { text: "我把不能说出口的愿望，都偷偷折起来。", type: "star" },
      { text: "我不知道你从哪里来，但我刚好遇见你。", type: "comet" },
      { text: "我知道故事会结束，但曾经心动也是真的。", type: "romantic" },
      { text: "生活太乱了，所以我要把今天过得漂亮一点。", type: "bella" }
    ]
  },

  {
    question: "你最喜欢哪种夜晚？",
    options: [
      { text: "一个人在房间里听老歌，灯光很暗，回忆很清楚", type: "tape" },
      { text: "有一点暧昧、有一点期待，好像什么都可能发生", type: "date" },
      { text: "安静、柔软、适合许愿，适合慢慢把自己哄好", type: "star" },
      { text: "星星很多，像随时会收到来自宇宙的暗号", type: "comet" },
      { text: "适合告别，适合把一段关系轻轻放下", type: "romantic" },
      { text: "适合微醺、散步、短暂逃离现实", type: "bella" }
    ]
  },

  {
    question: "你最害怕哪种关系状态？",
    options: [
      { text: "对方已经忘了，但自己还记得很清楚", type: "tape" },
      { text: "一直暧昧，却始终没有真正开始", type: "date" },
      { text: "自己太敏感，最后变得小心翼翼", type: "star" },
      { text: "相遇太短，像彗星一样一闪而过", type: "comet" },
      { text: "明明还在意，却只能体面地告别", type: "romantic" },
      { text: "生活只剩下琐碎和疲惫，完全没有漂亮的出口", type: "bella" }
    ]
  },

  {
    question: "如果选择一种颜色代表你最近的状态，你会选？",
    options: [
      { text: "暗红色，像旧唱片封面和很久以前的房间", type: "tape" },
      { text: "霓虹粉紫色，像城市夜景和暧昧消息", type: "date" },
      { text: "奶白色，像纸星星、小夜灯和柔软的床单", type: "star" },
      { text: "深蓝色，像宇宙、夜车和很远的地方", type: "comet" },
      { text: "酒红色，像一场成熟、漂亮、克制的谢幕", type: "romantic" },
      { text: "香槟金色，像黄昏灯光、微醺和复古电影", type: "bella" }
    ]
  },

  {
    question: "你更喜欢哪种歌词？",
    options: [
      { text: "像回忆一样，第一遍没事，越听越有后劲", type: "tape" },
      { text: "有画面感，像在讲一场没有说破的夜晚约会", type: "date" },
      { text: "温柔、轻盈，但突然让人想哭", type: "star" },
      { text: "有幻想感，像现实里突然出现宇宙信号", type: "comet" },
      { text: "克制、成熟，像把遗憾唱得很漂亮", type: "romantic" },
      { text: "优雅、轻盈，像在普通生活里开了一扇逃跑的门", type: "bella" }
    ]
  },

  {
    question: "如果一段关系要结束，你更希望它是什么样？",
    options: [
      { text: "安静地放进回忆里，以后偶尔想起", type: "tape" },
      { text: "至少有一个漂亮的夜晚可以纪念", type: "date" },
      { text: "彼此都温柔一点，不要太难堪", type: "star" },
      { text: "像彗星划过，短暂但足够明亮", type: "comet" },
      { text: "体面告别，不回头，也不否认曾经心动", type: "romantic" },
      { text: "把遗憾留在漂亮场景里，然后继续过自己的生活", type: "bella" }
    ]
  },

  {
    question: "你希望一首歌帮你完成什么？",
    options: [
      { text: "保存一段回不去的记忆", type: "tape" },
      { text: "制造一场浪漫的开始", type: "date" },
      { text: "把心里柔软的地方保护起来", type: "star" },
      { text: "带我逃离现实，进入另一个宇宙", type: "comet" },
      { text: "让我把过去整理成一个漂亮的句号", type: "romantic" },
      { text: "让我优雅地从生活里短暂出走", type: "bella" }
    ]
  }
];

let currentQuestionIndex = 0;
let selectedTypes = [];

let scores = {
  tape: 0,
  date: 0,
  star: 0,
  comet: 0,
  romantic: 0,
  bella: 0
};

const startPage = document.getElementById("start-page");
const quizPage = document.getElementById("quiz-page");
const resultPage = document.getElementById("result-page");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const copyBtn = document.getElementById("copy-btn");
const nextBtn = document.getElementById("next-btn");

const progress = document.getElementById("progress");
const progressFill = document.getElementById("progress-fill");
const questionTitle = document.getElementById("question-title");
const optionsBox = document.getElementById("options-box");

const resultSong = document.getElementById("result-song");
const resultTitle = document.getElementById("result-title");
const resultDescription = document.getElementById("result-description");
const resultKeywords = document.getElementById("result-keywords");
const resultTime = document.getElementById("result-time");

const bgm = document.getElementById("bgm");
const musicBtn = document.getElementById("music-btn");

let isMusicPlaying = false;

startBtn.addEventListener("click", startTest);
restartBtn.addEventListener("click", restartTest);
copyBtn.addEventListener("click", copyResult);
nextBtn.addEventListener("click", goNextQuestion);

if (musicBtn && bgm) {
  musicBtn.addEventListener("click", function() {
    if (isMusicPlaying) {
      bgm.pause();
      musicBtn.textContent = "播放音乐 ♫";
      isMusicPlaying = false;
    } else {
      bgm.play();
      musicBtn.textContent = "暂停音乐 ❚❚";
      isMusicPlaying = true;
    }
  });
}

function startTest() {
  startPage.classList.add("hidden");
  resultPage.classList.add("hidden");
  quizPage.classList.remove("hidden");

  currentQuestionIndex = 0;
  selectedTypes = [];
  resetScores();
  showQuestion();
}

function showQuestion() {
  const currentQuestion = questions[currentQuestionIndex];

  selectedTypes = [];

  progress.textContent = `Track ${String(currentQuestionIndex + 1).padStart(2, "0")} / ${questions.length}`;
  progressFill.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

  questionTitle.textContent = currentQuestion.question;
  optionsBox.innerHTML = "";

  currentQuestion.options.forEach(function(option) {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.textContent = option.text;

    button.addEventListener("click", function() {
      toggleOption(option.type, button);
    });

    optionsBox.appendChild(button);
  });

  nextBtn.disabled = true;
  nextBtn.textContent = "至少选择一个选项";
}

function toggleOption(type, button) {
  const index = selectedTypes.indexOf(type);

  if (index === -1) {
    if (selectedTypes.length >= 2) {
      alert("每题最多选择 2 个选项");
      return;
    }

    selectedTypes.push(type);
    button.classList.add("selected");
  } else {
    selectedTypes.splice(index, 1);
    button.classList.remove("selected");
  }

  if (selectedTypes.length > 0) {
    nextBtn.disabled = false;
    nextBtn.textContent = "播放下一轨";
  } else {
    nextBtn.disabled = true;
    nextBtn.textContent = "至少选择一个选项";
  }
}

function goNextQuestion() {
  if (selectedTypes.length === 0) {
    return;
  }

  selectedTypes.forEach(function(type) {
    scores[type]++;
  });

  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizPage.classList.add("hidden");
  resultPage.classList.remove("hidden");

  const finalType = getFinalType();
  const finalResult = results[finalType];

  resultSong.textContent = finalResult.song;
  resultTitle.textContent = finalResult.title;
  resultDescription.textContent = finalResult.description;
  resultKeywords.textContent = finalResult.keywords;
  resultTime.textContent = finalResult.time;

  if (bgm && finalResult.audio) {
    bgm.src = finalResult.audio;

    if (isMusicPlaying) {
      bgm.play();
    }
  }
}

function getFinalType() {
  const highestScore = Math.max(...Object.values(scores));

  const topTypes = Object.keys(scores).filter(function(type) {
    return scores[type] === highestScore;
  });

  const randomIndex = Math.floor(Math.random() * topTypes.length);

  return topTypes[randomIndex];
}

function restartTest() {
  startTest();
}

function resetScores() {
  scores = {
    tape: 0,
    date: 0,
    star: 0,
    comet: 0,
    romantic: 0,
    bella: 0
  };
}

function copyResult() {
  const text = `我测出来是莫非定律乐团的${resultSong.textContent}：${resultTitle.textContent}。你也来测测你是哪一首莫非定律乐团吧！`;

  navigator.clipboard.writeText(text).then(function() {
    copyBtn.textContent = "已复制结果";

    setTimeout(function() {
      copyBtn.textContent = "复制我的结果";
    }, 1500);
  });
}