(function () {
  let observer = null;
  let debounceTimer = null;
  let initialized = false;

  function buildOrUpdateQuizNavSummary() {
    const navBlock = document.querySelector("#mod_quiz_navblock");
    if (!navBlock) return;

    const navButtons = navBlock.querySelectorAll(".qnbutton");
    if (!navButtons.length) return;

    // ✅ hitung answered (attempt + review)
    const answered = navBlock.querySelectorAll(
      ".qnbutton.answersaved, .qnbutton.correct, .qnbutton.incorrect, .qnbutton.partiallycorrect"
    ).length;

    const notAnswered = navBlock.querySelectorAll(
      ".qnbutton.notanswered, .qnbutton.notyetanswered"
    ).length;

    const marked = navBlock.querySelectorAll(".qnbutton.flagged").length;

    // cari summary lama
    let summary = navBlock.querySelector(".quiznavsummary-custom");

    if (!summary) {
      summary = document.createElement("div");
      summary.className = "quiznavsummary-custom";

      // sisipkan di bawah title
      const title = navBlock.querySelector(".card-title");
      if (title) {
        title.insertAdjacentElement("afterend", summary);
      } else {
        navBlock.prepend(summary);
      }
    }

    // ✅ update isi (lebih aman pakai textContent untuk child kecil)
    summary.innerHTML = `
      <span class="summary-item answered">Answered: <b>${answered}</b></span>
      <span class="divider">|</span>
      <span class="summary-item notanswered">Not answered: <b>${notAnswered}</b></span>
      <span class="divider">|</span>
      <span class="summary-item marked">Marked: <b>${marked}</b></span>
    `;
  }

  function scheduleUpdate() {
    if (debounceTimer) clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {
      // ✅ putuskan observer dulu supaya tidak loop saat kita update DOM
      if (observer) observer.disconnect();

      buildOrUpdateQuizNavSummary();

      // ✅ sambungkan lagi observer setelah update selesai
      const navBlock = document.querySelector("#mod_quiz_navblock");
      if (navBlock && observer) {
        observer.observe(navBlock, { childList: true, subtree: true });
      }
    }, 120); // debounce 120ms biar ringan
  }

  function initQuizNavSummary() {
    if (initialized) return; // ✅ pastikan init cuma sekali
    initialized = true;

    const navBlock = document.querySelector("#mod_quiz_navblock");
    if (!navBlock) return;

    buildOrUpdateQuizNavSummary();

    // ✅ observe hanya navBlock (bukan body)
    observer = new MutationObserver(scheduleUpdate);

    observer.observe(navBlock, {
      childList: true,
      subtree: true
    });
  }

  window.addEventListener("load", () => {
    setTimeout(initQuizNavSummary, 300);
    setTimeout(initQuizNavSummary, 800);
  });
})();
