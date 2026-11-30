// ===================== PORTFOLIO CONTENT =====================

const DEFAULT_CONTENT = {
  name: "Kanishka Senthilkumar",
  title: "Aspiring AI Engineer",
  titleLong: "Undergraduate Student | Aspiring AI Engineer",
  tagline: "“Curious Mind. Continuous Learning. Building the Future with AI.”",
  location: "Erode, Tamil Nadu, India",
  shortLocation: "ERODE, INDIA",
  email: "kanishka8740@gmail.com",
  phone: "",
  linkedin: "",
  github: "",
  instagram: "",
  degree: "B.Tech – Artificial Intelligence and Data Science",
  institution: "Velalar College of Engineering and Technology",
  eduLocation: "Erode, Tamil Nadu",
  studyYear: "[Add year]",
  graduationYear: "[Add year]",
  cgpa: "[Add CGPA]",
  aboutIntro: "Hello! I'm an enthusiastic Artificial Intelligence and Data Science undergraduate passionate about building intelligent solutions that solve real-world problems.",
  aboutBody1: "I'm currently pursuing my B.Tech in Artificial Intelligence and Data Science, where I'm developing my knowledge in programming, artificial intelligence, machine learning, and software development.",
  aboutBody2: "I enjoy exploring emerging technologies and transforming ideas into practical applications through continuous learning, experimentation, and hands-on projects.",
  belief: "I believe in learning by building, improving through challenges, and turning curiosity into meaningful innovation.",
  goal: "My goal is to become a skilled AI Engineer and contribute to innovative products that make a meaningful impact. I'm continuously strengthening my technical knowledge, problem-solving skills, and project-building experience.",
  connectText: "I'm open to connecting with developers, collaborating on innovative projects, learning from experienced professionals, and exploring internship opportunities.",
  experienceText: "Currently building my technical knowledge and practical experience through continuous learning and project development.",
  welcomeSpeech: "Hey there! Welcome to my portfolio! I'm Kanishka Senthilkumar, an Artificial Intelligence and Data Science undergraduate. I'm passionate about exploring AI, programming, and emerging technologies. Here, you'll get to know about my skills, education, projects, and my journey towards becoming an AI Engineer. Feel free to explore my portfolio. Thank you for visiting, and I hope you enjoy your experience!"
};

const INTERESTS = [
  "Artificial Intelligence & Machine Learning",
  "Python and Java Programming",
  "Data Science and Data Analytics",
  "Software Development",
  "Natural Language Processing",
  "AI-Powered Applications",
  "Hardware and Software Integration"
];

const SKILLS = [
  {
    category: "PROGRAMMING LANGUAGES",
    items: [["Py", "Python"], ["C", "C"], ["Ja", "Java"]]
  },
  {
    category: "WEB TECHNOLOGIES",
    items: [["⌘", "HTML"], ["#", "CSS"]]
  },
  {
    category: "ADDITIONAL TECHNICAL INTERESTS",
    items: [
      ["AI", "Artificial Intelligence"],
      ["ML", "Machine Learning"],
      ["DS", "Data Science"],
      ["NLP", "Natural Language Processing"],
      ["DA", "Data Analytics"]
    ]
  }
];

// ===================== PROJECTS =====================

const PROJECTS = [
  {
    name: "Findmate AI",
    image: "assets/project-images/findmate-ai.jpg",
    description: "An AI-powered lost and found solution designed to help college students report, search, and recover lost items easily.",
    technologies: "AI • Python • Web Development",
    github: "https://github.com/kani07-sd/FINDMATE_AI",
    demo: "https://findmate-ai-8v6e.onrender.com",
    placeholder: false
  },
  {
    name: "Uzhavan AI",
    image: "assets/project-images/uzhavan-ai.jpg",
    description: "An AI-powered agricultural assistant featuring FarmGPT for farmer support and a smart zonal irrigation system integrating soil moisture sensors and automated water control.",
    technologies: "Python • Flask • Ollama • ESP32 • IoT",
    github: "",
    demo: "",
    placeholder: false
  },
  {
    name: "NEXOVA",
    image: "assets/project-images/nexova.jpg",
    description: "An AI-powered student career guidance platform that helps engineering students explore career paths, build skills, follow roadmaps, discover projects, and prepare for internships and placements.",
    technologies: "Python • Flask • SQLite • HTML • CSS • JavaScript",
    github: "https://github.com/kani07-sd/NEXOVA",
    demo: "https://nexova-wado.onrender.com",
    placeholder: false
  }
];

