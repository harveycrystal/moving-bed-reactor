const lessonItems = document.querySelectorAll("#lessonList li");
const lessonTitle = document.querySelector("#lessonTitle");
const lessonText = document.querySelector("#lessonText");
const partTitle = document.querySelector("#partTitle");
const partText = document.querySelector("#partText");
const statusText = document.querySelector("#statusText");
const contactValue = document.querySelector("#contactValue");
const activityValue = document.querySelector("#activityValue");
const pressureValue = document.querySelector("#pressureValue");
const flowControl = document.querySelector("#flowControl");
const solidControl = document.querySelector("#solidControl");
const regenControl = document.querySelector("#regenControl");
const flowValue = document.querySelector("#flowValue");
const solidValue = document.querySelector("#solidValue");
const regenValue = document.querySelector("#regenValue");
const toggleRun = document.querySelector("#toggleRun");
const catalystParticles = document.querySelector("#catalystParticles");
const fluidBubbles = document.querySelector("#fluidBubbles");
const quizButtons = document.querySelectorAll(".quiz-options button");
const quizFeedback = document.querySelector("#quizFeedback");

const solidLabels = ["極慢", "慢速", "中速", "偏快", "快速"];
const regenLabels = ["不足", "偏低", "標準", "強", "很強"];

const lessons = [
  {
    title: "主反應器逆流接觸",
    text: "移動床反應器內充滿固體觸媒顆粒。觸媒由頂部慢慢往下移動，反應物流體由底部經分布器向上流動，兩者形成逆流接觸。逆流操作可提高濃度差與接觸效率，常用於氣固觸媒反應。",
    part: "reactor",
  },
  {
    title: "進料預熱與分布",
    text: "反應物流體先由泵輸送，經管殼式換熱器預熱後進入反應器底部。分布器的功能是讓流體均勻進入床層，避免短路流、局部過熱或床層利用不均。",
    part: "distributor",
  },
  {
    title: "產物流體排出",
    text: "流體穿過移動床層時與觸媒表面接觸並反應，生成的產物流體由反應器頂部出口排出。出口組成通常受溫度、流量、停留時間與觸媒活性影響。",
    part: "productOutlet",
  },
  {
    title: "觸媒排出與提升",
    text: "反應過程中觸媒可能因積碳、燒結或毒化而失活。失活觸媒從反應器底部經排料閥排出，再由提升氣體帶入提升管，輸送至系統上方的再生器。",
    part: "liftPipe",
  },
  {
    title: "再生與回送",
    text: "再生器會通入空氣等再生介質，使觸媒恢復活性。再生後的觸媒進入進料斗或鎖氣器，再回到反應器頂部，形成可連續操作的觸媒循環。",
    part: "regenerator",
  },
  {
    title: "型式與工程應用",
    text: "移動床常見型式包含逆流立式、十字流式、移動爐格子型、旋轉爐式與多段爐式。實務上可用於煉鐵反應裝置、礦石煅燒、垃圾焚化，以及需要觸媒連續再生的氣固製程。",
    part: "heatExchanger",
  },
];

const partInfo = {
  reactor: {
    title: "移動床反應器",
    text: "核心反應區。固體觸媒形成緩慢下降的床層，反應物流體由底部上升，兩者逆流接觸以進行氣固或氣固觸媒反應。",
  },
  pump: {
    title: "泵",
    text: "提供反應物流體進入系統所需的壓力與流量。流量過低會降低產能，過高則可能增加壓降並縮短停留時間。",
  },
  heatExchanger: {
    title: "管殼式換熱器",
    text: "用於進料預熱或熱量整合，使反應物在進入反應器前接近所需反應溫度。良好的預熱可降低主反應器熱負荷。",
  },
  distributor: {
    title: "分布器",
    text: "將底部進入的流體均勻分散到床層截面。分布不均會造成通道化，使部分觸媒未被充分利用。",
  },
  productOutlet: {
    title: "產物出口",
    text: "反應後的產物流體由頂部排出。因為流體向上流動，出口端通常對應較新鮮、活性較高的上部觸媒區域。",
  },
  dischargeValve: {
    title: "排料閥",
    text: "控制失活觸媒從反應器底部排出的速率。排出太慢會累積低活性觸媒，排出太快則可能造成床層高度與操作穩定性波動。",
  },
  liftPipe: {
    title: "提升管",
    text: "利用提升氣體將失活觸媒由低處帶往高處。提升氣速必須足以輸送顆粒，但也要避免過度磨耗觸媒。",
  },
  regenerator: {
    title: "再生器",
    text: "通入空氣等介質，使失活觸媒恢復活性。若再生反應涉及積碳燃燒，出口通常是煙氣而不是產品氣。",
  },
  hopper: {
    title: "進料斗 / 鎖氣器",
    text: "暫存再生後觸媒，並協助在不同壓力或氣氛區域之間隔離氣體，讓觸媒能穩定回到反應器頂部。",
  },
};

