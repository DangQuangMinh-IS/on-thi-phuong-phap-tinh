"use strict";

const main = document.querySelector("main");
const progressDialog = document.querySelector("#progress-dialog");
const progressFile = document.querySelector("#import-file");
const saveKey = "phuong-phap-tinh-v1";
const keys = sessions.flat().map(([id]) => id);
const chapterIds = chapters.map(chapter => chapter.id);
const questionIds = questions.map((_, index) => index);
const validSet = (data, values) => Array.isArray(data)
  ? [...new Set(data.filter(item => values.includes(item)))]
  : [];
const finite = (value, maximum) => Number.isFinite(value) && value >= 0 && value <= maximum;
const cleanText = value => typeof value === "string" ? value.slice(0, 12000) : "";
const escape = value => String(value).replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

function sanitize(value) {
  const data = value && typeof value === "object" ? value : {};
  return {
    mode: data.mode === 4 ? 4 : 3,
    plan: validSet(data.plan, keys),
    done: validSet(data.done, chapterIds),
    misses: validSet(data.misses, questionIds),
    correct: validSet(data.correct, questionIds),
    notes: Object.fromEntries(chapterIds.map(id => [id, cleanText(data.notes?.[id])])),
    deadline: finite(data.deadline, Date.now()+3600000) ? data.deadline : 0,
    mockFinished: data.mockFinished === true,
    scores: mock.map(([,points], i) => {
      const score = data.scores?.[i];
      return finite(score, points) && Number.isInteger(score * 2) ? score : 0;
    })
  };
}

let state;
try {
  state = sanitize(JSON.parse(localStorage.getItem(saveKey)));
} catch {
  state = sanitize(null);
}
let quiz = null;
let quizFilter = "all";
let activePlot = "root";
let labValue = plotModes.root.value;
let timer = null;
let resize = null;
let currentRoute = "";

function save() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(state));
    return true;
  } catch {
    document.querySelector("#status").textContent = "Trình duyệt không lưu được dữ liệu. Hãy tải bản sao trong mục tiến độ.";
    return false;
  }
}

function updateProgress() {
  const count = state.done.length;
  document.querySelector("#header-progress").textContent = `${count}/7 chương`;
  document.querySelector("#progress-summary").textContent =
    `${count}/7 chương đã tự kiểm · ${state.plan.length}/10 phiên đã xong · ${state.correct.length}/21 câu đã trả lời đúng.`;
  document.querySelector("#dialog-progress").value = count;
}

function linkFor(target) {
  if (typeof target === "number") return `#chuong-${target}`;
  return target === "mock" ? "#de-thu" : "#luyen";
}

function duration(minutes) {
  const hours = Math.floor(minutes/60);
  const rest = minutes%60;
  return [hours ? `${hours} giờ` : "", rest ? `${rest} phút` : ""].filter(Boolean).join(" ");
}

function planHTML() {
  const minutesIndex = state.mode === 3 ? 2 : 3;
  return sessions.map((day,i) => {
    const minutes = day.reduce((sum, item) => sum + item[minutesIndex],0);
    return `<div class="day panel">
      <div class="day-head"><h3>Ngày ${i+1} · ${i ? "Hoàn tất và luyện đề" : "Tập các bước tính"}</h3><span>${duration(minutes)}</span></div>
      ${day.map(([id,target,normal,quick,title,description]) => `<div class="plan-row">
        <input type="checkbox" data-plan="${id}" aria-label="Đã xong: ${title}" ${state.plan.includes(id) ? "checked" : ""}>
        <a href="${linkFor(target)}"><strong>${title}</strong><small>${description}</small></a>
        <span class="mins">${state.mode === 3 ? normal : quick} phút</span>
      </div>`).join("")}
    </div>`;
  }).join("");
}

