const PROJECTS = {
  "tao-tlt": {
    title: "TAO-TLT AI Model Pipeline",
    gif: "assets/gifs/tao_tlt_pipeline.gif",
    tags: ["Python", "Jupyter", "MobileNetV2", "BYOM", "SegFormer", "RZV2H / RZV2L / RA8D1"],
    desc: "Built end-to-end Python & Jupyter pipelines for NVIDIA TAO-TLT workflows supporting MobileNetV2, BYOM, and SegFormer architectures.",
    highlights: [
      "Automated full lifecycle: dataset prep, transfer learning, structured pruning, retraining, and evaluation.",
      "Optimized and exported models for edge inference on Renesas RZV2H, RZV2L, and RA8D1 boards.",
      "Reduced model footprint and inference latency while preserving target accuracy."
    ]
  },
  "welding": {
    title: "Welding Defect Detection Pipeline (True Sight)",
    gif: "assets/gifs/welding_defect.gif",
    tags: ["Computer Vision", "True Sight", "Multi-Source", "Real-Time Diagnostics"],
    desc: "Engineered an end-to-end real-time welding defect detection and monitoring pipeline integrated into the True Sight application.",
    highlights: [
      "Supports multi-source camera/video inputs for continuous production-line monitoring.",
      "Automatically classifies weld defects, flags failures in real time, and triggers alerts.",
      "Generates on-demand downloadable diagnostic reports for quality assurance teams."
    ]
  },
  "meta-glass": {
    title: "Bearing Fault Detection (Meta Smart Glasses)",
    gif: "assets/gifs/meta_glass_bearing.gif",
    tags: ["Meta SDK", "Android Studio", "Computer Vision", "Real-Time Streaming"],
    desc: "Developed a real-time computer vision mobile application integrating Meta Smart Glasses for hands-free industrial motor bearing inspection.",
    highlights: [
      "Captures live POV video feed directly from Meta smart glasses using the Meta SDK.",
      "Detects faulty vs. healthy motor bearings and streams live bounding-box overlays to Android.",
      "Built the companion mobile application in Android Studio for field technicians."
    ]
  },
  "genai-rag": {
    title: "RAG QA Chatbot & Design-by-AI CrewAI Suite",
    gif: "assets/gifs/genai_rag_crewai.gif",
    tags: ["OpenAI", "FAISS", "Semantic Chunking", "CrewAI", "LangChain"],
    desc: "Combined an enterprise RAG-based QA chatbot with a UI-driven agentic LLM suite for Design-by-AI engineering workflows.",
    highlights: [
      "Implemented semantic chunking and FAISS vector indexing for accurate, grounded QA retrieval.",
      "Built UVM-generator, log-analyzer, parser, and document generator tools orchestrated via CrewAI.",
      "Delivered a clean UI for engineers to run multi-step agentic verification and documentation tasks."
    ]
  },
  "benchmarking": {
    title: "AI Benchmarking, Pruning & RHUMI Compiler",
    gif: "assets/gifs/ai_benchmarking.gif",
    tags: ["ONNX", "RHUMI Compiler", "TFLite Quantization", "Matplotlib", "Seaborn"],
    desc: "Standardized cross-vendor semiconductor AI benchmarking, structured pruning, and compiler quantization integration.",
    highlights: [
      "Benchmarked AI models across leading semiconductor MPUs/MCUs and visualized throughput/latency with Matplotlib & Seaborn.",
      "Performed structured pruning and ONNX porting for RZV2L and RZV2H target boards.",
      "Integrated the RHUMI compiler and TFLite quantization into the Python transfer learning toolkit backend."
    ]
  },
  "iot-motor": {
    title: "Fault Motor Detection (IoT)",
    gif: "assets/gifs/iot_motor_fault.gif",
    tags: ["Nordic Thingy:52", "BLED112-V1", "Bluetooth", "Predictive Maintenance"],
    desc: "IoT predictive maintenance system designed to monitor and predict motor bearing health while in active operation.",
    highlights: [
      "Collected high-frequency vibration and motion telemetry using Nordic Thingy:52 sensors.",
      "Streamed real-time sensor packets over the BLED112-V1 Bluetooth module.",
      "Classified bearing health status to detect early-stage wear before catastrophic failure."
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Theme toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  root.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    updateThemeIcon(next);
  });

  function updateThemeIcon(theme) {
    const icon = themeBtn?.querySelector(".theme-icon");
    if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
  }

  // Mobile nav
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  hamburger?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(open));
  });
  navLinks?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // Scroll reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Project filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card, .compact-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // Modal
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-img");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalTags = document.getElementById("modal-tags");
  const modalHighlights = document.getElementById("modal-highlights");

  document.querySelectorAll(".open-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = PROJECTS[btn.dataset.project];
      if (!p) return;
      modalImg.src = p.gif;
      modalImg.alt = p.title;
      modalTitle.textContent = p.title;
      modalDesc.textContent = p.desc;
      modalTags.innerHTML = p.tags.map((t) => `<span>${t}</span>`).join("");
      modalHighlights.innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  // Copy buttons
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => (btn.textContent = orig), 1600);
      } catch {
        btn.textContent = "Failed";
      }
    });
  });

  // Contact form
  const form = document.getElementById("contact-form");
  const note = document.getElementById("form-note");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cf-name").value.trim();
    const email = document.getElementById("cf-email").value.trim();
    const msg = document.getElementById("cf-msg").value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
    window.location.href = `mailto:agasthynathgs@gmail.com?subject=${subject}&body=${body}`;
    if (note) note.textContent = "Opening your default email client...";
  });
});
