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
      category: "Live • Full-Stack (MERN)",
      title: "Jan Samadhan",
      summary:
        "A live full-stack MERN web application deployed on Vercel, built with React.js & Vite on the frontend and an Express.js + MongoDB backend secured with JWT authentication.",
      features: [
        "Frontend built with React.js, Vite, CSS, Lucide React icons, and React Context API for shared state.",
        "API communication handled via Axios / Fetch API against structured REST endpoints.",
        "Backend powered by Node.js & Express.js with JWT authentication and middleware-based authorization.",
        "Data persisted in MongoDB using Mongoose schemas, inspected with MongoDB Compass.",
        "Developed using Git, GitHub, Visual Studio Code, Vite Dev Server, and Nodemon."
      ],
      architecture:
        "Decoupled client-server architecture: a Vite-bundled React SPA consuming Express.js REST APIs with JWT verification and authorization middleware protecting routes, backed by MongoDB via Mongoose.",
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
        "Mongoose",
        "Git & GitHub"
      ],
      codeUrl: "https://github.com/deepanshushukla-28",
      liveUrl: "https://jan-samadhan-seven.vercel.app/"
    },
    splitledger: {
      category: "Full-Stack",
      title: "SplitLedger — Smart Expense Tracker",
      summary:
        "A MERN expense manager helping hostel roommates and college groups record shared expenses, monitor monthly budgets, and minimize settlement transfers.",
      features: [
        "Secure user onboarding with hashed credentials and protected API routes.",
        "Debt-simplification algorithm that reduces N-way group IOUs to minimal transfers.",
        "Category-wise monthly analytics with responsive visual summaries.",
        "CSV export for personal budgeting records."
      ],
      architecture:
        "React SPA communicating with an Express REST API using MongoDB aggregation pipelines for real-time balance and category rollups.",
      stack: ["React", "Express.js", "MongoDB", "Node.js", "JWT Auth", "REST API"],
      codeUrl: "https://github.com/deepanshushukla-28",
      liveUrl: "#projects"
    },
    quicklink: {
      category: "Backend & API",
      title: "QuickLink API — URL Shortener & Analytics",
      summary:
        "A production-style URL shortening backend engineered for low-latency redirects, abuse protection, and structured click analytics.",
      features: [
        "Deterministic Base62 short codes with optional custom aliases and expiry dates.",
        "Redis cache-aside layer delivering fast redirect lookups.",
        "Sliding-window rate limiter to prevent burst abuse on creation endpoints.",
        "Interactive OpenAPI/Swagger documentation and Dockerized local setup."
      ],
      architecture:
        "Express + PostgreSQL service paired with Redis for hot-key caching and rate limiting, containerized with Docker Compose for reproducible local deployment.",
      stack: ["Node.js", "Express.js", "Redis", "PostgreSQL", "Docker", "OpenAPI"],
      codeUrl: "https://github.com/deepanshushukla-28",
      liveUrl: "#projects"
    },
    devnotes: {
      category: "Frontend",
      title: "DevNotes — Markdown Knowledge Base",
      summary:
        "A fast, distraction-free Markdown editor and study archive tailored for DSA notes, system design cheat sheets, and snippet storage.",
      features: [
        "Split-pane live Markdown preview with syntax-highlighted code blocks.",
        "Instant fuzzy search and tag filtering across saved notes.",
        "Keyboard shortcuts for creating, saving, and toggling preview modes.",
        "Offline-first persistence with one-click JSON backup and import."
      ],
      architecture:
        "Component-driven React + TypeScript architecture using debounced client storage writes and clean memoized search indexing.",
      stack: ["React", "TypeScript", "Tailwind CSS", "LocalStorage", "Markdown"],
      codeUrl: "https://github.com/deepanshushukla-28",
      liveUrl: "#projects"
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
      const email = btn.dataset.email || "deepanshushukla60@gmail.com";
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
    const mailto = `mailto:deepanshushukla60@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;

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
      "Hi! I'm Deepanshu AI — an on-device assistant for Deepanshu Shukla's portfolio.\n\nAsk me about his internship availability, MERN tech stack, Jan Samadhan project, education, or contact details.",
    links: [
      { label: "Jan Samadhan Live", href: "https://jan-samadhan-seven.vercel.app/", external: true },
      { label: "Email Deepanshu", href: "mailto:deepanshushukla60@gmail.com", external: false }
    ]
  };

  const getAiResponse = (rawQuery) => {
    const q = rawQuery.toLowerCase();

    if (/^(hi|hello|hey|namaste|hlo|yo)\b/.test(q)) {
      return {
        text: "Hey! Nice to meet you. I can tell you about Deepanshu's full-stack skills, Jan Samadhan project, GLA University education, or internship availability.",
        links: [{ label: "View Projects", href: "#projects", external: false }]
      };
    }

    if (/(intern|hire|hiring|job|role|opportunity|avail|open|freelance|work with)/.test(q)) {
      return {
        text:
          "Yes — Deepanshu Shukla is actively Open for Internships!\n\n" +
          "• Roles: Full-Stack / Frontend / Backend Intern (MERN & Vite)\n" +
          "• Mode: Remote or On-site (India)\n" +
          "• Current: B.Tech 3rd Year, GLA University, Mathura\n" +
          "• Direct Email: deepanshushukla60@gmail.com",
        links: [
          { label: "Email for Internship", href: "mailto:deepanshushukla60@gmail.com?subject=Internship%20Opportunity%20%E2%80%94%20Deepanshu%20Shukla", external: false },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/deepanshu-shukla-a739812a1", external: true }
        ]
      };
    }

    if (/(jan|samadhan|live|deploy|vercel|main project|best project|project)/.test(q)) {
      return {
        text:
          "Featured Live Project: Jan Samadhan\n\n" +
          "• Live URL: jan-samadhan-seven.vercel.app\n" +
          "• Frontend: React.js, Vite, JavaScript, CSS, React Context API, Lucide React, Axios / Fetch API\n" +
          "• Backend: Node.js, Express.js, REST APIs, JWT Authentication, Middleware-based authorization\n" +
          "• Database: MongoDB & Mongoose",
        links: [
          { label: "Open Live App", href: "https://jan-samadhan-seven.vercel.app/", external: true },
          { label: "GitHub", href: "https://github.com/deepanshushukla-28", external: true }
        ]
      };
    }

    if (/(stack|skill|tech|tool|frontend|backend|database|mongo|react|node|express|vite|jwt)/.test(q)) {
      return {
        text:
          "Deepanshu's Core Tech Stack:\n\n" +
          "• Frontend: React.js, Vite, JavaScript, CSS, React Context API, Lucide React, Axios / Fetch API\n" +
          "• Backend: Node.js, Express.js, REST APIs, JWT Auth, Middleware-based authorization\n" +
          "• Database: MongoDB, Mongoose\n" +
          "• Tools: Git, GitHub, VS Code, MongoDB Compass, Vite Dev Server, Nodemon",
        links: [{ label: "See Skills Section", href: "#skills", external: false }]
      };
    }

    if (/(college|university|gla|mathura|education|degree|b\.?tech|year|study|about|who is)/.test(q)) {
      return {
        text:
          "Deepanshu Shukla is a B.Tech 3rd Year student at GLA University, Mathura (India), focused on full-stack web development using the MERN stack and Vite.",
        links: [
          { label: "About Section", href: "#about", external: false },
          { label: "Journey", href: "#journey", external: false }
        ]
      };
    }

    if (/(summary|recruiter|why hire|pitch|intro|resume|cv)/.test(q)) {
      return {
        text:
          "Recruiter Summary — Deepanshu Shukla\n\n" +
          "• B.Tech 3rd Year student at GLA University, Mathura\n" +
          "• Full-Stack MERN Developer (React.js, Vite, Node.js, Express.js, MongoDB, Mongoose)\n" +
          "• Hands-on with JWT authentication, middleware-based authorization, REST APIs, Context API & Axios/Fetch\n" +
          "• Live deployed project: Jan Samadhan (Vercel)\n" +
          "• Status: Actively Open for Internships (Remote / On-site India)",
        links: [
          { label: "Email Deepanshu", href: "mailto:deepanshushukla60@gmail.com", external: false },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/deepanshu-shukla-a739812a1", external: true },
          { label: "GitHub", href: "https://github.com/deepanshushukla-28", external: true }
        ]
      };
    }

    if (/(contact|email|mail|github|linkedin|reach|connect|social)/.test(q)) {
      return {
        text:
          "You can reach Deepanshu directly here:\n\n" +
          "• Email: deepanshushukla60@gmail.com\n" +
          "• GitHub: github.com/deepanshushukla-28\n" +
          "• LinkedIn: linkedin.com/in/deepanshu-shukla-a739812a1",
        links: [
          { label: "Send Email", href: "mailto:deepanshushukla60@gmail.com", external: false },
          { label: "GitHub", href: "https://github.com/deepanshushukla-28", external: true },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/deepanshu-shukla-a739812a1", external: true }
        ]
      };
    }

    if (/(thank|thanks|thx|great|nice|awesome|cool)/.test(q)) {
      return {
        text: "You're welcome! Let me know if you want Deepanshu's contact links or recruiter summary.",
        links: [{ label: "Contact Section", href: "#contact", external: false }]
      };
    }

    return {
      text:
        "I'm an on-device assistant trained on Deepanshu's portfolio details. Try asking about:\n" +
        "• Internship availability\n" +
        "• Tech stack & dev tools\n" +
        "• Jan Samadhan live project\n" +
        "• Recruiter summary or contact links",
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
