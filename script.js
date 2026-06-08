const results = {
  tape: {
    song: "《磁带里的人》",
    title: "复古回忆收藏家",
    keywords: "复古、怀旧、细腻、慢热、旧电影感",
    description:
      "你像一盘被反复倒带的旧磁带，表面看起来安静，其实心里保存着很多没有说出口的片段。你对过去有一种特殊的敏感，可能是一段关系、一座城市、一个傍晚，别人早就忘了，但你还会在某个深夜突然想起。",
    time: "适合你在凌晨整理旧照片、翻聊天记录、或者一个人听老歌的时候听。"
  },

  date: {
    song: "《约会在星期天晚上》",
    title: "浪漫预告片主角",
    keywords: "暧昧、城市、夜晚、浪漫、电影感",
    description:
      "你是那种会把普通生活过成电影预告片的人。星期天晚上、便利店灯光、地铁末班车、街边的风，对别人来说只是日常，对你来说却像一场即将发生的浪漫剧情。",
    time: "适合你在出门前、等消息时、或者幻想一场夜晚约会的时候听。"
  },

  star: {
    song: "《纸星星》",
    title: "温柔愿望保存者",
    keywords: "温柔、愿望、敏感、治愈、轻盈",
    description:
      "你有一种很轻很软的气质，像把愿望折成纸星星藏进玻璃瓶里。你不一定会大声表达自己的渴望，但你其实很认真地相信某些微小的美好。",
    time: "适合你在想哭但又不想太狼狈，或者想给自己一点安慰的时候听。"
  },

  comet: {
    song: "《I Met a Comet》",
    title: "宇宙偶遇幻想家",
    keywords: "宇宙、偶遇、幻想、疏离、心动",
    description:
      "你像一个生活在人群里的外星人。你平时看起来正常，但脑子里常常飞过很多奇怪又美丽的想法。你相信偶遇、相信暗号、相信人与人之间某种无法解释的吸引力。",
    time: "适合你在坐车看窗外、夜晚散步、或者觉得人生应该发生点什么的时候听。"
  },

  romantic: {
    song: "《罗曼蒂克终曲》",
    title: "清醒的浪漫主义者",
    keywords: "告别、克制、成熟、漂亮、清醒",
    description:
      "你不是不浪漫，你只是已经过了盲目相信一切的阶段。你知道很多关系会结束，很多心动会变淡，但你依然愿意认真感受。",
    time: "适合你在一段关系结束后，或者想体面地和过去告别时听。"
  },

  bella: {
    song: "《Bella Vita》",
    title: "优雅生活逃亡者",
    keywords: "优雅、微醺、逃离、审美、复古",
    description:
      "你喜欢漂亮的生活，但不是肤浅的漂亮。你会被餐桌上的烛光、黄昏的街道、微醺的空气、精致但有点疏离的氛围吸引。",
    time: "适合你在黄昏散步、微醺、或者想短暂逃离现实的时候听。"
  }
};

