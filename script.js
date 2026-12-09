/* ====== EDIT THESE ====== */
var CONFIG = {
  her: "Sakshi",
  him: "Tarang",
  password: "sang",                       // not case sensitive
  hint: "Hint: what I feel for you, in four letters ♥",

  wish: [
    "Today the world got its most beautiful reason to celebrate.",
    "I made this little corner of the internet just for you, because you deserve something that feels as special as you do.",
    "Answer a few questions to open the rest of your surprise."
  ],

  quiz: [
    { q: "Which place did we go to everytime i was there?",
      o: ["Car Drive", "Green Belly", "Your Home", "Garden"], a: 3 },
    { q: "whatdo i like to eat the most?",
      o: ["ice cream", "you", "Chocolate", "pizza"], a: 1 },
    { q: "what time was i born?",
      o: ["12:24PM", "12:24AM", "12:10AM", "12:10PM"], a: 0 },
    { q: "what is my native village?",
      o: ["Gingoni", "Jamjothpur", "Morjar", "Bhanwad"], a: 2 },
      
  ],

  letterTitle: "Happy Birthday, {her}",
  letter: [
    "My dearest {her},",
    "You got every answer right, but then, you have always known my heart better than anyone else.",
    "From the day you came into my life, everything quietly became brighter. The ordinary days feel softer, the hard days feel lighter, and even silence feels warm when I am with you.",
    "Thank you for your smile that fixes my worst moods, for your patience when I am not at my best, and for being my peace, my comfort and my favourite person in the whole world.",
    "I cannot promise a perfect life, but I promise to hold your hand through every ordinary day and every beautiful one, to keep making you laugh, and to keep choosing you, again and again.",
    "I love you more than I know how to say. Today, tomorrow, and on every birthday still to come."
  ],
  sign: "Forever yours, {him} ♥",

  shayari: [
    "Hum Taarifein Kya Kare Unki,",
    "Jiska Dedaar Khud Chand Karta Ho.",
    "Humne Dubne Ki Kya Baat Karli,",
    "Apne To Apne Ainak Utaar Diye."
  ],
  shayariEnd: "Happy Birthday, meri jaan 🤍"
};
/* ======================== */

