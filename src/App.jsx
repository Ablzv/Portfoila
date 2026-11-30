import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------
   BARCHA MA'LUMOTLAR SHU YERDA — keyin o'zgartirish oson
   ------------------------------------------------------------------ */
const PROFILE = {
  name: "Doniyor Ablazov",
  role: "Frontend dasturchi",
  tagline:
    "Men IT Live o'quv markazida o'qiyman va bo'sh vaqtlarimda turli veb-saytlar hamda Telegram botlar yarataman. Har bir loyihada sodda, tez va chiroyli yechimga intilaman.",
  location: "O'zbekiston",
  email: "ablazoovv1@gmail.com",
  telegram: "@ablazov1",
  photo: "/portfoila-uchun.png", // rasmni almashtirish: public/portfoila-uchun.png faylini yangilang
  initials: "DA",
};

const ROLES = [
  "Frontend dasturchi",
  "IT Live o'quvchisi",
  "Telegram bot yaratuvchi",
  "Web sayt ustasi",
];

const STATS = [
  { value: "10+", label: "GitHub loyihasi" },
  { value: "3+", label: "Telegram bot" },
  { value: "1", label: "tugatilgan kurs" },
  { value: "100%", label: "mas'uliyat" },
];

const SKILLS = [
  { name: "HTML / CSS", level: 90 },
  { name: "JavaScript", level: 82 },
  { name: "React", level: 78 },
  { name: "Git / GitHub", level: 75 },
  { name: "Telegram botlar", level: 72 },
  { name: "Node.js", level: 60 },
];

const PROJECTS = [
  {
    title: "EduTrack",
    desc: "Ta'lim jarayonini kuzatish uchun yaratilgan loyiha: guruhlar, darslar va o'quvchilar natijalarini bitta joyda yuritish.",
    tags: ["React", "JavaScript", "CSS"],
    gradient: "linear-gradient(135deg, #6366f1, #a855f7)",
    link: "https://github.com/Ablzv",
  },
  {
    title: "Portfolio #1",
    desc: "Birinchi shaxsiy portfolio saytim — komponentlar, animatsiyalar va responsiv tuzilmani shu loyihada o'rgandim.",
    tags: ["HTML", "CSS", "JavaScript"],
    gradient: "linear-gradient(135deg, #06b6d4, #3b82f6)",
    link: "https://github.com/Ablzv",
  },
  {
    title: "Portfolio #2",
    desc: "Ikkinchi, yanada zamonaviy portfolio versiyasi: toza dizayn, silliq animatsiyalar va tez yuklanish.",
    tags: ["React", "Vite", "CSS"],
    gradient: "linear-gradient(135deg, #f97316, #ec4899)",
    link: "https://github.com/Ablzv",
  },
  {
    title: "Netflix Clone",
    desc: "Netflix interfeysidan ilhomlangan klon: filmlar ro'yxati, kategoriyalar va karta ko'rinishidagi dizayn.",
    tags: ["React", "API", "CSS"],
    gradient: "linear-gradient(135deg, #ef4444, #7f1d1d)",
    link: "https://github.com/Ablzv",
  },
  {
    title: "Kiyim do'koni bot",
    desc: "Kiyim-kechak do'koni uchun Telegram bot: mahsulotlar katalogi, savatcha va buyurtma qabul qilish.",
    tags: ["Telegram Bot", "Node.js"],
    gradient: "linear-gradient(135deg, #10b981, #0ea5e9)",
    link: "https://github.com/Ablzv",
  },
  {
    title: "@MatsuPlayBot",
    desc: "YouTuber uchun yaratilgan Telegram bot — kanal va video ma'lumotlarini, foydali havolalarni obunachilarga yetkazib beradi.",
    tags: ["Telegram Bot", "YouTube API"],
    gradient: "linear-gradient(135deg, #a855f7, #ec4899)",
    link: "https://t.me/MatsuPlayBot",
  },
];

