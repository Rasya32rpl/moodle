(function () {
  function buildQuizLayout() {
    const navBlock = document.querySelector("#mod_quiz_navblock");
    const content = document.querySelector("#page-mod-quiz-attempt #page-content");
    const attemptForm = document.querySelector("#page-mod-quiz-attempt form#responseform");
    const timerWrapper = document.querySelector("#quiz-timer-wrapper"); // ✅ ambil timer

    if (!navBlock || !content || !attemptForm) return;
    if (content.querySelector(".quiz-layout-wrapper")) return;

    // wrapper layout
    const wrapper = document.createElement("div");
    wrapper.className = "quiz-layout-wrapper";

    if (timerWrapper) {
      wrapper.appendChild(timerWrapper);
    }

    // kolom kiri (soal)
    const left = document.createElement("div");
    left.className = "quiz-main";

    // kolom kanan (nav)
    const right = document.createElement("div");
    right.className = "quiz-nav-wrapper";

    // pindahkan form attempt ke kiri
    left.appendChild(attemptForm);

    // pindahkan navblock ke kanan
    right.appendChild(navBlock);

    wrapper.appendChild(left);
    wrapper.appendChild(right);

    // sisipkan wrapper setelah header / timer
    content.appendChild(wrapper);
  }

  window.addEventListener("load", () => {
    setTimeout(buildQuizLayout, 300);
    setTimeout(buildQuizLayout, 800);
  });
})();