function tiles(detail = false) {
  return `<div class="chapter-grid ${detail ? "chap-list" : ""}">${chapters.map(chapter => `
    <a class="chapter-tile ${chapter.color}" href="#chuong-${chapter.id}">
      <span class="tile-top"><span>Chương ${chapter.id}</span><span>${state.done.includes(chapter.id) ? "✓ Đã học" : chapter.tag}</span></span>
      <strong>${chapter.name}</strong>
      ${detail ? `<p>${chapter.cue}</p>` : ""}
    </a>`).join("")}</div>`;
}

function home() {
  const next = sessions.flat().find(([id]) => !state.plan.includes(id));
  return `<section class="hero" aria-labelledby="home-title">
    <div>
      <div class="context">Lộ trình ôn thi trong 2 ngày</div>
      <h1 id="home-title">Phương pháp<br>tính.</h1>
      <p>Ôn theo dạng bài. Tự lập bảng tính, kiểm sai số và luyện một đề tổng hợp trước giờ thi.</p>
      <div class="actions">
        <a id="start-link" class="button primary" href="${next ? linkFor(next[1]) : "#luyen"}">${state.plan.length && next ? "Học phiên tiếp theo" : next ? "Bắt đầu ôn" : "Ôn lại câu hỏi"} <span aria-hidden="true">→</span></a>
        <a class="button secondary" href="#de-thu">Mở đề thử</a>
      </div>
    </div>
    <figure>
      <figcaption class="plot-title">Chia đôi tìm nghiệm <span>f(x) = x³ − x − 1</span></figcaption>
      <canvas id="hero-plot" role="img" aria-label="Chia đôi thu hẹp khoảng chứa nghiệm từ [1; 2] xuống [1,25; 1,375] sau ba lần chia."></canvas>
      <div class="plot-foot"><span class="plot-key">Khoảng chứa nghiệm</span><a href="#mo-phong"><strong>Thử mô phỏng ↗</strong></a></div>
    </figure>
  </section>
  <div class="home-grid">
    <section aria-labelledby="plan-title">
      <div class="section-top"><div><h2 id="plan-title">Lịch ôn 2 ngày</h2><p id="session-progress">${state.plan.length}/10 phiên đã xong</p></div>
        <div class="segmented" role="group" aria-label="Thời lượng ôn"><button type="button" data-action="plan-mode" data-value="3" aria-pressed="${state.mode === 3}">10 giờ</button><button type="button" data-action="plan-mode" data-value="4" aria-pressed="${state.mode === 4}">5 giờ</button></div>
      </div>
      <div id="plan-days">${planHTML()}</div>
      <p class="below-note">Thời lượng là giờ học thực, chưa gồm nghỉ. Phân bổ dựa trên slide và số dạng bài. Nếu chỉ còn một buổi, chọn 5 giờ và giữ phần chữa bài.</p>
    </section>
    <aside class="panel sidebox">
      <h2>Mỗi phiên học thế nào?</h2>
      <p>Trong khoảng 25 phút, làm một vòng theo cùng quy trình.</p>
      <ol class="steps">
        <li><strong>5 phút · Nhận dạng</strong><span>Viết đầu vào, điều kiện áp dụng và công thức.</span></li>
        <li><strong>5 phút · Xem một mẫu</strong><span>Đi theo từng dòng, chú ý vị trí dễ sai.</span></li>
        <li><strong>10 phút · Tự làm lại</strong><span>Đóng lời giải. Dùng giấy và máy tính nếu được phép.</span></li>
        <li><strong>5 phút · Tự kiểm</strong><span>Thế ngược, kiểm cận sai số hoặc so với đáp án. Ghi một lỗi cần ôn lại.</span></li>
      </ol>
      <a class="plain" href="#luyen">Tự kiểm bằng 21 câu hỏi →</a>
    </aside>
  </div>
  <section aria-labelledby="map-title">
    <div class="section-top"><div><h2 id="map-title">Bản đồ 7 chương</h2><p>Sai số là nền tảng. Nội suy dẫn sang đạo hàm và tích phân. Lặp đơn xuất hiện ở cả phương trình và hệ phương trình.</p></div></div>
    ${tiles()}
  </section>`;
}