const SOCIALS = [
  { label: "Telegram", value: PROFILE.telegram, href: "https://t.me/ablazov1" },
  { label: "GitHub", value: "github.com/Ablzv", href: "https://github.com/Ablzv" },
  { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
];

const NAV = [
  { id: "home", label: "Bosh sahifa" },
  { id: "about", label: "Men haqimda" },
  { id: "skills", label: "Ko'nikmalar" },
  { id: "projects", label: "Loyihalar" },
  { id: "contact", label: "Aloqa" },
];

/* ------------------------------------------------------------------
   Yordamchi komponentlar
   ------------------------------------------------------------------ */
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setShown(entry.isIntersecting),
      { threshold: 0.15, rootMargin: "0px 0px -4% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* Silliq, inersiyali scroll (Phantom.land uslubida) */
function useSmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    let target = window.scrollY;
    let current = window.scrollY;
    let lastWritten = window.scrollY;
    let raf = null;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const loop = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.4) {
        current = target;
        lastWritten = current;
        window.scrollTo(0, current);
        raf = null;
        return;
      }
      current += diff * 0.12;
      lastWritten = current;
      window.scrollTo(0, current);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (raf === null) {
        current = window.scrollY;
        raf = requestAnimationFrame(loop);
      }
    };

    const onWheel = (event) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      const delta =
        event.deltaMode === 1
          ? event.deltaY * 16
          : event.deltaMode === 2
            ? event.deltaY * window.innerHeight
            : event.deltaY;
      target = Math.max(0, Math.min(maxScroll(), target + delta));
      start();
    };

    const onScroll = () => {
      if (raf === null) {
        target = window.scrollY;
        return;
      }
      if (Math.abs(window.scrollY - lastWritten) > 2) {
        cancelAnimationFrame(raf);
        raf = null;
        target = window.scrollY;
        current = window.scrollY;
      }
    };

    const onResize = () => {
      target = Math.min(target, maxScroll());
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, []);
}

/* Matn so'zma-so'z, pastdan yuqoriga chiqadi */
function SplitText({ text, step = 55, delay = 0 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setShown(entry.isIntersecting),
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref} className={`split ${shown ? "is-visible" : ""}`}>
      {text.split(" ").map((word, i) => (
        <span className="split__word" key={`${word}-${i}`}>
          <span style={{ transitionDelay: `${delay + i * step}ms` }}>{word}</span>
        </span>
      ))}
    </span>
  );
}

