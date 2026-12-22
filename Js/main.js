const elementsCliquables = document.querySelectorAll(".ingredients li, .etapes li");

elementsCliquables.forEach((element) => {
    element.addEventListener("click", () => {
        element.classList.toggle("fait");
    });
});