function intro(title, description) {
  return `<header class="page-intro"><h1>${title}</h1><p>${description}</p></header>`;
}

function memoryMap({prompt,steps,reminder,example}) {
  return `<section class="panel memory-map" aria-labelledby="memory-title">
    <h2 id="memory-title">Từ độ lệch đến công thức sai số</h2>
    <p>${prompt}</p>
    <ol class="memory-steps">
      ${steps.map(([label,formula,reason]) => `<li>
        <details><summary><strong>${label}</strong><span class="formula">${formula}</span></summary><p>${reason}</p></details>
      </li>`).join("")}
    </ol>
    <p class="memory-reminder"><strong>Tự nhắc</strong> · ${reminder}</p>
    <details class="memory-example"><summary>${example[0]}</summary><p>${example[1]}</p><p><strong>Đối chiếu cách suy</strong> · ${example[2]}</p></details>
  </section>`;
}

function chapterPage(chapter) {
  const plot = Object.keys(plotModes).find(key => plotModes[key].chapter === chapter.id);
  return `<a class="back" href="#chuong">← Bản đồ 7 chương</a>
    <header class="page-intro chapter-head ${chapter.color}">
      <div class="context">Chương ${chapter.id} · ${chapter.tag}</div>
      <h1>${chapter.name}</h1><p>${chapter.cue}</p>
    </header>
    ${chapter.memory ? memoryMap(chapter.memory) : ""}
    <div class="two-columns">
      <section class="stack" aria-label="Phương pháp và công thức">
        ${chapter.methods.map(([name,ref,condition,formula,algorithm,example,tip]) => `<article class="panel method">
          <h3>${name}</h3><div class="small">Slide chương ${chapter.id} · ${ref}</div>
          <p><strong>Điều kiện</strong> · ${condition}</p>
          <div class="formula">${formula}</div>
          <p><strong>Cách làm</strong> · ${algorithm}</p>
          <details><summary>Xem ví dụ giải</summary><p>${example}</p></details>
          <details><summary>Điểm dễ sai</summary><p>${tip.trim()}</p></details>
        </article>`).join("")}
      </section>
      <aside class="stack">
        <section class="panel sidebox">
          <h2>Đích của chương</h2><p>${chapter.goal}</p>
          <div class="actions"><a class="button primary" href="#luyen-${chapter.id}">Tự kiểm chương ${chapter.id}</a>
          ${plot ? `<a class="button secondary" href="#mo-phong-${plot}">Mở mô phỏng</a>` : ""}</div>
          <label class="self-check"><input type="checkbox" data-done="${chapter.id}" ${state.done.includes(chapter.id) ? "checked" : ""}>Tôi đã tự làm được một bài</label>
        </section>
        <section class="panel">
          <h3><label for="chapter-notes">Sổ lỗi chương ${chapter.id}</label></h3>
          <textarea id="chapter-notes" class="notes" data-notes="${chapter.id}" maxlength="12000" placeholder="Tôi sai ở bước nào? Lần sau sẽ kiểm tra gì?">${escape(state.notes[chapter.id])}</textarea>
          <p class="small" id="notes-status">Ghi chú được lưu trong trình duyệt.</p>
        </section>
      </aside>
    </div>`;
}

function quizQuestions(filter) {
  if (filter === "wrong") return [...state.misses];
  return questionIds.filter(index => filter === "all" || questions[index][0] === Number(filter));
}

function startQuiz(filter) {
  quizFilter = filter;
  quiz = {queue: quizQuestions(filter), position: 0, picked: null, score: 0};
}

