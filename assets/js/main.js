/* ==========================================================================
   FBUID Scanner Website — Lightweight Interactive & Core Web Vitals Script
   - Mobile Navigation Drawer
   - High-Speed YouTube Lazy Facade (VsbkdiwOQD0) for 99+ PageSpeed Score
   - One-Click Copy for chrome://extensions/ URL
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Menu Toggle
  const toggleBtn = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");
  if (toggleBtn && mainNav) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. YouTube Facade Lazy Embed
  document.querySelectorAll(".yt-facade[data-yt-id]").forEach((el) => {
    const videoId = el.getAttribute("data-yt-id");
    if (!videoId) return;

    const activateVideo = () => {
      if (el.querySelector("iframe")) return;
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
      iframe.title = el.getAttribute("data-yt-title") || "Video hướng dẫn sử dụng Tool quét UID Facebook FBUID Scanner";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      el.innerHTML = "";
      el.appendChild(iframe);
    };

    el.addEventListener("click", activateVideo);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activateVideo();
      }
    });
  });

  // 3. Copy Helper Buttons (e.g. copy chrome://extensions/)
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const original = btn.textContent;
        btn.textContent = "✓ Đã sao chép!";
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      } catch (_) {
        prompt("Sao chép đường dẫn sau và dán vào thanh địa chi Chrome:", text);
      }
    });
  });
});