// ===================== CERTIFICATES =====================

const CERTIFICATES = [
  {
    name: "IGNITIA 2026",
    organization: "IEEE EMB Society, VCET",
    date: "2026",
    image: "assets/certificates/ieee.jpg.jpeg"
  },
  {
    name: "Deploying LLMs and Agents On-Prem",
    organization: "Nunnari Academy",
    date: "2026",
    image: "assets/certificates/nunnari.jpg.jpeg"
  },
  {
    name: "Introduction to Industry 4.0 and Industrial IoT",
    organization: "NPTEL",
    date: "2026",
    image: "assets/certificates/nptel2.jpg.jpeg"
  },
  {
    name: "Neuroverse'26 AI Hackathon",
    organization: "KPRIET, Coimbatore",
    date: "2026",
    image: "assets/certificates/kpr.jpg.jpeg"
  },
  {
    name: "Enhancing Soft Skills and Personality",
    organization: "NPTEL",
    date: "2026",
    image: "assets/certificates/nptel1.jpg.jpeg"
  },
  {
    name: "Mirai'26",
    organization: "Kongu Engineering College, Erode",
    date: "2026",
    image: "assets/certificates/mirai.jpg.jpeg"
  }
];

// ===================== STATIC CONTENT =====================

let content = { ...DEFAULT_CONTENT };
let photoData = "";
let avatarVideoData = "";
let speechUtterance = null;
let speechPaused = false;

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function safeText(v) {
  return String(v ?? "");
}