function quizBody() {
  if (!quiz.queue.length) {
    return `<div class="panel"><h3>Chưa có câu cần làm lại</h3><p>Chọn một chương hoặc bộ tổng hợp để bắt đầu.</p></div>`;
  }
  if (quiz.position >= quiz.queue.length) {
    return `<article class="panel"><h2>${quiz.score}/${quiz.queue.length} câu đúng</h2>
      <p>${state.misses.length ? `Còn ${state.misses.length} câu trong danh sách làm lại.` : "Bạn đã xử lý hết câu sai đã ghi."}</p>
      <div class="actions"><button class="button primary" data-action="quiz-restart">Làm lại bộ này</button>
      ${state.misses.length ? '<button class="button secondary" data-action="quiz-wrong">Làm lại câu sai</button>' : ""}
      <a class="button secondary" href="#de-thu">Sang đề tự luận</a></div></article>`;
  }
  const [chapter, prompt, options, correct, why] = questions[quiz.queue[quiz.position]];
  const answered = quiz.picked !== null;
  const buttons = options.map((option,i) => {
    const result = answered && i === correct ? "correct" : answered && i === quiz.picked ? "wrong" : "";
    return `<button class="option ${result}" type="button" data-action="answer" data-value="${i}" ${answered ? "disabled" : ""}>
      <strong>${["A","B","C"][i]}.</strong> ${option}${result ? ` <strong>(${result === "correct" ? "Đáp án đúng" : "Bạn chọn"})</strong>` : ""}
    </button>`;
  }).join("");
  return `<article class="panel">
    <p class="small">Câu ${quiz.position+1}/${quiz.queue.length} · <a class="plain" href="#chuong-${chapter}">Chương ${chapter}</a></p>
    <h3 id="question-heading" tabindex="-1">${prompt}</h3><div class="quiz-options">${buttons}</div>
    ${answered ? `<div id="quiz-feedback" tabindex="-1" class="feedback ${quiz.picked === correct ? "correct" : "wrong"}">
      <strong>${quiz.picked === correct ? "Đúng." : "Chưa đúng."}</strong> ${why}</div>
      <button class="button primary" type="button" data-action="quiz-next">${quiz.position+1 === quiz.queue.length ? "Xem kết quả" : "Câu tiếp theo →"}</button>` : ""}
  </article>`;
}

function quizPage(filter) {
  if (!quiz || quizFilter !== filter) startQuiz(filter);
  return `${intro("Tự kiểm kiến thức", "Chọn đáp án để xem cách tính hoặc điều kiện áp dụng ngay. Câu làm sai được giữ lại để ôn tiếp.")}
    <section class="filtered">
      <div class="toolbar">
        <label for="quiz-filter"><strong>Bộ câu hỏi</strong></label>
        <select id="quiz-filter"><option value="all" ${filter === "all" ? "selected" : ""}>Tổng hợp · 21 câu</option>
          ${chapters.map(({id,name}) => `<option value="${id}" ${filter === String(id) ? "selected" : ""}>Chương ${id} · ${name}</option>`).join("")}
          <option value="wrong" ${filter === "wrong" ? "selected" : ""}>Câu cần làm lại</option>
        </select>
        <a class="button secondary" href="#de-thu">Đề thử tự luận →</a>
      </div>
      <div id="quiz-body">${quizBody()}</div>
    </section>`;
}

function mockTotal() {
  return numberVi(state.scores.reduce((a,b) => a+b,0),1) + "/10 điểm";
}

function mockPage() {
  const minutes = state.mode === 4 ? 45 : 60;
  return `${intro("Đề thử tự luận", `7 câu · 10 điểm · ${minutes} phút theo lộ trình đã chọn. Tự làm trên giấy rồi mở lời giải để chấm.`)}
    <section class="filtered stack">
      <div class="panel toolbar">
        <span class="timer" id="timer-label">${state.mockFinished ? "Đã nộp" : `${minutes}:00`}</span>
        ${state.mockFinished ? `<strong id="mock-total">${mockTotal()}</strong><button class="button secondary" data-action="mock-reset">Bắt đầu lượt mới</button>`
          : `${state.deadline ? "" : '<button class="button primary" data-action="mock-start">Bắt đầu bấm giờ</button>'}
          <button class="button secondary" data-action="mock-finish">Nộp và đối chiếu</button>`}
      </div>
      ${mock.map(([chapter,points,prompt,answer,rubric],i) => `<article class="panel mock-card">
        <p class="small">Câu ${i+1} · Chương ${chapter} · ${numberVi(points)} điểm</p><h3>${prompt}</h3>
        ${state.mockFinished ? `<details><summary>Lời giải và thang điểm</summary><p>${answer}</p><p class="small">${rubric}</p></details>
          <label class="self-check">Điểm tự chấm
          <select data-score="${i}" aria-label="Điểm câu ${i+1}">${Array.from({length: points*2+1},(_,n) => `
            <option value="${n/2}" ${state.scores[i] === n/2 ? "selected" : ""}>${numberVi(n/2)} / ${numberVi(points)}</option>`).join("")}</select></label>` : ""}
      </article>`).join("")}
    </section>`;
}