let running = true;
let tick = 0;

function selectLesson(index) {
  const lesson = lessons[index];
  lessonItems.forEach((item) => item.classList.toggle("active", Number(item.dataset.step) === index));
  lessonTitle.textContent = lesson.title;
  lessonText.textContent = lesson.text;
  selectPart(lesson.part);
}

function selectPart(part) {
  const info = partInfo[part] || partInfo.reactor;
  partTitle.textContent = info.title;
  partText.textContent = info.text;
  document.querySelectorAll("[data-part]").forEach((node) => {
    node.classList.toggle("active", node.dataset.part === part);
  });
}

function computeState() {
  const flow = Number(flowControl.value);
  const solid = Number(solidControl.value);
  const regen = Number(regenControl.value);
  const contact = Math.round(Math.min(96, Math.max(42, 56 + flow * 0.27 + solid * 3 - Math.max(0, flow - 78) * 0.35)));
  const activity = Math.round(Math.min(98, Math.max(35, 52 + regen * 10 - solid * 3 + flow * 0.06)));
  const pressureScore = flow * 0.74 + solid * 6;
  const pressure = pressureScore > 82 ? "高" : pressureScore > 55 ? "中" : "低";
  return { flow, solid, regen, contact, activity, pressure };
}

function updateControls() {
  const state = computeState();
  flowValue.textContent = `${state.flow}%`;
  solidValue.textContent = solidLabels[state.solid - 1];
  regenValue.textContent = regenLabels[state.regen - 1];
  contactValue.textContent = `${state.contact}%`;
  activityValue.textContent = `${state.activity}%`;
  pressureValue.textContent = state.pressure;

  if (state.pressure === "高") {
    statusText.textContent = "壓降偏高，需調整流量";
  } else if (state.activity < 65) {
    statusText.textContent = "觸媒活性偏低";
  } else {
    statusText.textContent = "連續穩定運轉";
  }
}

function renderParticles() {
  const state = computeState();
  const solidSpeed = running ? state.solid : 0;
  const fluidSpeed = running ? state.flow / 60 : 0;
  const catalystCount = 90;
  const bubbleCount = Math.round(16 + state.flow / 3.5);

  catalystParticles.innerHTML = Array.from({ length: catalystCount }, (_, index) => {
    const row = Math.floor(index / 10);
    const col = index % 10;
    const drift = Math.sin((tick * 0.025 + row) * solidSpeed) * 5;
    const x = 468 + col * 12 + (row % 2) * 5 + drift;
    const yBase = 288 + row * 34;
    const y = 288 + ((yBase - 288 + tick * 0.25 * solidSpeed + index * 1.9) % 336);
    const r = 4 + (index % 3);
    return `<circle class="particle" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" />`;
  }).join("");

  fluidBubbles.innerHTML = Array.from({ length: bubbleCount }, (_, index) => {
    const lane = index % 7;
    const x = 472 + lane * 17 + Math.sin(tick * 0.04 + index) * 5;
    const y = 640 - ((tick * 1.1 * fluidSpeed + index * 34) % 330);
    const r = 3 + (index % 4);
    return `<circle class="bubble" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" />`;
  }).join("");
}

function animate() {
  if (running) {
    tick += 1;
  }
  renderParticles();
  requestAnimationFrame(animate);
}

lessonItems.forEach((item) => {
  item.querySelector("button").addEventListener("click", () => selectLesson(Number(item.dataset.step)));
});

document.querySelectorAll("[data-part]").forEach((node) => {
  node.addEventListener("click", () => selectPart(node.dataset.part));
  node.addEventListener("focus", () => selectPart(node.dataset.part));
  node.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectPart(node.dataset.part);
    }
  });
});

[flowControl, solidControl, regenControl].forEach((control) => {
  control.addEventListener("input", () => {
    updateControls();
    renderParticles();
  });
});

toggleRun.addEventListener("click", () => {
  running = !running;
  document.body.classList.toggle("paused", !running);
  toggleRun.textContent = running ? "暫停動畫" : "繼續動畫";
  toggleRun.setAttribute("aria-pressed", String(running));
});

quizButtons.forEach((button) => {
  button.addEventListener("click", () => {
    quizButtons.forEach((item) => item.classList.remove("correct", "wrong"));
    const correct = button.dataset.correct === "true";
    button.classList.add(correct ? "correct" : "wrong");
    quizFeedback.textContent = correct
      ? "答對了。逆流接觸是移動床反應器的重要特徵，可讓流體與逐步更新的觸媒床層維持有效接觸。"
      : "再想一下。移動床的固體顆粒會慢慢下降，而反應物流體通常由底部往上通過床層。";
  });
});

selectLesson(0);
updateControls();
renderParticles();
animate();
