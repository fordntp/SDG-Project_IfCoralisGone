/* ถ้าปะการังหายไป — dive simulation + checklist */
(function () {
  "use strict";

  /* ---------------- dive simulation ---------------- */
  // Each step: the bad choice damages (`kill`) corals or removes (`hide`) / adds (`show`) animals;
  // the good choice brings life into the scene. Explanations use the site's verified content.
  var STEPS = [
    {
      scene: "จองทัวร์",
      q: "คุณจะเลือกเรือทัวร์ดำน้ำตื้นแบบไหน?",
      good: { text: "เรือที่จอดโดยผูกกับทุ่นจอดเรือ", fb: "เยี่ยม! ทุ่นจอดเรือช่วยให้เรือไม่ต้องทิ้งสมอลงบนแนวปะการัง", show: ["boat"] },
      bad: { text: "ลำไหนก็ได้ ราคาถูกที่สุด (ทิ้งสมอลงในแนวปะการัง)", fb: "สมอเรือที่ทิ้งลงในแนวปะการังจะครูดให้ปะการังแตกหักเป็นแนวยาว ลองเลือกทัวร์ที่ใช้ทุ่นผูกเรือ", kill: ["table", "boulder"] }
    },
    {
      scene: "ก่อนลงน้ำ",
      q: "แดดแรงมาก คุณจะทาครีมกันแดดแบบไหน?",
      bad: { text: "ครีมไหนก็ได้ที่มีติดกระเป๋า", fb: "ครีมกันแดดบางชนิดมีส่วนผสมที่ไม่ปลอดภัยต่อปะการัง ควรเลือกครีมที่ข้างหลอดระบุว่า reef safe", kill: ["softcoral", "mushroom"] },
      good: { text: "ครีมที่ข้างหลอดเขียนว่า reef safe", fb: "ถูกต้อง! ครีม reef safe ทำจากส่วนผสมที่ปลอดภัยต่อปะการัง", show: ["diver"] }
    },
    {
      scene: "ใต้น้ำ",
      q: "ว่ายน้ำมาสักพักแล้วเริ่มเหนื่อย คุณจะทำอย่างไร?",
      good: { text: "ลอยตัวด้วยเสื้อชูชีพ หรือว่ายกลับไปพักที่เรือ", fb: "ดีมาก! การลอยตัวพักช่วยให้ตีนกบไม่ไปโดนปะการัง", show: [] },
      bad: { text: "หาที่ยืนพักบนปะการังสักแป๊บ", fb: "ปะการังหลายชนิด เช่น ปะการังเขากวาง บอบบางและหักง่าย ตีนกบของนักดำน้ำมักเหยียบปะการังจนเสียหาย", kill: ["staghorn", "foliose"] }
    },
    {
      scene: "ใต้น้ำ",
      q: "ฝูงปลาสวยว่ายมาใกล้ ๆ คุณจะทำอะไร?",
      bad: { text: "เอาขนมปังที่เตรียมมาโปรยให้ปลากิน", fb: "ข้อปฏิบัติสำหรับนักท่องเที่ยวคือหลีกเลี่ยงการให้อาหารสัตว์ทะเล ปล่อยให้ปลาหากินเองตามธรรมชาติ", hide: ["clownfish", "school"] },
      good: { text: "ลอยดูอยู่ห่าง ๆ และถ่ายรูปเก็บไว้", fb: "เยี่ยม! ดูอยู่ห่าง ๆ ให้สัตว์ทะเลใช้ชีวิตตามปกติ", show: ["school2"] }
    },
    {
      scene: "ใต้น้ำ",
      q: "เจอเปลือกหอยสวย ๆ ติดอยู่กับปะการัง คุณจะ...",
      good: { text: "ถ่ายรูปไว้ แล้วปล่อยไว้ที่เดิม", fb: "ถูกต้อง! เรียนรู้และทำความรู้จักด้วยสายตาดีกว่า", show: ["octopus"] },
      bad: { text: "งัดออกมาเก็บไว้เป็นที่ระลึก", fb: "การเก็บหอยมักต้องงัดปะการังจนแตกหักเสียหาย อย่าเก็บเปลือกหอยหรือปะการังขึ้นมา", kill: ["gorgonian", "encrusting"] }
    },
    {
      scene: "กลับขึ้นเรือ",
      q: "กินขนมบนเรือเสร็จ เหลือถุงพลาสติก คุณจะ...",
      bad: { text: "ทิ้งลงทะเล เดี๋ยวคลื่นก็พัดไป", fb: "ขยะทำให้น้ำเน่าเสีย ส่งผลไปถึงปะการังและสัตว์ทะเลบริเวณนั้น ควรนำขยะกลับมาทิ้งที่ฝั่ง", show: ["bag"], hide: ["turtle"] },
      good: { text: "เก็บใส่กระเป๋า แล้วนำกลับไปทิ้งบนฝั่ง", fb: "ยอดเยี่ยม! ทะเลสะอาด สัตว์ทะเลก็กลับมา", show: ["turtle"] }
    }
  ];

  var reef = document.getElementById("reef");
  var panel = document.getElementById("panel");
  if (reef && panel) {
    var pieces = {};
    reef.querySelectorAll("[data-id]").forEach(function (el) {
      pieces[el.dataset.id] = el;
      if (el.dataset.dead) {
        el.dataset.alive = el.getAttribute("src");
        el.dataset.aliveSrcset = el.getAttribute("srcset") || "";
        // preload the damaged version at the size this screen will use
        var pre = new Image(); pre.sizes = el.sizes; pre.srcset = el.dataset.deadSrcset || ""; pre.src = el.dataset.dead;
      }
    });
    var step = 0, results = [];

    var setHealth = function () {
      var bad = results.filter(function (r) { return !r; }).length;
      var pct = Math.round(100 - bad * (100 / STEPS.length));
      var bar = document.getElementById("health-bar");
      bar.style.width = pct + "%";
      bar.style.background = pct > 66 ? "var(--ok)" : pct > 33 ? "#d9a21b" : "var(--bad)";
      document.getElementById("health-num").textContent = pct + "%";
      reef.setAttribute("aria-label", "แนวปะการังจำลอง สุขภาพ " + pct + "%");
      return pct;
    };

    var apply = function (eff) {
      (eff.kill || []).forEach(function (id) {
        var el = pieces[id];
        if (!el) return;
        if (el.dataset.deadSrcset) el.srcset = el.dataset.deadSrcset;
        el.src = el.dataset.dead;
        el.classList.add("dead", "pop");
      });
      (eff.hide || []).forEach(function (id) { var el = pieces[id]; if (el) el.classList.add("gone"); });
      (eff.show || []).forEach(function (id) { var el = pieces[id]; if (el) { el.classList.remove("hidden", "gone"); el.classList.add("pop"); } });
    };

    var reset = function () {
      Object.keys(pieces).forEach(function (id) {
        var el = pieces[id];
        if (el.dataset.alive) { if (el.dataset.aliveSrcset) el.srcset = el.dataset.aliveSrcset; el.src = el.dataset.alive; }
        el.classList.remove("dead", "gone", "pop");
        if (["boat", "diver", "school2", "octopus", "turtle", "bag"].indexOf(id) >= 0) el.classList.add("hidden");
      });
      step = 0; results = [];
      setHealth();
      render();
    };

    var stepsBar = function () {
      return '<div class="steps" aria-hidden="true">' + STEPS.map(function (_, i) {
        var c = i < results.length ? (results[i] ? "done-ok" : "done-bad") : i === step ? "now" : "";
        return '<i class="' + c + '"></i>';
      }).join("") + "</div>";
    };

    var render = function () {
      var s = STEPS[step];
      // alternate the position of the good answer so it isn't always first
      var opts = step % 2 === 0 ? [s.good, s.bad] : [s.bad, s.good];
      panel.innerHTML = stepsBar() +
        '<div class="scene-label">' + s.scene + " · ข้อ " + (step + 1) + "/" + STEPS.length + "</div>" +
        '<h3 id="sim-q">' + s.q + "</h3>" +
        '<div class="choices" role="group" aria-labelledby="sim-q">' +
        opts.map(function (o, i) { return '<button class="choice" type="button" data-i="' + i + '">' + o.text + "</button>"; }).join("") +
        "</div>";
      panel.querySelectorAll(".choice").forEach(function (b) {
        b.addEventListener("click", function () { choose(opts[+b.dataset.i], b); });
      });
    };

    var choose = function (opt, btn) {
      var s = STEPS[step], ok = opt === s.good;
      results.push(ok);
      apply(opt);
      var pct = setHealth();
      panel.querySelectorAll(".choice").forEach(function (b) { b.disabled = true; });
      btn.classList.add(ok ? "picked-ok" : "picked-bad");
      var fb = document.createElement("div");
      fb.className = "feedback " + (ok ? "ok" : "bad");
      fb.innerHTML = "<strong>" + (ok ? "ปะการังขอบคุณ!" : "อุ๊ย ปะการังเสียหาย") + "</strong> " + opt.fb;
      panel.appendChild(fb);
      var row = document.createElement("div");
      row.className = "btn-row";
      var last = step === STEPS.length - 1;
      row.innerHTML = '<button class="btn btn-primary" type="button">' + (last ? "ดูผลลัพธ์" : "ไปต่อ &rarr;") + "</button>";
      panel.appendChild(row);
      var next = row.querySelector("button");
      next.addEventListener("click", function () { step++; last ? finish(pct) : render(); });
      next.focus({ preventScroll: true });
      // on small screens the reef is above the panel: bring it into view so the change is seen
      if (window.matchMedia("(max-width: 959px)").matches) reef.scrollIntoView({ behavior: "smooth", block: "center" });
    };

    var finish = function (pct) {
      var good = results.filter(Boolean).length;
      var msg =
        good === STEPS.length ? ["แนวปะการังสมบูรณ์เต็มร้อย!", "คุณคือนักท่องเที่ยวที่ทะเลต้องการ ชวนเพื่อนร่วมทริปมาลองเล่นด้วยกัน"] :
        good >= 4 ? ["เกือบสมบูรณ์แบบ!", "พลาดไปนิดเดียว ลองดูเช็คลิสต์ด้านล่างก่อนออกทริปจริง"] :
        good >= 2 ? ["แนวปะการังบาดเจ็บหนัก", "การตัดสินใจเล็ก ๆ แต่ละครั้งรวมกันแล้วส่งผลมาก ลองเล่นใหม่อีกรอบ"] :
                    ["แนวปะการังแทบไม่เหลือ", "แนวปะการังที่เสียหายอาจใช้เวลา 10–15 ปีกว่าจะฟื้นตัว ลองเล่นใหม่ แล้วเลือกทางที่ปะการังรอด"];
      panel.innerHTML = stepsBar() +
        '<div class="scene-label">ผลลัพธ์</div>' +
        '<div class="result-score">' + pct + "%</div>" +
        "<h3>" + msg[0] + "</h3><p>" + msg[1] + "</p>" +
        "<p>คุณเลือกทางที่ดีต่อปะการัง " + good + " จาก " + STEPS.length + " ครั้ง</p>" +
        '<div class="btn-row"><a class="btn btn-primary" href="#checklist">ไปที่เช็คลิสต์</a>' +
        '<button class="btn btn-ghost" type="button" id="sim-again">เล่นอีกครั้ง</button></div>';
      document.getElementById("sim-again").addEventListener("click", reset);
      panel.querySelector(".btn").focus({ preventScroll: true });
    };

    render();
  }

  /* ---------------- checklist ---------------- */
  var KEY = "coral-checklist-v1";
  var list = document.getElementById("checklist-items");
  if (list) {
    var boxes = Array.prototype.slice.call(list.querySelectorAll("input[type=checkbox]"));
    var progress = document.getElementById("check-progress");
    var load = function () { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
    var save = function (v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } };
    var update = function () {
      var done = boxes.filter(function (b) { return b.checked; }).length;
      progress.textContent = done === boxes.length ? "พร้อมออกทริปแล้ว! ครบทั้ง " + done + " ข้อ" : "เตรียมแล้ว " + done + " / " + boxes.length + " ข้อ";
    };
    var saved = load();
    boxes.forEach(function (b) {
      b.checked = saved.indexOf(b.value) >= 0;
      b.addEventListener("change", function () {
        save(boxes.filter(function (x) { return x.checked; }).map(function (x) { return x.value; }));
        update();
      });
    });
    update();

    document.getElementById("print-btn").addEventListener("click", function () { window.print(); });
    document.getElementById("reset-btn").addEventListener("click", function () {
      boxes.forEach(function (b) { b.checked = false; }); save([]); update();
    });
    var shareBtn = document.getElementById("share-btn");
    shareBtn.addEventListener("click", function () {
      var url = location.origin + location.pathname + "#checklist";
      var data = { title: "เช็คลิสต์นักท่องเที่ยวใจดีกับปะการัง", text: "ก่อนไปทะเล เช็คกันหน่อย", url: url };
      if (navigator.share) { navigator.share(data).catch(function () {}); return; }
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(function () {
          shareBtn.textContent = "คัดลอกลิงก์แล้ว";
          setTimeout(function () { shareBtn.textContent = "แชร์ให้เพื่อนร่วมทริป"; }, 2000);
        });
      }
    });
  }
})();
