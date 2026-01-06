/**
 * ==========================================================
 * My Courses - Inject "View Course →" link (absolute bottom right)
 * File: javascript/course-view-course.js
 * ==========================================================
 */

document.addEventListener("DOMContentLoaded", function () {

    if (!document.body.classList.contains("pagelayout-mycourses")) return;

    const coursesView = document.querySelector('[data-region="courses-view"][data-display="card"]');
    if (!coursesView) return;

    function injectViewCourseLinks() {
        const cards = coursesView.querySelectorAll(".course-card");

        cards.forEach(card => {

            // ✅ jangan dobel
            if (card.querySelector(".course-view-link")) return;

            // ✅ ambil link utama course (biasanya anchor pertama)
            const mainLink = card.querySelector("a[href]");
            if (!mainLink) return;

            const href = mainLink.getAttribute("href");
            if (!href) return;

            // ✅ buat link View Course
            const viewLink = document.createElement("a");
            viewLink.className = "course-view-link";
            viewLink.href = href;
            viewLink.innerText = "View Course";

            // ✅ append ke course-card (bukan ke info container)
            card.appendChild(viewLink);
        });
    }

    injectViewCourseLinks();

    // ✅ observer untuk rerender (sort/search)
    const observer = new MutationObserver(() => injectViewCourseLinks());
    observer.observe(coursesView, { childList: true, subtree: true });

});