function labPage() {
  const mode = plotModes[activePlot];
  return `${intro("Thử trên đồ thị", "Đổi số bước để nhìn cách thuật toán tiến tới nghiệm hoặc thay đổi sai số.")}
    <section class="panel lab-panel">
      <div class="section-top"><div><h2>${mode.name}</h2><p>${mode.equation}</p></div>
        <div class="segmented" role="group" aria-label="Phương pháp mô phỏng">${Object.entries(plotModes).map(([key,value]) =>
          `<button type="button" data-action="plot-select" data-value="${key}" aria-pressed="${activePlot === key}">${value.name}</button>`).join("")}</div>
      </div>
      <p>${mode.description}</p>
      <div class="lab-controls"><label for="lab-range">${mode.label}</label>
        <input type="range" id="lab-range" min="${mode.min}" max="${mode.max}" step="${mode.step}" value="${labValue}">
        <output id="lab-count" for="lab-range">${labValue}</output>
      </div>
      <canvas id="lab-plot" role="img" aria-label="Đồ thị ${mode.equation}" aria-describedby="lab-result"></canvas>
      <div class="plot-foot"><span class="plot-key">${mode.legend[0]}</span><span class="plot-key exact">${mode.legend[1]}</span></div>
      <p id="lab-result"></p>
      <div id="lab-table" class="table-wrap" role="region" aria-label="Bảng giá trị mô phỏng" tabindex="0"></div>
      <p class="below-note"><a class="plain" href="#chuong-${mode.chapter}">Xem công thức chương ${mode.chapter} →</a></p>
    </section>`;
}

function syncLab() {
  const mode = plotModes[activePlot];
  const data = mode.calculate(labValue);
  paintPlot(document.querySelector("#lab-plot"),activePlot,data);
  document.querySelector("#lab-count").textContent = labValue;
  document.querySelector("#lab-result").textContent = mode.result(data);
  const rows = data.rows || data.nodes;
  document.querySelector("#lab-table").innerHTML = rows.length
    ? `<table><thead><tr>${mode.headers.map(cell => `<th scope="col">${cell}</th>`).join("")}</tr></thead>
        <tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${numberVi(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>`
    : "<p>Chưa thực hiện bước chia. Kéo thanh để tạo bảng.</p>";
}

function updateTimer() {
  const label = document.querySelector("#timer-label");
  if (!label || !state.deadline) return;
  const left = Math.max(0, Math.ceil((state.deadline-Date.now())/1000));
  if (state.mockFinished) {
    label.textContent = left ? "Đã nộp" : "Hết giờ";
    return;
  }
  label.textContent = `${String(Math.floor(left/60)).padStart(2,"0")}:${String(left%60).padStart(2,"0")}`;
  if (left === 0) {
    state.mockFinished = true;
    save();
    document.querySelector("#status").textContent = "Hết giờ. Bạn có thể đối chiếu lời giải.";
    render();
  }
}

