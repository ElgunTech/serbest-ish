// Daxil Ol Modal
const daxilModal = document.getElementById("daxil-modal");
document.querySelector(".daxil-ol").addEventListener("click", () => daxilModal.classList.add("aktiv"));
document.querySelector(".daxil-close").addEventListener("click", () => daxilModal.classList.remove("aktiv"));
daxilModal.addEventListener("click", (e) => { if (e.target === daxilModal) daxilModal.classList.remove("aktiv"); });

// Video Modal
const videoModal = document.getElementById("video-modal");
document.querySelector(".btn-izle").addEventListener("click", () => videoModal.classList.add("aktiv"));
document.querySelector(".modal-close").addEventListener("click", () => videoModal.classList.remove("aktiv"));
videoModal.addEventListener("click", (e) => { if (e.target === videoModal) videoModal.classList.remove("aktiv"); });
    