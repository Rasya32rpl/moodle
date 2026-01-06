(function () {
  async function injectOpenedInfo() {
    const title = document.querySelector("#page-mod-quiz-attempt h1");
    if (!title) return;

    if (document.querySelector(".quiz-opened-info")) return;

    try {
      const cmid = new URLSearchParams(window.location.search).get("cmid");
      if (!cmid) return;

      const viewUrl = `${M.cfg.wwwroot}/mod/quiz/view.php?id=${cmid}`;

      const res = await fetch(viewUrl, { credentials: "same-origin" });
      const html = await res.text();

      const doc = new DOMParser().parseFromString(html, "text/html");
      const openedBlock = doc.querySelector('[data-region="activity-dates"]');
      if (!openedBlock) return;

      const openedText = openedBlock.innerText.trim();
      if (!openedText.toLowerCase().includes("opened")) return;

      // wrapper supaya misah blok
      const wrapper = document.createElement("div");
      wrapper.className = "quiz-opened-wrapper";

      const openedEl = document.createElement("div");
      openedEl.className = "quiz-opened-info";
      openedEl.textContent = openedText;

      wrapper.appendChild(openedEl);

      title.insertAdjacentElement("afterend", wrapper);
    } catch (err) {
      console.warn("Opened info gagal diambil:", err);
    }
  }

  window.addEventListener("load", () => {
    setTimeout(injectOpenedInfo, 800);
  });
})();