const questions = [
  {
    question: "如果你的生活是一部电影，你希望它是什么质感？",
    options: [
      { text: "胶片旧电影，画面有颗粒感", type: "tape" },
      { text: "都市爱情片，发生在星期天夜晚", type: "date" },
      { text: "柔和的青春片，里面有很多小愿望", type: "star" },
      { text: "科幻爱情片，主角在宇宙里相遇", type: "comet" }
    ]
  },

  {
    question: "你最容易被哪种瞬间打动？",
    options: [
      { text: "翻到一张很久以前的照片", type: "tape" },
      { text: "和喜欢的人在夜晚街头并肩走", type: "date" },
      { text: "别人记得你随口说过的一句话", type: "star" },
      { text: "在陌生地方遇见一个很像命运的人", type: "comet" }
    ]
  },

  {
    question: "你面对喜欢的人时通常是什么状态？",
    options: [
      { text: "表面平静，心里已经循环播放一万遍", type: "tape" },
      { text: "会制造偶遇，但假装不是故意的", type: "date" },
      { text: "很小心，怕自己的喜欢给对方压力", type: "star" },
      { text: "一旦心动就像彗星撞进生活", type: "comet" }
    ]
  },

  {
    question: "哪一句话最像你的内心独白？",
    options: [
      { text: "有些人已经离开，但声音还留在磁带里。", type: "tape" },
      { text: "这个夜晚很普通，但因为你变得像约会。", type: "date" },
      { text: "我把不能说出口的愿望，都偷偷折起来。", type: "star" },
      { text: "我不知道你从哪里来，但我刚好遇见你。", type: "comet" }
    ]
  },

  {
    question: "你最喜欢哪种夜晚？",
    options: [
      { text: "一个人在房间里听老歌", type: "tape" },
      { text: "有一点暧昧、有一点期待的夜晚", type: "date" },
      { text: "安静、柔软、适合许愿的夜晚", type: "star" },
      { text: "星星很多，好像随时会发生奇遇的夜晚", type: "comet" }
    ]
  },

  {
    question: "你最害怕哪种关系状态？",
    options: [
      { text: "对方已经忘了，但自己还记得很清楚", type: "tape" },
      { text: "一直暧昧，却没有真正开始", type: "date" },
      { text: "自己太敏感，最后变得小心翼翼", type: "star" },
      { text: "相遇太短，像彗星一样一闪而过", type: "comet" }
    ]
  },

  {
    question: "如果要选择一种颜色代表你最近的状态，你会选？",
    options: [
      { text: "暗红色，像旧唱片封面", type: "tape" },
      { text: "霓虹粉紫色，像城市夜景", type: "date" },
      { text: "奶白色，像纸星星和小夜灯", type: "star" },
      { text: "深蓝色，像宇宙和远方", type: "comet" }
    ]
  },

  {
    question: "你更喜欢哪种歌词？",
    options: [
      { text: "像回忆一样，越听越有后劲", type: "tape" },
      { text: "有画面感，像在讲一场夜晚约会", type: "date" },
      { text: "温柔、轻盈，但突然让人想哭", type: "star" },
      { text: "有幻想感，像现实里突然出现宇宙信号", type: "comet" }
    ]
  },

  {
    question: "如果一段关系要结束，你更希望它是什么样？",
    options: [
      { text: "安静地放进回忆里，以后偶尔想起", type: "tape" },
      { text: "至少有一个漂亮的夜晚可以纪念", type: "date" },
      { text: "彼此都温柔一点，不要太难堪", type: "star" },
      { text: "像彗星划过，短暂但足够明亮", type: "comet" },
      { text: "体面告别，不回头，也不否认曾经心动", type: "romantic" }
    ]
  },

  {
    question: "你希望一首歌帮你完成什么？",
    options: [
      { text: "保存一段回不去的记忆", type: "tape" },
      { text: "制造一场浪漫的开始", type: "date" },
      { text: "把心里柔软的地方保护起来", type: "star" },
      { text: "带我逃离现实，进入另一个宇宙", type: "comet" },
      { text: "让我优雅地从生活里短暂出走", type: "bella" }
    ]
  }
];

let currentQuestionIndex = 0;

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

const progress = document.getElementById("progress");
const progressFill = document.getElementById("progress-fill");
const questionTitle = document.getElementById("question-title");
const optionsBox = document.getElementById("options-box");

const resultSong = document.getElementById("result-song");
const resultTitle = document.getElementById("result-title");
const resultDescription = document.getElementById("result-description");
const resultKeywords = document.getElementById("result-keywords");
const resultTime = document.getElementById("result-time");

startBtn.addEventListener("click", startTest);
restartBtn.addEventListener("click", restartTest);
copyBtn.addEventListener("click", copyResult);

function startTest() {
  startPage.classList.add("hidden");
  resultPage.classList.add("hidden");
  quizPage.classList.remove("hidden");

  currentQuestionIndex = 0;
  resetScores();
  showQuestion();
}

function showQuestion() {
  const currentQuestion = questions[currentQuestionIndex];

  progress.textContent = `Track ${String(currentQuestionIndex + 1).padStart(2, "0")} / ${questions.length}`;
  progressFill.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

  questionTitle.textContent = currentQuestion.question;
  optionsBox.innerHTML = "";

  currentQuestion.options.forEach(function(option) {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.textContent = option.text;

    button.addEventListener("click", function() {
      chooseOption(option.type);
    });

    optionsBox.appendChild(button);
  });
}

function chooseOption(type) {
  scores[type]++;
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
}

function getFinalType() {
  let highestType = "tape";
  let highestScore = scores[highestType];

  for (let type in scores) {
    if (scores[type] > highestScore) {
      highestType = type;
      highestScore = scores[type];
    }
  }

  return highestType;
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
const bgm = document.getElementById("bgm");
const musicBtn = document.getElementById("music-btn");

let isMusicPlaying = false;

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