function render(focus = false) {
  clearInterval(timer);
  resize?.disconnect();
  const route = location.hash.slice(1);
  currentRoute = route;
  const chapter = route.match(/^chuong-([1-7])$/);
  const filter = route.match(/^luyen-([1-7]|wrong)$/);
  let nav = "lo-trinh";
  if (chapter) {
    nav = "chuong";
    main.innerHTML = chapterPage(chapters[Number(chapter[1])-1]);
  } else if (route === "chuong") {
    nav = "chuong";
    main.innerHTML = intro("Bản đồ 7 chương", "Chọn chương theo dạng bài. Mỗi phương pháp có điều kiện, công thức, ví dụ giải và chỗ tra trong slide.") + tiles(true);
  } else if (route === "luyen" || filter) {
    nav = "luyen";
    main.innerHTML = quizPage(filter?.[1] || "all");
  } else if (route === "de-thu") {
    nav = "luyen";
    main.innerHTML = mockPage();
    updateTimer();
    if (state.deadline && !state.mockFinished) timer = setInterval(updateTimer,250);
  } else if (route === "mo-phong" || /^mo-phong-(root|euler|integral)$/.test(route)) {
    nav = "mo-phong";
    const next = route.split("-")[2] || "root";
    if (next !== activePlot) labValue = plotModes[next].value;
    activePlot = next;
    main.innerHTML = labPage();
    const canvas = document.querySelector("#lab-plot");
    syncLab();
    resize = new ResizeObserver(() => paintPlot(canvas, activePlot, plotModes[activePlot].calculate(labValue)));
    resize.observe(canvas);
  } else {
    main.innerHTML = home();
    const canvas = document.querySelector("#hero-plot");
    const data = bisection(3);
    const draw = () => paintPlot(canvas,"root",data,true);
    draw();
    resize = new ResizeObserver(draw);
    resize.observe(canvas);
  }
  document.querySelectorAll("[data-nav]").forEach(link => {
    if (link.dataset.nav === nav) link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
  });
  updateProgress();
  if (focus) {
    window.scrollTo({top:0, behavior:"instant"});
    main.focus({preventScroll:true});
  }
}

function replaceQuiz(focusSelector) {
  const body = document.querySelector("#quiz-body");
  body.innerHTML = quizBody();
  const target = body.querySelector(focusSelector) || body.querySelector("button");
  target?.focus();
}

function showFinishedMock() {
  state.mockFinished = true;
  state.deadline = 0;
  save();
  render();
  document.querySelector("[data-action='mock-reset']").focus();
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const {action,value} = button.dataset;
  switch (action) {
    case "open-progress":
      updateProgress();
      document.querySelector("#import-status").textContent = "";
      progressDialog.showModal();
      break;
    case "export": {
      const data = new Blob([JSON.stringify({version:1, progress:state},null,2)],{type:"application/json"});
      const url = URL.createObjectURL(data);
      const download = document.createElement("a");
      download.href = url;
      download.download = "tien-do-phuong-phap-tinh.json";
      download.click();
      setTimeout(() => URL.revokeObjectURL(url),1000);
      document.querySelector("#import-status").textContent = "Đã tạo tệp bản sao.";
      break;
    }
    case "import":
      progressFile.click();
      break;
    case "plan-mode":
      state.mode = Number(value);
      save();
      document.querySelector("#plan-days").innerHTML = planHTML();
      document.querySelectorAll("[data-action='plan-mode']").forEach(control => {
        control.setAttribute("aria-pressed",control.dataset.value === value);
      });
      break;
    case "answer": {
      if (quiz.picked !== null) break;
      const index = quiz.queue[quiz.position];
      quiz.picked = Number(value);
      if (questions[index][3] === quiz.picked) {
        quiz.score++;
        state.correct = [...new Set([...state.correct,index])];
        state.misses = state.misses.filter(item => item !== index);
      } else {
        state.misses = [...new Set([...state.misses,index])];
      }
      save();
      replaceQuiz("#quiz-feedback");
      break;
    }
    case "quiz-next":
      quiz.position++;
      quiz.picked = null;
      replaceQuiz("#question-heading");
      break;
    case "quiz-restart":
      startQuiz(quizFilter);
      replaceQuiz("#question-heading");
      break;
    case "quiz-wrong":
      if (currentRoute === "luyen-wrong") {
        startQuiz("wrong");
        replaceQuiz("#question-heading");
      } else {
        location.hash = "luyen-wrong";
      }
      break;
    case "plot-select":
      location.hash = `mo-phong-${value}`;
      break;
    case "mock-start":
      state.deadline = Date.now() + (state.mode === 4 ? 45 : 60)*60000;
      save();
      render();
      document.querySelector("[data-action='mock-finish']").focus();
      break;
    case "mock-finish":
      showFinishedMock();
      break;
    case "mock-reset":
      state.deadline = 0;
      state.mockFinished = false;
      state.scores = mock.map(() => 0);
      save();
      render();
      document.querySelector("[data-action='mock-start']").focus();
      break;
  }
});