(function () {
  var $ = function (id) { return document.getElementById(id); };
  var fill = function (s) { return s.replace(/\{her\}/g, CONFIG.her).replace(/\{him\}/g, CONFIG.him); };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- pages ---------- */
  function show(id) {
    document.querySelectorAll(".page").forEach(function (p) { p.classList.remove("on"); });
    $(id).classList.add("on");
    window.scrollTo(0, 0);
  }
  function el(tag, text, cls) {
    var e = document.createElement(tag);
    if (text != null) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }

  /* ---------- music ---------- */
  var bgm = $("bgm"), snd = $("sound");
  function setSound(on) {
    snd.classList.toggle("off", !on);
    var l = on ? "Pause music" : "Play music";
    snd.setAttribute("aria-label", l); snd.title = l;
  }
  function play() {
    try {
      var r = bgm.play();
      if (r && r.then) r.then(function () { setSound(true); }, function () { setSound(false); });
      else setSound(true);
    } catch (e) { setSound(false); }
  }
  snd.addEventListener("click", function () {
    if (bgm.paused) play(); else { bgm.pause(); setSound(false); }
  });

  /* ---------- falling petals ---------- */
  var petalBox = $("petals"), glyphs = ["❀", "♥", "✿", "❁", "✦"];
  function petal() {
    if (reduce || document.hidden) return;
    var p = el("span", glyphs[Math.floor(Math.random() * glyphs.length)], "pt");
    p.style.left = Math.random() * 100 + "vw";
    p.style.fontSize = (12 + Math.random() * 16) + "px";
    p.style.setProperty("--dx", (Math.random() * 30 - 15) + "vw");
    p.style.setProperty("--rot", (Math.random() * 540 - 270) + "deg");
    p.style.animationDuration = (9 + Math.random() * 8) + "s";
    p.addEventListener("animationend", function () { p.remove(); });
    petalBox.appendChild(p);
  }
  setInterval(petal, 750);
  function burst(n) { for (var i = 0; i < n; i++) setTimeout(petal, i * 90); }

  /* ---------- page 1: lock ---------- */
  var pw = $("pw"), lockMsg = $("lockMsg"), tries = 0, unlocked = false;
  function tryUnlock() {
    if (unlocked) return;
    var v = pw.value.trim().toLowerCase();
    if (v === CONFIG.password.toLowerCase()) {
      unlocked = true;
      lockMsg.textContent = "";
      $("lockCard").classList.add("open");
      play();
      burst(14);
      setTimeout(openWish, 1000);
    } else {
      tries++;
      lockMsg.textContent = "Not quite… try again ♥";
      var c = $("lockCard");
      c.classList.remove("shake"); void c.offsetWidth; c.classList.add("shake");
      pw.select();
      if (tries >= 2) $("hint").textContent = CONFIG.hint;
    }
  }
  $("unlock").addEventListener("click", tryUnlock);
  pw.addEventListener("keydown", function (e) { if (e.key === "Enter") tryUnlock(); });

  /* ---------- page 2: wish ---------- */
  function openWish() {
    $("wishTitle").textContent = "Happy Birthday, " + CONFIG.her + "!";
    var box = $("wishText"); box.innerHTML = "";
    CONFIG.wish.forEach(function (t) { box.appendChild(el("p", fill(t))); });
    show("p2");
  }
  $("toQuiz").addEventListener("click", function () { startQuiz(); });

  /* ---------- page 3: quiz ---------- */
  var qi = 0, locked = false;
  function startQuiz() { qi = 0; renderQ(); show("p3"); }
  function renderQ() {
    locked = false;
    var item = CONFIG.quiz[qi];
    var dots = $("dots"); dots.innerHTML = "";
    CONFIG.quiz.forEach(function (_, i) {
      dots.appendChild(el("i", null, i < qi ? "done" : i === qi ? "cur" : ""));
    });
    $("q").textContent = item.q;
    $("quizMsg").textContent = "";
    var box = $("opts"); box.innerHTML = "";
    item.o.forEach(function (text, i) {
      var b = el("button", text, "opt"); b.type = "button";
      b.addEventListener("click", function () { answer(b, i); });
      box.appendChild(b);
    });
  }
  function answer(btn, i) {
    if (locked || btn.disabled) return;
    var item = CONFIG.quiz[qi];
    if (i === item.a) {
      locked = true;
      btn.classList.add("ok");
      $("quizMsg").style.color = "var(--ok)";
      $("quizMsg").textContent = "Yes! ♥";
      document.querySelectorAll(".opt").forEach(function (o) { o.disabled = true; });
      burst(5);
      setTimeout(function () {
        qi++;
        if (qi < CONFIG.quiz.length) renderQ(); else finale();
      }, 1100);
    } else {
      btn.classList.add("bad"); btn.disabled = true;
      $("quizMsg").style.color = "var(--bad)";
      $("quizMsg").textContent = "Hmm, not that one. Try again 😉";
    }
  }

  /* ---------- page 4: letter + shayari ---------- */
  function finale() {
    $("finTitle").textContent = fill(CONFIG.letterTitle);
    var box = $("letter"); box.innerHTML = "";
    var d = 0.4;
    CONFIG.letter.forEach(function (t) {
      var p = el("p", fill(t)); p.style.animationDelay = d + "s"; d += 1.3; box.appendChild(p);
    });
    var s = el("p", fill(CONFIG.sign), "sign"); s.style.animationDelay = d + "s"; d += 1.6; box.appendChild(s);

    var sh = el("div", null, "shayari");
    sh.appendChild(el("div", "♥", "orn"));
    var lines = el("div", null, "lines"); lines.style.animationDelay = d + "s";
    CONFIG.shayari.forEach(function (t) { lines.appendChild(el("p", t)); });
    lines.appendChild(el("p", CONFIG.shayariEnd, "bday gold"));
    sh.appendChild(lines);
    box.appendChild(sh);

    show("p4");
    burst(30);
  }
})();
