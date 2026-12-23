const nutChuyen = document.getElementById("nut-chuyen");

nutChuyen.addEventListener("click", () => {
    const dangToi = document.body.classList.toggle("toi");
    nutChuyen.setAttribute("aria-pressed", String(dangToi));
});
