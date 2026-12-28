document.addEventListener("DOMContentLoaded", () => {
  // フォントサイズ設定
  const savedFont = localStorage.getItem("daniel_font_size") || "16px";
  document.documentElement.style.setProperty("--base-font-size", savedFont);
  document.querySelectorAll("[data-font-size]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const size = btn.getAttribute("data-font-size");
      document.documentElement.style.setProperty("--base-font-size", size);
      localStorage.setItem("daniel_font_size", size);
    });
  });

  // ダークモード切替
  const savedTheme = localStorage.getItem("daniel_theme");
  if (savedTheme === "dark") document.body.classList.add("dark-mode");
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    const updateLabel = () => {
      themeToggle.textContent = document.body.classList.contains("dark-mode") ? "昼" : "夜";
    };
    updateLabel();
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      localStorage.setItem("daniel_theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
      updateLabel();
    });
  }

  // 読書進捗バーの生成
  const progressBar = document.createElement("div");
  progressBar.className = "reading-progress";
  document.body.prepend(progressBar);

  const siteHeader = document.querySelector(".site-header");
  const backToTop = document.getElementById("backToTop");

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressBar.style.width = `${progress}%`;

    if (siteHeader) {
      if (scrollTop > 10) siteHeader.classList.add("scrolled");
      else siteHeader.classList.remove("scrolled");
    }

    if (backToTop) {
      if (scrollTop > 300) backToTop.classList.add("show");
      else backToTop.classList.remove("show");
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // スクロール連動リビールアニメーション（IntersectionObserver）
  const revealTargets = document.querySelectorAll(
    ".toc-group, .toc-chart-section, article h2, article h3, article p, .scripture-quote, .figure-box, .pager"
  );

  if ("IntersectionObserver" in window && revealTargets.length > 0) {
    revealTargets.forEach((el) => {
      el.classList.add("reveal");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -40px 0px",
        threshold: 0.05,
      }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }
});
