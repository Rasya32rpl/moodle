(function () {
  function getQuestionCard() {
    // Ambil question card pertama pada page attempt
    return document.querySelector("#page-mod-quiz-attempt .que");
  }

  function getNavCard() {
    return document.querySelector("#page-mod-quiz-attempt #mod_quiz_navblock.card");
  }

  function syncNavHeight() {
    const q = getQuestionCard();
    const nav = getNavCard();
    if (!q || !nav) return;

    const qHeight = q.getBoundingClientRect().height;
    nav.style.height = qHeight + "px";
  }

  // sync saat load
  window.addEventListener("load", syncNavHeight);
  window.addEventListener("resize", syncNavHeight);

  // sync saat klik next/prev/nomor soal
  document.addEventListener("click", function (e) {
    if (
      e.target.closest(".mod_quiz-next-nav") ||
      e.target.closest(".mod_quiz-prev-nav") ||
      e.target.closest(".qnbutton")
    ) {
      // tunggu rendering update dulu
      setTimeout(syncNavHeight, 150);
      setTimeout(syncNavHeight, 400);
      setTimeout(syncNavHeight, 900);
    }
  });

  // fallback initial (kadang moodle render lambat)
  setTimeout(syncNavHeight, 200);
  setTimeout(syncNavHeight, 800);
})();
