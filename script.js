(() => {
  "use strict";

  const STORAGE_KEY = "deepanshu-portfolio-theme";

  /* ---------------- Theme Toggle ---------------- */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    htmlEl.setAttribute("data-theme", theme);
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "light" ? "#f6f7fa" : "#0b0d12");
    }
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  const getInitialTheme = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      // Ignore storage errors
    }
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  };

  applyTheme(getInitialTheme());

  themeToggle?.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  /* ---------------- Sticky Header ---------------- */
  const header = document.getElementById("header");
  const updateHeader = () => {
    header?.classList.toggle("scrolled", window.scrollY > 12);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------------- Mobile Drawer ---------------- */
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  const setMenuOpen = (isOpen) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.hidden = !isOpen;
  };

  menuToggle?.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!expanded);
  });

  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  /* ---------------- Active Nav Spy ---------------- */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const active = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", active);
          });
        });
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));
  }

  /* ---------------- Interactive Code Tabs ---------------- */
  const codeTabs = document.querySelectorAll(".code-tab");
  const codePanels = document.querySelectorAll(".code-panel");

  codeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      codeTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });
      codePanels.forEach((panel) => {
        const isTarget = panel.id === `panel-${target}`;
        panel.hidden = !isTarget;
        panel.classList.toggle("active", isTarget);
      });
    });
  });

  /* ---------------- Project Filters ---------------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  /* ---------------- Project Case-Study Modal ---------------- */
  const projectDetails = {
    jansamadhan: {
      category: "Live • Full-Stack (2026)",
      title: "JanSamadhan — Citizen Grievance Redressal System",
      summary:
        "A full-stack citizen grievance redressal platform with separate dashboards for Citizens, Department Officers, and Administrators, deployed live on Vercel.",
      features: [
        "Separate role-based dashboards for Citizens, Department Officers, and Administrators.",
        "Citizens can register, submit grievances with category, title & description, and track real-time complaint status.",
        "Officer Resolution Desk to automatically view, search, and filter department-specific complaints by status and priority.",
        "Admin Portal to manage users, officers, complaint categories, and assign complaints to departments.",
        "JWT-based authentication with role-based access control (RBAC) and protected routes for all three roles.",
        "Notification system storing complaint creation, assignment, and status-update alerts in MongoDB."
      ],
      architecture:
        "React.js + Vite frontend (Context API, Lucide React, Axios / Fetch API) consuming Node.js + Express.js REST APIs with JWT verification and middleware-based authorization, backed by MongoDB & Mongoose.",
      stack: [
        "React.js",
        "Vite",
        "JavaScript",
        "CSS",
        "Context API",
        "Lucide React",
        "Axios / Fetch",
        "Node.js",
        "Express.js",
        "REST APIs",
        "JWT Auth",
        "MongoDB",
        "Mongoose"
      ],
      codeUrl: "https://github.com/deepanshushukla-28",
      liveUrl: "https://jan-samadhan-seven.vercel.app/"
    },
    attendance: {
      category: "Full-Stack • Face Recognition (2026)",
      title: "Smart Attendance System — Face Recognition",
      summary:
        "A real-time face recognition based attendance system that detects and identifies faces using a live camera, logs sessions via Express APIs, and generates automated reports.",
      features: [
        "Detects and identifies faces in real-time using a live camera feed.",
        "User registration with face data collection and secure storage of face encodings in MongoDB.",
        "REST APIs built with Node.js + Express for attendance session management and report generation.",
        "React.js frontend showing live attendance status and 'Unrecognised Face' alerts for unknown persons.",
        "Automated attendance reports stored in MongoDB for admin review."
      ],
      architecture:
        "React.js frontend integrated with a Face Recognition API and Node.js/Express REST backend handling encoding storage, session tracking, alerts, and automated report persistence in MongoDB.",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Face Recognition API", "REST APIs"],
      codeUrl: "https://github.com/deepanshushukla-28",
      liveUrl: "https://github.com/deepanshushukla-28"
    }
  };

  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalFeatures = document.getElementById("modalFeatures");
  const modalArchitecture = document.getElementById("modalArchitecture");
  const modalStack = document.getElementById("modalStack");
  const modalCodeLink = document.getElementById("modalCodeLink");
  const modalLiveLink = document.getElementById("modalLiveLink");

  let lastFocused = null;

  const openModal = (key) => {
    const data = projectDetails[key];
    if (!data || !modal) return;

    lastFocused = document.activeElement;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalArchitecture.textContent = data.architecture;

    modalFeatures.innerHTML = "";
    data.features.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalFeatures.appendChild(li);
    });

    modalStack.innerHTML = "";
    data.stack.forEach((tech) => {
      const li = document.createElement("li");
      li.textContent = tech;
      modalStack.appendChild(li);
    });

    modalCodeLink.href = data.codeUrl;
    modalLiveLink.href = data.liveUrl;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  };

  document.querySelectorAll(".view-project-btn").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.project));
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      setMenuOpen(false);
    }
  });

  /* ---------------- Toast Helper ---------------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  };

  /* ---------------- Copy Email ---------------- */
  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email || "deepanshu.shukla_cs24@gla.ac.in";
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Email copied: ${email}`);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = email;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
        showToast(`Email copied: ${email}`);
      }
    });
  });

  /* ---------------- Contact Form Validation ---------------- */
  const contactForm = document.getElementById("contactForm");
  const fields = {
    name: { el: document.getElementById("name"), err: document.getElementById("nameError"), label: "Please enter your name." },
    email: { el: document.getElementById("email"), err: document.getElementById("emailError"), label: "Please enter a valid email address." },
    subject: { el: document.getElementById("subject"), err: document.getElementById("subjectError"), label: "Please add a short subject." },
    message: { el: document.getElementById("message"), err: document.getElementById("messageError"), label: "Please write a message (at least 10 characters)." }
  };

  const validateField = (key) => {
    const field = fields[key];
    if (!field?.el || !field.err) return true;
    const val = field.el.value.trim();
    let valid = true;

    if (!val) valid = false;
    if (key === "email" && val) {
      valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    }
    if (key === "message" && val && val.length < 10) {
      valid = false;
    }

    field.el.classList.toggle("invalid", !valid);
    field.err.textContent = valid ? "" : field.label;
    return valid;
  };

  Object.keys(fields).forEach((key) => {
    fields[key].el?.addEventListener("input", () => {
      if (fields[key].el.classList.contains("invalid")) {
        validateField(key);
      }
    });
  });

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const results = Object.keys(fields).map(validateField);
    if (results.includes(false)) {
      showToast("Please check the highlighted fields.");
      return;
    }

    const name = fields.name.el.value.trim();
    const email = fields.email.el.value.trim();
    const subject = fields.subject.el.value.trim();
    const message = fields.message.el.value.trim();

    const body = encodeURIComponent(`Hi Deepanshu,\n\n${message}\n\n— ${name} (${email})`);
    const mailto = `mailto:deepanshu.shukla_cs24@gla.ac.in?subject=${encodeURIComponent(subject)}&body=${body}`;

    showToast("Message ready — opening email client!");
    contactForm.reset();

    setTimeout(() => {
      window.location.href = mailto;
    }, 350);
  });

  /* ---------------- Scroll Reveal ---------------- */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------------- 3D Interactive Tilt Effect ---------------- */
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  if (!prefersReduced && finePointer) {
    const tiltTargets = document.querySelectorAll(".tilt-card, .skill-card, .project-card");
    tiltTargets.forEach((card) => {
      const maxTilt = Number(card.dataset.tilt) || 7;

      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = ((0.5 - py) * maxTilt * 2).toFixed(2);
        const ry = ((px - 0.5) * maxTilt * 2).toFixed(2);

        card.classList.add("is-tilting");
        card.style.setProperty("--rx", `${rx}deg`);
        card.style.setProperty("--ry", `${ry}deg`);
        card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      });

      card.addEventListener("pointerleave", () => {
        card.classList.remove("is-tilting");
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ---------------- On-Device AI Portfolio Assistant ---------------- */
  const aiLauncher = document.getElementById("aiLauncher");
  const aiPanel = document.getElementById("aiPanel");
  const aiClose = document.getElementById("aiClose");
  const aiClear = document.getElementById("aiClear");
  const aiMessages = document.getElementById("aiMessages");
  const aiForm = document.getElementById("aiForm");
  const aiInput = document.getElementById("aiInput");

  const aiGreeting = {
    text:
      "Hi! I'm Deepanshu AI — an on-device assistant synced with Deepanshu Shukla's resume.\n\nAsk me about JanSamadhan, Smart Attendance System, 300+ DSA problems, certifications, education, or internships.",
    links: [
      { label: "JanSamadhan Live", href: "https://jan-samadhan-seven.vercel.app/", external: true },
      { label: "Email Deepanshu", href: "mailto:deepanshu.shukla_cs24@gla.ac.in", external: false }
    ]
  };

  const getAiResponse = (rawQuery) => {
    const q = rawQuery.toLowerCase();

    if (/^(hi|hello|hey|namaste|hlo|yo)\b/.test(q)) {
      return {
        text: "Hey! I can walk you through Deepanshu's projects (JanSamadhan & Smart Attendance System), 300+ DSA achievements, certifications, GLA University education, or internship availability.",
        links: [{ label: "View Projects", href: "#projects", external: false }]
      };
    }

    if (/(intern|hire|hiring|job|role|opportunity|avail|open|freelance|work with)/.test(q)) {
      return {
        text:
          "Yes — Deepanshu Shukla is actively Open for Internships!\n\n" +
          "• Roles: Full-Stack / Frontend / Backend Intern (MERN & Vite)\n" +
          "• Batch: B.Tech CS, GLA University, Mathura (Expected June 2028)\n" +
          "• Highlights: 300+ DSA solved, JanSamadhan (Live), Smart Attendance System\n" +
          "• Contact: deepanshu.shukla_cs24@gla.ac.in",
        links: [
          { label: "Email for Internship", href: "mailto:deepanshu.shukla_cs24@gla.ac.in?subject=Internship%20Opportunity%20%E2%80%94%20Deepanshu%20Shukla", external: false },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/deepanshu-shukla-a739812a1", external: true }
        ]
      };
    }

    if (/(attendance|face|recognition|camera|vision|unrecognised)/.test(q)) {
      return {
        text:
          "Smart Attendance System — Face Recognition (2026)\n\n" +
          "• Real-time camera detection & face identification\n" +
          "• Stores face encodings securely in MongoDB\n" +
          "• Node.js + Express REST APIs for sessions & automated reports\n" +
          "• React.js live attendance UI with 'Unrecognised Face' alerts\n" +
          "• Stack: React.js, Node.js, Express.js, MongoDB, Face Recognition API",
        links: [{ label: "Projects Section", href: "#projects", external: false }]
      };
    }

    if (/(jan|samadhan|grievance|citizen|officer|admin|live|vercel|project)/.test(q)) {
      return {
        text:
          "JanSamadhan — Citizen Grievance Redressal System (2026)\n\n" +
          "• Separate dashboards for Citizens, Department Officers & Administrators\n" +
          "• Real-time complaint tracking & Officer Resolution Desk with status/priority filters\n" +
          "• Admin Portal for users, officers, categories & department assignments\n" +
          "• JWT authentication with role-based access control (RBAC)\n" +
          "• MongoDB notification system for complaint creation & status alerts\n" +
          "• Stack: React.js, Vite, Node.js, Express.js, MongoDB, JWT Auth",
        links: [
          { label: "Open Live App", href: "https://jan-samadhan-seven.vercel.app/", external: true },
          { label: "GitHub", href: "https://github.com/deepanshushukla-28", external: true }
        ]
      };
    }

    if (/(achieve|dsa|leetcode|codechef|hackerrank|cert|workshop|google|udemy|gfg|award)/.test(q)) {
      return {
        text:
          "Achievements & Certifications:\n\n" +
          "• 300+ DSA problems solved on LeetCode, CodeChef & HackerRank\n" +
          "• Participated in Google Big Code Challenge (national-level)\n" +
          "• Active CodeChef contest participant\n" +
          "• Certificates: Java Programming (Udemy), Python Basic (HackerRank), Google AI Workshop (Google), MongoDB (GeeksforGeeks)",
        links: [{ label: "Achievements Section", href: "#achievements", external: false }]
      };
    }

    if (/(stack|skill|tech|tool|frontend|backend|database|mongo|mysql|react|node|express|vite|jwt|python|java|firebase)/.test(q)) {
      return {
        text:
          "Deepanshu's Resume Tech Stack:\n\n" +
          "• Languages: JavaScript (ES6+), Python, Java, HTML5, CSS3, SQL\n" +
          "• Frontend: React.js, Vite, Tailwind CSS, Bootstrap, Context API, Lucide React, Axios / Fetch\n" +
          "• Backend & AI: Node.js, Express.js, REST APIs, JWT Auth & RBAC, Firebase, JSON Structured Outputs\n" +
          "• Database: MongoDB, Mongoose, MySQL\n" +
          "• Tools: Git, GitHub, Unix, VS Code, Postman, npm, MongoDB Compass, Nodemon\n" +
          "• Core CS: DSA, OOPs, OS, DBMS, Computer Architecture, Computer Network",
        links: [{ label: "Skills Section", href: "#skills", external: false }]
      };
    }

    if (/(college|university|gla|mathura|bidhuna|education|degree|b\.?tech|year|study|about|who is)/.test(q)) {
      return {
        text:
          "Education:\n\n" +
          "• Bachelor of Technology in Computer Science — GLA University, Mathura (Expected June 2028)\n" +
          "• Core Focus: DSA, OOPs, Operating Systems, DBMS, Computer Architecture & Computer Networks",
        links: [{ label: "Education Timeline", href: "#journey", external: false }]
      };
    }

    if (/(summary|recruiter|why hire|pitch|intro|resume|cv)/.test(q)) {
      return {
        text:
          "Recruiter Summary — Deepanshu Shukla\n\n" +
          "• B.Tech CS, GLA University, Mathura (June 2028) | Bidhuna, UP\n" +
          "• 300+ DSA problems solved (LeetCode, CodeChef, HackerRank) & Google Big Code Challenge participant\n" +
          "• Projects: JanSamadhan (Live MERN + JWT RBAC civic portal) & Smart Attendance System (Real-time Face Recognition)\n" +
          "• Stack: JS, Python, Java, React.js, Vite, Node.js, Express.js, MongoDB, MySQL, Firebase\n" +
          "• 4 Certificates: Udemy (Java), HackerRank (Python), Google (AI Workshop), GFG (MongoDB)\n" +
          "• Status: Actively Open for Internships",
        links: [
          { label: "Email Deepanshu", href: "mailto:deepanshu.shukla_cs24@gla.ac.in", external: false },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/deepanshu-shukla-a739812a1", external: true },
          { label: "GitHub", href: "https://github.com/deepanshushukla-28", external: true }
        ]
      };
    }

    if (/(contact|email|mail|github|linkedin|reach|connect|social)/.test(q)) {
      return {
        text:
          "Contact Deepanshu Shukla:\n\n" +
          "• University Email: deepanshu.shukla_cs24@gla.ac.in\n" +
          "• Personal Email: deepanshushukla60@gmail.com\n" +
          "• Location: Bidhuna, UP, India\n" +
          "• GitHub: github.com/deepanshushukla-28\n" +
          "• LinkedIn: linkedin.com/in/deepanshu-shukla-a739812a1",
        links: [
          { label: "University Email", href: "mailto:deepanshu.shukla_cs24@gla.ac.in", external: false },
          { label: "Personal Email", href: "mailto:deepanshushukla60@gmail.com", external: false },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/deepanshu-shukla-a739812a1", external: true }
        ]
      };
    }

    if (/(thank|thanks|thx|great|nice|awesome|cool)/.test(q)) {
      return {
        text: "You're welcome! Let me know if you'd like Deepanshu's contact info, project breakdown, or recruiter summary.",
        links: [{ label: "Contact Section", href: "#contact", external: false }]
      };
    }

    return {
      text:
        "I'm synced directly with Deepanshu's resume. Try asking about:\n" +
        "• JanSamadhan or Smart Attendance System\n" +
        "• 300+ DSA & Certifications\n" +
        "• Skills, Education, or Internship availability\n" +
        "• Contact details & Recruiter summary",
      links: [
        { label: "Open for Internships", href: "#internship", external: false },
        { label: "Contact", href: "#contact", external: false }
      ]
    };
  };

  const appendAiMessage = (role, text, links = []) => {
    if (!aiMessages) return;
    const bubble = document.createElement("div");
    bubble.className = `ai-msg ${role}`;
    bubble.textContent = text;

    if (role === "bot" && links.length) {
      const linkRow = document.createElement("div");
      linkRow.className = "ai-msg-links";
      links.forEach((item) => {
        const a = document.createElement("a");
        a.href = item.href;
        a.textContent = item.label;
        if (item.external) {
          a.target = "_blank";
          a.rel = "noreferrer";
        } else if (item.href.startsWith("#")) {
          a.addEventListener("click", () => setAiOpen(false));
        }
        linkRow.appendChild(a);
      });
      bubble.appendChild(linkRow);
    }

    aiMessages.appendChild(bubble);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  };

  const initAiChat = () => {
    if (!aiMessages || aiMessages.children.length > 0) return;
    appendAiMessage("bot", aiGreeting.text, aiGreeting.links);
  };

  const sendAiPrompt = (text) => {
    const clean = text.trim();
    if (!clean || !aiMessages) return;
    initAiChat();
    appendAiMessage("user", clean);

    const typing = document.createElement("div");
    typing.className = "ai-msg bot ai-typing";
    typing.setAttribute("aria-label", "Assistant is typing");
    typing.innerHTML = "<span></span><span></span><span></span>";
    aiMessages.appendChild(typing);
    aiMessages.scrollTop = aiMessages.scrollHeight;

    setTimeout(() => {
      typing.remove();
      const reply = getAiResponse(clean);
      appendAiMessage("bot", reply.text, reply.links);
    }, 360);
  };

  const setAiOpen = (isOpen) => {
    if (!aiPanel || !aiLauncher) return;
    aiPanel.hidden = !isOpen;
    aiLauncher.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      initAiChat();
      setTimeout(() => aiInput?.focus(), 60);
    }
  };

  aiLauncher?.addEventListener("click", () => {
    setAiOpen(aiPanel?.hidden ?? true);
  });

  aiClose?.addEventListener("click", () => setAiOpen(false));

  aiClear?.addEventListener("click", () => {
    if (!aiMessages) return;
    aiMessages.innerHTML = "";
    initAiChat();
  });

  document.querySelectorAll(".open-ai-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setAiOpen(true);
      const preset = btn.dataset.aiPrompt;
      if (preset) sendAiPrompt(preset);
    });
  });

  document.querySelectorAll(".ai-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const prompt = chip.dataset.aiPrompt;
      if (prompt) sendAiPrompt(prompt);
    });
  });

  aiForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!aiInput) return;
    const value = aiInput.value;
    aiInput.value = "";
    sendAiPrompt(value);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setAiOpen(false);
  });

  /* ---------------- Footer Year ---------------- */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
