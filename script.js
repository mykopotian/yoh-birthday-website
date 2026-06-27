const notes = document.querySelectorAll(".note");

notes.forEach(note => {
    note.addEventListener("click", () => {
        note.classList.toggle("active");
    });
});

const btn = document.getElementById("hugBtn");
const overlay = document.getElementById("overlay");
const bear = document.querySelector(".bear");

if (btn && overlay && bear) {
    btn.addEventListener("click", (e) => {
        e.stopPropagation();

        // Show overlay
        overlay.classList.add("show");

        // Restart animation every click
        bear.style.animation = "none";
        bear.offsetHeight; // force reflow
        bear.style.animation = "bearHug 3s ease forwards";

        // Remove overlay after animation ends
        setTimeout(() => {
            overlay.classList.remove("show");
        }, 3000);
    });
}