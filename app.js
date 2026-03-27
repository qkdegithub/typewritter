const scriptInput = document.getElementById("scriptInput");
const loadBtn = document.getElementById("loadBtn");
const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const modeSelect = document.getElementById("modeSelect");
const speedRange = document.getElementById("speedRange");
const speedLabel = document.getElementById("speedLabel");
const speechOutput = document.getElementById("speechOutput");
const summaryList = document.getElementById("summaryList");
const progressText = document.getElementById("progressText");

const defaultScript = `各位来宾，欢迎来到今天的产品发布会。
我们相信，一个清晰的信息传递方式，能够让复杂的内容更容易被理解。

今天我会分三部分和大家分享：先看问题，再看方案，最后看成果。
请大家关注每一部分的核心变化，以及它们如何形成完整闭环。

最终目标很简单：让每一次表达，都更有节奏、更有重点，也更容易被记住。`;

scriptInput.value = defaultScript;

let paragraphs = [];
let paragraphIndex = 0;
let unitIndex = 0;
let outputText = "";
let timer = null;

function splitParagraphs(rawText) {
  return rawText
    .split(/\n\s*\n/)
    .map((item) => item.replace(/\n+/g, "").trim())
    .filter(Boolean);
}

function splitSentences(text) {
  const matches = text.match(/[^。！？!?；;]+[。！？!?；;]?/g);
  if (!matches) {
    return [text.trim()].filter(Boolean);
  }
  return matches.map((item) => item.trim()).filter(Boolean);
}

function toPoint(sentence) {
  return sentence.replace(/[，、：:]/g, " ").replace(/\s+/g, " ").trim().slice(0, 28);
}

function buildSummary(paragraphText) {
  const sentences = splitSentences(paragraphText).filter((item) => item.length > 0);
  if (!sentences.length) {
    return ["暂无要点"];
  }
  return sentences.slice(0, 5).map((item) => toPoint(item));
}

function buildParagraphData(rawText) {
  return splitParagraphs(rawText).map((text) => ({
    text,
    summary: buildSummary(text),
    charUnits: Array.from(text),
    sentenceUnits: splitSentences(text),
  }));
}

function getUnits(paragraph) {
  return modeSelect.value === "sentence" ? paragraph.sentenceUnits : paragraph.charUnits;
}

function renderSummary() {
  summaryList.innerHTML = "";
  if (!paragraphs.length) {
    progressText.textContent = "未加载文稿";
    return;
  }
  if (paragraphIndex >= paragraphs.length) {
    progressText.textContent = "播放完成";
    return;
  }
  progressText.textContent = `第 ${paragraphIndex + 1} / ${paragraphs.length} 段`;
  paragraphs[paragraphIndex].summary.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    summaryList.appendChild(li);
  });
}

function renderOutput() {
  speechOutput.textContent = outputText;
}

function stopTimer() {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
}

function playbackInterval() {
  const value = Number(speedRange.value);
  if (modeSelect.value === "sentence") {
    return Math.max(180, value * 6);
  }
  return value;
}

function tick() {
  if (!paragraphs.length || paragraphIndex >= paragraphs.length) {
    stopTimer();
    renderSummary();
    return;
  }
  const current = paragraphs[paragraphIndex];
  const units = getUnits(current);
  if (unitIndex < units.length) {
    outputText += units[unitIndex];
    if (modeSelect.value === "sentence") {
      outputText += " ";
    }
    unitIndex += 1;
    renderOutput();
  } else {
    paragraphIndex += 1;
    unitIndex = 0;
    if (paragraphIndex < paragraphs.length) {
      outputText += "\n\n";
      renderOutput();
    }
    renderSummary();
  }
  timer = setTimeout(tick, playbackInterval());
}

function loadScript() {
  stopTimer();
  paragraphs = buildParagraphData(scriptInput.value.trim());
  paragraphIndex = 0;
  unitIndex = 0;
  outputText = "";
  renderOutput();
  renderSummary();
}

function startPlayback() {
  if (!paragraphs.length) {
    loadScript();
  }
  if (!paragraphs.length) {
    return;
  }
  if (timer) {
    return;
  }
  timer = setTimeout(tick, playbackInterval());
}

function pausePlayback() {
  stopTimer();
}

function resetPlayback() {
  stopTimer();
  paragraphIndex = 0;
  unitIndex = 0;
  outputText = "";
  renderOutput();
  renderSummary();
}

loadBtn.addEventListener("click", loadScript);
playBtn.addEventListener("click", startPlayback);
pauseBtn.addEventListener("click", pausePlayback);
resetBtn.addEventListener("click", resetPlayback);
speedRange.addEventListener("input", () => {
  speedLabel.textContent = `${speedRange.value} ms`;
});
modeSelect.addEventListener("change", () => {
  resetPlayback();
});

loadScript();
