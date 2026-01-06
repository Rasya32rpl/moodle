document.addEventListener("DOMContentLoaded", function () {
  console.log("✅ course-view-button loaded");

  function injectButtons() {
    document.querySelectorAll("li.course-listitem").forEach((item) => {

      // link course
      const courseLink = item.querySelector("a.aalink.coursename");
      if (!courseLink) {
        console.log("❌ courseLink not found", item);
        return;
      }

      // menu area kanan (yang berisi ⋮)
      const menuCol = item.querySelector(".col-md-1.menu");
      if (!menuCol) {
        console.log("❌ menuCol not found", item);
        return;
      }

      // jangan bikin dobel
      if (menuCol.querySelector(".btn-view-course")) return;

      // buat tombol view
      const btn = document.createElement("a");
      btn.className = "btn-view-course";
      btn.textContent = "View";
      btn.href = courseLink.href;

      // taruh tombol sebelum dropdown menu
      menuCol.insertBefore(btn, menuCol.firstChild);

      console.log("✅ View button added:", courseLink.href);
    });
  }

  // run pertama kali
  injectButtons();

  // observer untuk course list yang di-load ulang
  const target = document.querySelector('[data-region="courses-view"]');
  if (target) {
    const observer = new MutationObserver(() => {
      injectButtons();
    });

    observer.observe(target, { childList: true, subtree: true });

    console.log("👀 Observer attached to courses-view");
  }
});