function toggle(items, id, checked) {
  return checked ? [...new Set([...items,id])] : items.filter(item => item !== id);
}

document.addEventListener("change", event => {
  const input = event.target;
  const {plan,done,score} = input.dataset;
  if (plan) {
    state.plan = toggle(state.plan,plan,input.checked);
    save();
    document.querySelector("#session-progress").textContent = `${state.plan.length}/10 phiên đã xong`;
    const next = sessions.flat().find(([id]) => !state.plan.includes(id));
    const start = document.querySelector("#start-link");
    start.href = next ? linkFor(next[1]) : "#luyen";
    start.textContent = next ? (state.plan.length ? "Học phiên tiếp theo →" : "Bắt đầu ôn →") : "Ôn lại câu hỏi →";
    updateProgress();
  } else if (done) {
    state.done = toggle(state.done,Number(done),input.checked);
    save();
    updateProgress();
  } else if (score !== undefined) {
    state.scores[Number(score)] = Number(input.value);
    save();
    document.querySelector("#mock-total").textContent = mockTotal();
  } else if (input.id === "quiz-filter") {
    location.hash = input.value === "all" ? "luyen" : `luyen-${input.value}`;
  }
});

document.addEventListener("input", event => {
  const input = event.target;
  if (input.id === "lab-range") {
    labValue = Number(input.value);
    syncLab();
  } else if (input.dataset.notes) {
    state.notes[input.dataset.notes] = cleanText(input.value);
    document.querySelector("#notes-status").textContent = save()
      ? "Đã lưu trong trình duyệt." : "Chưa lưu được. Tải bản sao để giữ ghi chú.";
  }
});

progressFile.addEventListener("change", async () => {
  const file = progressFile.files[0];
  if (!file) return;
  const message = document.querySelector("#import-status");
  try {
    if (file.size > 700000) throw new Error("Tệp quá lớn.");
    const data = JSON.parse(await file.text());
    if (data?.version !== 1 || !data.progress || typeof data.progress !== "object") {
      throw new Error("Chọn đúng tệp bản sao do sổ tay tạo.");
    }
    const imported = sanitize(data.progress);
    for (const key of ["plan","done","correct","misses"]) {
      state[key] = [...new Set([...state[key],...imported[key]])];
    }
    state.mode = imported.mode;
    chapterIds.forEach(id => {
      if (imported.notes[id]) state.notes[id] = imported.notes[id];
    });
    if (imported.mockFinished && !state.mockFinished && !state.deadline) {
      state.mockFinished = true;
      state.scores = imported.scores;
    }
    const persisted = save();
    if (quiz && quizFilter === "wrong") startQuiz("wrong");
    render();
    message.textContent = persisted ? "Đã gộp bản sao vào tiến độ hiện tại." : "Đã nhập cho phiên này, nhưng trình duyệt chưa lưu được.";
  } catch (error) {
    message.textContent = error instanceof SyntaxError ? "Tệp JSON không hợp lệ." : error.message;
  } finally {
    progressFile.value = "";
  }
});

window.addEventListener("hashchange", () => {
  if (location.hash === "#noi-dung") {
    main.focus();
    history.replaceState(null,"",currentRoute ? `#${currentRoute}` : location.pathname);
  } else {
    render(true);
  }
});

render();