function escapeHTML(s) {
  return safeText(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function escapeAttr(s) {
  return escapeHTML(s).replace(/`/g, "&#96;");
}

function showToast(msg) {
  const t = $("#toast");
  if (!t) return;

  t.textContent = msg;
  t.classList.add("show");

  setTimeout(() => t.classList.remove("show"), 2400);
}

// ===================== RENDER PORTFOLIO =====================

function renderContent() {

  $$("[data-edit]").forEach(el => {
    const key = el.dataset.edit;

    if (content[key] !== undefined) {
      el.textContent = content[key];
    }
  });

  $("#emailLink").href =
    "mailto:" + encodeURIComponent(content.email || "");

  $("#miniAvatar").innerHTML = photoData
    ? `<img src="${photoData}" alt="">`
    : "<span>KS</span>";

  if (photoData) {
    $("#profileImage").src = photoData;
  }

  $("#welcomeSpeech").textContent = content.welcomeSpeech;

  $("#interestList").innerHTML = INTERESTS.map(x =>
    `<div class="interest-item">${escapeHTML(x)}</div>`
  ).join("");

  $("#skillsGrid").innerHTML = SKILLS.map(group =>
    group.items.map(([symbol, name]) =>
      `<article class="skill-card">
        <div class="skill-symbol">${escapeHTML(symbol)}</div>
        <b>${escapeHTML(name)}</b>
        <small>${escapeHTML(group.category)}</small>
      </article>`
    ).join("")
  ).join("");

  // PROJECTS

  $("#projectsGrid").innerHTML = PROJECTS.map(p =>
    `<article class="project-card">
      <div class="project-art">
        <img
          class="project-image"
          src="${escapeAttr(p.image)}"
          alt="${escapeAttr(p.name)}"
        >
        <small class="placeholder-label">FEATURED PROJECT</small>
      </div>

      <div class="project-body">
        <h3>${escapeHTML(p.name)}</h3>
        <p>${escapeHTML(p.description)}</p>

        <div class="tech-tags">
          <span>${escapeHTML(p.technologies)}</span>
        </div>

        <div class="project-links">
          ${p.github
            ? `<a href="${escapeAttr(p.github)}" target="_blank" rel="noopener">GitHub ↗</a>`
            : "<span>GitHub link pending</span>"}

          ${p.demo
            ? `<a href="${escapeAttr(p.demo)}" target="_blank" rel="noopener">Live demo ↗</a>`
            : "<span>Live demo pending</span>"}
        </div>
      </div>
    </article>`
  ).join("");

  // CERTIFICATES

  $("#certGrid").innerHTML = CERTIFICATES.map(c =>
    `<article class="cert-card">
      <div class="cert-art">
        <img
          src="${escapeAttr(c.image)}"
          alt="${escapeAttr(c.name)}"
          class="cert-image"
        >
      </div>

      <div class="cert-body">
        <small>VERIFIED LEARNING</small>
        <h3>${escapeHTML(c.name)}</h3>
        <p>${escapeHTML(c.organization)} · ${escapeHTML(c.date)}</p>

        <a
          href="${escapeAttr(c.image)}"
          target="_blank"
          rel="noopener"
          class="cert-view"
        >
          View Certificate ↗
        </a>
      </div>
    </article>`
  ).join("");

  // SOCIAL LINKS

  const socials = [
    ["LinkedIn", content.linkedin],
    ["GitHub", content.github],
    ["Instagram", content.instagram]
  ].filter(x => x[1]);

  $("#socialLinks").innerHTML = socials.length
    ? socials.map(([n, u]) =>
        `<a href="${escapeAttr(u)}" target="_blank" rel="noopener">${n} ↗</a>`
      ).join("")
    : '<span class="muted-note">Connect with me through my contact details.</span>';

  // AVATAR

  if (avatarVideoData) {
    $("#avatarVideo").src = avatarVideoData;
    $("#avatarVideo").style.display = "block";
    $("#avatarEmpty").style.display = "none";
    $("#avatarVideo").poster = photoData || "assets/profile-placeholder.svg";
  } else {
    $("#avatarVideo").removeAttribute("src");
    $("#avatarVideo").style.display = "none";
    $("#avatarEmpty").style.display = "block";
  }

  // FOOTER YEAR

  $("#year").textContent =
    $("#footerYear").textContent = new Date().getFullYear();
}

// ===================== VOICE INTRODUCTION =====================

function getFemaleEnglishVoice() {
  const voices = window.speechSynthesis.getVoices();

  const englishVoices = voices.filter(voice =>
    /^en([-_]|$)/i.test(voice.lang)
  );

  const femaleNames =
    /zira|samantha|aria|jenny|susan|ava|karen|moira|tessa|veena|lekha|female/i;

  return (
    englishVoices.find(voice => femaleNames.test(voice.name)) ||
    englishVoices.find(voice => /^en-IN/i.test(voice.lang)) ||
    englishVoices.find(voice => /^en-US/i.test(voice.lang)) ||
    englishVoices[0] ||
    null
  );
}

function speak() {

  if (avatarVideoData) {
    const v = $("#avatarVideo");
    v.muted = false;
    v.play().catch(() =>
      showToast("Tap play on the video to start.")
    );
    return;
  }

  if (!("speechSynthesis" in window)) {
    showToast("Speech playback is not supported in this browser.");
    return;
  }

  speechSynthesis.cancel();

  speechUtterance =
    new SpeechSynthesisUtterance(content.welcomeSpeech);

  const femaleVoice = getFemaleEnglishVoice();

  if (femaleVoice) {
    speechUtterance.voice = femaleVoice;
    speechUtterance.lang = femaleVoice.lang;
  } else {
    speechUtterance.lang = "en-IN";
    showToast("Using the default English voice.");
  }

  speechUtterance.rate = 0.94;
  speechUtterance.pitch = 1.08;

  speechUtterance.onstart = () => {
    $("#avatarStatus").textContent = femaleVoice
      ? `Playing voice preview: ${femaleVoice.name}`
      : "Playing browser-generated voice preview.";
  };

  speechUtterance.onend = () => {
    $("#avatarStatus").textContent =
      "Voice preview finished.";
  };

  speechSynthesis.speak(speechUtterance);
}

if ("speechSynthesis" in window) {
  speechSynthesis.onvoiceschanged = () => {
    speechSynthesis.getVoices();
  };
}

// ===================== VOICE CONTROLS =====================

$("#meetButton").addEventListener("click", speak);

$("#pauseButton").addEventListener("click", () => {

  if (avatarVideoData) {
    const v = $("#avatarVideo");

    if (v.paused) {
      v.play();
    } else {
      v.pause();
    }

  } else if ("speechSynthesis" in window) {

    if (speechSynthesis.speaking && !speechSynthesis.paused) {
      speechSynthesis.pause();
      speechPaused = true;

    } else if (speechPaused) {
      speechSynthesis.resume();
      speechPaused = false;

    } else {
      speak();
    }
  }
});

$("#replayButton").addEventListener("click", () => {

  if (avatarVideoData) {
    const v = $("#avatarVideo");
    v.currentTime = 0;
    v.play().catch(() => {});
  } else {
    speak();
  }
});

$("#muteButton").addEventListener("click", () => {

  if (avatarVideoData) {
    const v = $("#avatarVideo");
    v.muted = !v.muted;
    $("#muteButton").textContent = v.muted ? "×" : "♫";

  } else if ("speechSynthesis" in window) {
    speechSynthesis.cancel();
    $("#avatarStatus").textContent = "Voice preview stopped.";
  }
});

// ===================== RESUME DOWNLOAD =====================

// Add your resume PDF to the assets folder.
// Change this path to match your actual PDF filename.

$("#resumeButton").addEventListener("click", () => {
  const resumePath = "assets/Kanishka-Senthilkumar-Resume.pdf";

  const a = document.createElement("a");
  a.href = resumePath;
  a.download = "Kanishka-Senthilkumar-Resume.pdf";
  a.click();
});

// ===================== CONTACT FORM =====================

$("#contactForm").addEventListener("submit", e => {

  e.preventDefault();

  const d = new FormData(e.currentTarget);

  const subject = encodeURIComponent(d.get("subject"));

  const body = encodeURIComponent(
    `Name: ${d.get("name")}\nEmail: ${d.get("email")}\n\n${d.get("message")}`
  );

  window.location.href =
    `mailto:${content.email}?subject=${subject}&body=${body}`;
});

// ===================== NAVIGATION =====================

$("#mobileMenu").addEventListener("click", () =>
  $("#sidebar").classList.toggle("mobile-open")
);

$$(".side-nav a").forEach(a =>
  a.addEventListener("click", () =>
    $("#sidebar").classList.remove("mobile-open")
  )
);

const sections = $$(".main-content section[id]");
const navLinks = $$(".side-nav a");

const observer = new IntersectionObserver(entries =>
  entries.forEach(e => {

    if (e.isIntersecting) {

      navLinks.forEach(a =>
        a.classList.toggle(
          "active",
          a.getAttribute("href") === "#" + e.target.id
        )
      );

      $("#currentSection").textContent =
        e.target.id.toUpperCase();
    }
  }),
  { rootMargin: "-30% 0px -60% 0px" }
);

sections.forEach(s => observer.observe(s));

// ===================== ANIMATIONS =====================

const revealObserver = new IntersectionObserver(entries =>
  entries.forEach(e => {

    if (e.isIntersecting) {
      e.target.classList.add("visible");
      revealObserver.unobserve(e.target);
    }
  }),
  { threshold: 0.12 }
);

$$(".hero-copy,.hero-visual").forEach(el => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});

// ===================== START PORTFOLIO =====================

renderContent();