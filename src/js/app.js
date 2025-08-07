document.addEventListener('DOMContentLoaded', function() {
  menu();

  // Obtener el modal
  let modal = document.getElementById("myModal");

  // Obtener los botones que abren el modal
  let btns = document.getElementsByClassName("openModal");

  // Obtener el elemento que cierra el modal
  let span = document.getElementsByClassName("close")[0];

  // Obtener el objeto y el enlace del PDF
  let pdfObject = document.getElementById("pdfObject");
  let pdfLink = document.getElementById("pdfLink");

  // Cuando el usuario hace clic en un botón, abre el modal con el PDF correspondiente
  for (let i = 0; i < btns.length; i++) {
    btns[i].onclick = function() {
      console.log("Botón clickeado", this);
      let pdf = this.getAttribute("data-pdf");
      pdfObject.data = pdf; //pdf
      pdfLink.href = pdf;
      modal.style.display = "block";
      document.body.style.overflow = "hidden"; // Evita el scroll
    }
  }

  // Cuando el usuario hace clic en <span> (x), cierra el modal
  span.onclick = function() {
    pdfObject.data = '';
    pdfLink.href = '';
    modal.style.display = "none";
    document.body.style.overflow = "auto"; // Permite el scroll
  }

  // Cuando el usuario hace clic fuera del modal, lo cierra
  window.onclick = function(event) {
    if (event.target == modal) {
      modal.style.display = "none";
      document.body.style.overflow = "auto"; // Permite el scroll
    }
  }
});

function menu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const header = document.querySelector('header');

  menuToggle.addEventListener('click', function () {
    navLinks.classList.toggle('active');

    // Verificar si estamos en el top de la página
    if (window.scrollY === 0) {
      header.classList.toggle('scrolled', navLinks.classList.contains('active'));
    }
  });

  window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;

    if (scrollPosition > 0) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');

      // Si el menú está activo y estamos en la parte superior de la página, mantener la clase 'scrolled'
      if (navLinks.classList.contains('active')) {
        header.classList.add('scrolled');
      }
    }
  });
}