/* Ko'nikma: ko'ringanda foiz sekin sanaladi, chiziq to'ladi */
function SkillItem({ skill, index }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setShown(entry.isIntersecting);
        if (!entry.isIntersecting) setValue(0);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!shown) return;
    let raf;
    let startTime;
    const duration = 1500;

    const tick = (time) => {
      if (startTime === undefined) startTime = time;
      const p = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(skill.level * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown, skill.level]);

  return (
    <div
      ref={ref}
      className={`skill ${shown ? "is-shown" : ""}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="skill__row">
        <span>{skill.name}</span>
        <span className="skill__value">{value}%</span>
      </div>
      <div className="skill__bar">
        <span style={{ width: shown ? `${skill.level}%` : "0%" }} />
      </div>
    </div>
  );
}

function useTyping(words, speed = 90, pause = 1600) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let timeout;

    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setText((t) =>
            deleting ? word.slice(0, t.length - 1) : word.slice(0, t.length + 1)
          );
        },
        deleting ? speed / 2 : speed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}

/* ------------------------------------------------------------------
   Uchuvchi uchun yordamchilar
   ------------------------------------------------------------------ */
let audioCtx = null;

/* Skills'da foizlarni ko'rib quvongandek qisqa "chinng" tovush */
function playHappySound() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const ctx = audioCtx;
    const now = ctx.currentTime;
    [784, 988, 1319].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      const t = now + i * 0.085;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.13, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  } catch {
    /* audio bloklangan bo'lsa jim o'tamiz */
  }
}

/* Noutbuk ekranida ptichka yonganda chiquvchi mayin "chling" */
function playChime() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const ctx = audioCtx;
    const now = ctx.currentTime;
    [1568, 2349, 3136].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === 0 ? "sine" : "triangle";
      osc.frequency.value = freq;
      const t = now + i * 0.032;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(i === 0 ? 0.12 : 0.05, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.85);
    });
  } catch {
    /* audio bloklangan bo'lsa jim o'tamiz */
  }
}

/* Bo'lim yozuvlari atrofidagi tasodifiy nuqta */
function pickSpot(sectionId) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const size = vw < 720 ? 92 : 128;
  const fallback = { x: vw - size - 34, y: vh - size - 70, rot: 0 };
  const section = sectionId ? document.getElementById(sectionId) : null;
  const title = section
    ? section.querySelector(".section__title, .contact__title")
    : null;
  if (!title) return fallback;

  const r = title.getBoundingClientRect();
  const jitter = () => (Math.random() - 0.5) * 34;
  const candidates = [
    { x: r.left + r.width * 0.62 + jitter(), y: r.top - size * 0.95 + jitter(), rot: -6 },
    { x: r.left - size * 0.92 + jitter(), y: r.top + size * 0.1 + jitter(), rot: -12 },
    { x: r.right + size * 0.18 + jitter(), y: r.top + size * 0.05 + jitter(), rot: 12 },
    { x: r.left + r.width * 0.28 + jitter(), y: r.bottom + size * 0.5 + jitter(), rot: 10 },
    { x: r.left + r.width * 0.82 + jitter(), y: r.bottom + size * 0.35 + jitter(), rot: -8 },
  ];

  const fits = candidates.filter(
    (c) => c.y > 96 && c.y < vh - size - 22 && c.x > 14 && c.x < vw - size - 14
  );
  const pool = fits.length ? fits : candidates.filter((c) => c.x > 14 && c.x < vw - size - 14);
  if (!pool.length) return fallback;
  return pool[Math.floor(Math.random() * pool.length)];
}

const Bulb = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#ffd166" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18h6M10 21h4" />
    <path d="M12 3a6 6 0 0 0-3.6 10.8c.4.3.6.8.6 1.3v.9h6v-.9c0-.5.2-1 .6-1.3A6 6 0 0 0 12 3Z" />
  </svg>
);

/* ------------------------------------------------------------------
   Asosiy sahifa
   ------------------------------------------------------------------ */
export default function App() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const [spot, setSpot] = useState(() => ({
    x: window.innerWidth - 170,
    y: window.innerHeight - 210,
    rot: 0,
  }));
  const [mood, setMood] = useState("idle");
  const [head, setHead] = useState(null);
  const [intro, setIntro] = useState("load");
  const [progress, setProgress] = useState(0);
  const [birdOn, setBirdOn] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const heroRef = useRef(null);
  const typed = useTyping(ROLES);
  useSmoothScroll();

  /* INTRO: Ablazov Doniyor → loading % → chiziq → noutbuk.mp4 (oq siluet) → yopiladi → ichiga kirish */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setIntro("done");
      return;
    }

    document.documentElement.style.overflow = "hidden";
    window.scrollTo(0, 0);

    let frame = null;
    const start = performance.now();
    const duration = 1300;

    const tick = (time) => {
      const p = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 2);
      setProgress(Math.round(eased * 100));
      if (p < 1) frame = requestAnimationFrame(tick);
      else setTimeout(() => setIntro((s) => (s === "load" ? "morph" : s)), 300);
    };
    frame = requestAnimationFrame(tick);

    const timers = [
      setTimeout(() => setIntro((s) => (s === "morph" ? "laptop" : s)), 1300 + 300 + 520),
    ];

    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
    };
  }, []);

  /* NOUTBUK VIDEOSI: ranglar olib tashlanadi (oq siluet), ekranda loading to'ladi,
     video o'z yopilishi (audiosi bilan) bilan portfolioga kiradi */
  useEffect(() => {
    if (intro !== "laptop") return;

    const v = videoRef.current;
    const canvas = canvasRef.current;
    if (!v || !canvas) return;

    let raf = null;
    let stopped = false;
    const t0 = performance.now();

    /* Kalitlash (oq fon → shaffof) GPU'da: har kadrda piksel o'qish yo'q, shuning uchun
       video real vaqtda, silliq o'ynaydi. WebGL bo'lmasa 2D + LUT zaxira yo'li ishlaydi. */
    let gl = null;
    let tex = null;
    let ctx2d = null;
    const off = document.createElement("canvas");
    let offCtx = null;
    let lutA = null;
    let lutG = null;

    const initGl = () => {
      const g = canvas.getContext("webgl", {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
      });
      if (!g) return false;
      const vs = "attribute vec2 p; varying vec2 uv; void main(){ uv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }";
      const fs = [
        "precision mediump float;",
        "varying vec2 uv;",
        "uniform sampler2D t;",
        "void main(){",
        "  vec3 c = texture2D(t, uv).rgb;",
        "  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));",
        "  float a = clamp((0.955 - l) / 0.11, 0.0, 1.0);",
        "  float gray = (188.0 + 67.0 * min(l, 1.0)) / 255.0;",
        "  gl_FragColor = vec4(vec3(gray) * a, a);",
        "}",
      ].join("\n");
      const sh = (type, src) => {
        const s = g.createShader(type);
        g.shaderSource(s, src);
        g.compileShader(s);
        return s;
      };
      const prog = g.createProgram();
      g.attachShader(prog, sh(g.VERTEX_SHADER, vs));
      g.attachShader(prog, sh(g.FRAGMENT_SHADER, fs));
      g.linkProgram(prog);
      if (!g.getProgramParameter(prog, g.LINK_STATUS)) return false;
      g.useProgram(prog);
      const buf = g.createBuffer();
      g.bindBuffer(g.ARRAY_BUFFER, buf);
      g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
      const loc = g.getAttribLocation(prog, "p");
      g.enableVertexAttribArray(loc);
      g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
      const t = g.createTexture();
      g.bindTexture(g.TEXTURE_2D, t);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true);
      g.viewport(0, 0, canvas.width, canvas.height);
      g.clearColor(0, 0, 0, 0);
      gl = g;
      tex = t;
      return true;
    };

    const useGl = initGl();

    if (useGl) {
      /* 1080p kadrni avval kichraytiramiz, GPU'ga faqat kichik rasm yuklanadi */
      off.width = 480;
      off.height = 270;
      offCtx = off.getContext("2d");
    } else {
      ctx2d = canvas.getContext("2d", { willReadFrequently: true });
      off.width = canvas.width;
      off.height = canvas.height;
      offCtx = canvas.getContext("2d", { willReadFrequently: true });
      lutA = new Uint8Array(256);
      lutG = new Uint8Array(256);
      for (let i = 0; i < 256; i += 1) {
        const l = i / 255;
        lutA[i] = Math.round(Math.min(1, Math.max(0, (0.955 - l) / 0.11)) * 255);
        lutG[i] = Math.round(188 + 67 * l);
      }
    }

    const drawKeyed = () => {
      if (!v || v.readyState < 2 || !offCtx) return;
      if (useGl) {
        offCtx.drawImage(v, 0, 0, off.width, off.height);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, off);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        return;
      }
      offCtx.drawImage(v, 0, 0, off.width, off.height);
      const img = offCtx.getImageData(0, 0, off.width, off.height);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const idx = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) | 0;
        const g2 = lutG[idx];
        d[i] = g2;
        d[i + 1] = g2;
        d[i + 2] = g2;
        d[i + 3] = lutA[idx];
      }
      ctx2d.putImageData(img, 0, 0);
    };

    if (v) {
      v.currentTime = 0;
      v.muted = false;
      const play = v.play();
      if (play && play.catch) {
        play.catch(() => {
          v.muted = true;
          v.play().catch(() => {});
        });
      }
    }

    /* noutbuk ochilgach ekranda ptichka yonadi va "chling" chalinadi,
       keyin video o'z yopilishi bilan ekran o'chadi */
    setBirdOn(false);
    const litTimer = setTimeout(() => {
      setBirdOn(true);
      playChime();
    }, 780);
    const dimTimer = setTimeout(() => setBirdOn(false), 2380);

    /* 2.88s: qopqoq yopilgan, lekin videodagi yozuvga o'xshash yashil chiziqlar
       chiqadigan kadrlardan oldin — shu payt yaqinlashish (enter) boshlanadi */
    const CLOSE_AT = 2.88;

    /* yangi video kadri kelgandagina chizamiz — ortiqcha ish yo'q */
    let usingVfc = false;
    if (typeof v.requestVideoFrameCallback === "function") {
      usingVfc = true;
      const step = () => {
        if (stopped) return;
        drawKeyed();
        v.requestVideoFrameCallback(step);
      };
      v.requestVideoFrameCallback(step);
    }
    v.addEventListener("loadeddata", drawKeyed);

    const loop = () => {
      if (stopped) return;
      const t = v.readyState >= 2 ? v.currentTime : (performance.now() - t0) / 1000;
      if (!usingVfc) drawKeyed();
      if (t >= CLOSE_AT) {
        drawKeyed();
        stopped = true;
        if (!v.paused) v.pause();
        setIntro("enter");
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const unmute = () => {
      if (v && v.muted) {
        v.muted = false;
        v.play().catch(() => {});
      }
    };
    window.addEventListener("pointerdown", unmute, { once: true });

    /* xavfsizlik: video o'ynay olmasa ham intro davom etsin */
    const guard = setTimeout(() => {
      if (stopped) return;
      stopped = true;
      setIntro("enter");
    }, 6000);

    return () => {
      stopped = true;
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(guard);
      clearTimeout(litTimer);
      clearTimeout(dimTimer);
      v.removeEventListener("loadeddata", drawKeyed);
      window.removeEventListener("pointerdown", unmute);
    };
  }, [intro]);

  /* "enter": noutbuk ichiga kirish → portfolio */
  useEffect(() => {
    if (intro !== "enter") return;
    const t = setTimeout(() => setIntro("done"), 950);
    return () => clearTimeout(t);
  }, [intro]);

  useEffect(() => {
    if (intro !== "done") return;
    document.documentElement.style.overflow = "";
  }, [intro]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* "Uchuvchi": scroll bilan suzib yuradi, oxirida tepaga uchib ketadi */
  useEffect(() => {
    let frame = null;

    const update = () => {
      frame = null;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const shift = Math.min(y, vh * 1.2);

      if (heroRef.current) {
        heroRef.current.style.transform = `translate3d(0, ${shift * -0.35}px, 0) rotate(${
          shift * 0.012
        }deg) scale(${1 - Math.min(shift / (vh * 1.7), 0.16)})`;
        heroRef.current.style.opacity = String(Math.max(0, 1 - shift / (vh * 0.7)));
      }

      setPastHero(y > vh * 0.82);
      setAtEnd(y > document.documentElement.scrollHeight - vh * 1.2);
    };

    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  /* Uchuvchi har bo'limga kirganda yangi (tasodifiy) joyga uchib ketadi */
  useEffect(() => {
    if (!pastHero) return;
    setSpot(pickSpot(active));

    let timeout;
    const onResize = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => setSpot(pickSpot(active)), 220);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener("resize", onResize);
    };
  }, [active, pastHero]);

  /* Uchuvchi bo'limlarga jonli munosabat bildiradi */
  useEffect(() => {
    if (!pastHero || atEnd) {
      setMood("idle");
      setHead(null);
      return;
    }

    let t1 = null;
    let t2 = null;

    if (active === "skills") {
      setHead(null);
      setMood("idle");
      t1 = setTimeout(() => {
        playHappySound();
        setMood("happy");
      }, 1900);
      t2 = setTimeout(() => setMood("idle"), 4800);
    } else if (active === "projects") {
      setMood("idle");
      setHead("q");
      t1 = setTimeout(() => {
        setHead("bulb");
        setMood("idea");
      }, 1500);
      t2 = setTimeout(() => setMood("idle"), 4200);
    } else if (active === "contact") {
      setMood("idle");
      setHead("bulb");
    } else {
      setMood("idle");
      setHead(null);
    }

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [active, pastHero, atEnd]);

  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const go = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - (id === "home" ? 0 : 76);
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div className={`app ${intro === "done" ? "is-ready" : ""}`}>
      {/* INTRO / LOADING */}
      {intro !== "done" && (
        <div className={`intro intro--${intro}`} aria-hidden="true">
          <div className="intro__stage">
            <div className="intro__name">
              <span>Ablazov</span>
              <span>Doniyor</span>
            </div>
            <div className="intro__bar" />
            <div className="intro__laptop">
              <canvas ref={canvasRef} className="laptop__canvas" width="560" height="315" />
              <video
                ref={videoRef}
                className="laptop__video"
                src="/laptop.mp4"
                playsInline
                muted
                preload="auto"
              />
              {/* ekranda yonadigan ptichka */}
              <svg className={`laptop__bird ${birdOn ? "is-on" : ""}`} viewBox="0 0 64 64" aria-hidden="true">
                <path d="M17 32 L4 21 L13 47 Z" fill="#fff" />
                <ellipse cx="32" cy="37" rx="16.5" ry="11.5" fill="#fff" />
                <circle cx="43" cy="25.5" r="8" fill="#fff" />
                <polygon points="50,24 59,27.5 50,30.5" fill="#fff" />
                <circle cx="45.5" cy="23" r="1.5" fill="#0a0c16" />
                <path d="M32 44 L30 54 M40 44 L42 54" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
              </svg>
            </div>
            <div className="intro__pct">{intro === "load" ? `loading ${progress}%` : ""}</div>
          </div>
        </div>
      )}

      <div className="bg-orbs" aria-hidden="true">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
        <div className="grid-lines" />
      </div>

      {/* NAVBAR */}
      <header className={`nav ${scrolled ? "nav--solid" : ""}`}>
        <div className="nav__inner">
          <button className="logo" onClick={() => go("home")}>
            <span className="logo__mark">{PROFILE.initials}</span>
            <span className="logo__text">{PROFILE.name}</span>
          </button>

          <nav className={`nav__links ${menuOpen ? "is-open" : ""}`}>
            {NAV.map((item) => (
              <button
                key={item.id}
                className={active === item.id ? "is-active" : ""}
                onClick={() => go(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button className="burger" onClick={() => setMenuOpen((m) => !m)} aria-label="Menu">
            <span className={menuOpen ? "open" : ""} />
            <span className={menuOpen ? "open" : ""} />
            <span className={menuOpen ? "open" : ""} />
          </button>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="hero">
          <div className="hero__text">
            <Reveal>
              <span className="badge">
                <span className="dot" /> Ish uchun ochiq
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1>
                Salom, men <span className="grad-text">{PROFILE.name}</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="hero__role">
                <span>{typed}</span>
                <span className="caret" />
              </p>
            </Reveal>

            <Reveal delay={240}>
              <p className="hero__tagline">{PROFILE.tagline}</p>
            </Reveal>

            <Reveal delay={320}>
              <div className="hero__actions">
                <button className="btn btn--primary" onClick={() => go("projects")}>
                  Loyihalarni ko'rish
                </button>
                <button className="btn btn--ghost" onClick={() => go("contact")}>
                  Bog'lanish
                </button>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <div className="hero__meta">
                <span>📍 {PROFILE.location}</span>
                <span>💼 {PROFILE.role}</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="hero__visual">
            <div className="hero__visual-inner" ref={heroRef}>
              <div className="avatar-wrap">
                <div className="avatar-ring" />
                <div className="avatar">
                  {PROFILE.photo ? (
                    <img src={PROFILE.photo} alt={`${PROFILE.name} — ${PROFILE.role}`} />
                  ) : (
                    <span>{PROFILE.initials}</span>
                  )}
                </div>
                <span className="chip chip--1">React</span>
                <span className="chip chip--2">UI/UX</span>
                <span className="chip chip--3">JS</span>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <Reveal>
            <p className="section__kicker">01 — Men haqimda</p>
          </Reveal>
          <h2 className="section__title">
            <SplitText text="Men haqimda qisqacha" step={90} />
          </h2>

          <div className="about">
            <div className="about__texts">
              <p className="about__text">
                <SplitText
                  text="Salom! Men Doniyor Ablazov. Hozirda IT Live o'quv markazida o'qiyman va yaqinda Front End kursini tugatdim. Bo'sh vaqtlarimda kod yozaman — turli veb-saytlar, interfeyslar va Telegram botlar yarataman."
                  step={20}
                />
              </p>
              <p className="about__text">
                <SplitText
                  text="GitHub'da 10 dan ortiq loyiham bor: EduTrack, portfoliolarim, Netflix kloni, kiyim do'koni uchun bot va bir YouTuber uchun yaratilgan bot. Kod yozishdan tashqari voleybol va futbol o'ynashni yaxshi ko'raman."
                  step={20}
                  delay={200}
                />
              </p>
            </div>

            <Reveal delay={200}>
              <div className="stats">
                {STATS.map((s) => (
                  <div key={s.label} className="stat">
                    <strong>{s.value}</strong>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <Reveal>
            <p className="section__kicker">02 — Ko'nikmalar</p>
          </Reveal>
          <h2 className="section__title">
            <SplitText text="Nimalar bilan ishlayman" step={90} />
          </h2>

          <div className="skills">
            {SKILLS.map((skill, i) => (
              <SkillItem key={skill.name} skill={skill} index={i} />
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <Reveal>
            <p className="section__kicker">03 — Loyihalar</p>
          </Reveal>
          <h2 className="section__title">
            <SplitText text="Tanlangan ishlar" step={90} />
          </h2>
          <Reveal delay={120}>
            <p className="projects__lead">
              Har bir loyiha GitHub'da — bosib ko'ring va kod bilan tanishing.
            </p>
          </Reveal>

          <div className="cards">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <article className="card">
                  <div className="card__thumb" style={{ background: p.gradient }}>
                    <span>{p.title}</span>
                  </div>
                  <div className="card__body">
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                    <div className="card__tags">
                      {p.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <a className="card__link" href={p.link}>
                      Batafsil <span>→</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section section--contact">
          <Reveal>
            <p className="section__kicker">04 — Aloqa</p>
          </Reveal>
          <h2 className="contact__title">
            <SplitText text="Keling, birga ishlaymiz" step={110} />
          </h2>
          <p className="contact__lead">
            <SplitText
              text="Loyihangiz bormi yoki shunchaki salomlashmoqchimisiz? Yozing — imkon qadar tez javob beraman."
              step={22}
              delay={300}
            />
          </p>

          <div className="socials">
            {SOCIALS.map((s, i) => (
              <Reveal key={s.label} delay={i * 140}>
                <a className="social" href={s.href} target="_blank" rel="noreferrer">
                  <span className="social__label">{s.label}</span>
                  <span className="social__value">{s.value}</span>
                  <span className="social__arrow">↗</span>
                </a>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      {/* UCHUVCHI — scroll bilan suzib yuradigan avatar */}
      <div
        className={`floater ${pastHero ? "is-on" : ""} ${atEnd ? "is-flying" : ""}`}
        style={{ transform: `translate3d(${spot.x}px, ${Math.max(96, spot.y)}px, 0)` }}
        aria-hidden="true"
      >
        <div className={`floater__body ${mood !== "idle" ? `is-${mood}` : ""}`}>
          <div className="floater__float">
            <span className="floater__fx" />
            <div className="avatar-wrap avatar-wrap--mini" style={{ rotate: `${spot.rot}deg` }}>
              <div className="avatar-ring" />
              <div className="avatar">
                {PROFILE.photo ? (
                  <img src={PROFILE.photo} alt="" />
                ) : (
                  <span>{PROFILE.initials}</span>
                )}
              </div>
              <span className="chip chip--1">React</span>
              <span className="chip chip--2">UI/UX</span>
              <span className="chip chip--3">JS</span>
            </div>
            {head && <span className="floater__head">{head === "q" ? "?" : <Bulb />}</span>}
          </div>
        </div>
      </div>

      <footer className="footer">
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <span>React + Vite bilan yasalgan</span>
      </footer>
    </div>
  );
}
