// script.js
document.addEventListener("DOMContentLoaded", function() {
    const elementosAnimados = document.querySelectorAll(".animado");

    function isInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    function chequearAnimacion() {
        elementosAnimados.forEach(elemento => {
            if (isInViewport(elemento)) {
                elemento.classList.add("active");
            }
        });
    }

    window.addEventListener('scroll', chequearAnimacion);
    // Comprobar si ya están en el viewport cuando carga la página
    chequearAnimacion();
});
