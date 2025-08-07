document.addEventListener('DOMContentLoaded', function() {
    handleNavigation();
  });
// Obtén la barra de navegación
let nav = document.querySelector("nav");

// Función para manejar la navegación
function handleNavigation() {
  // Obtén todos los enlaces de navegación
  let navLinks = document.querySelectorAll(".nav-links a");

  // Para cada enlace de navegación
  for (let i = 0; i < navLinks.length; i++) {
    // Cuando se haga clic en el enlace
    navLinks[i].addEventListener("click", function(event) {
      // Evita el comportamiento predeterminado del enlace
      event.preventDefault();

      // Obtén el valor del atributo href (el ID de la sección)
      let sectionId = this.getAttribute("href");

      // Si sectionId es '#', entonces no es una sección válida
      if (sectionId === '#') {
        return;
      }

      // Obtén la sección correspondiente
      let section = document.querySelector(sectionId);

      // Calcula la posición a la que se debe desplazar
      // (la posición de la sección menos la altura de la barra de navegación)
      let position = section.offsetTop - nav.offsetHeight - 50;

      // Desplaza la página a la posición calculada
      window.scrollTo({
        top: position,
        behavior: "smooth" // Animación de desplazamiento suave
      });
    });
  }
}