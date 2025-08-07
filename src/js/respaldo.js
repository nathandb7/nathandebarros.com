
const container = document.querySelector('.hero .container');
const movingText = document.getElementById('moving-text');
const overlay = document.getElementById('overlay');
let lastDirection = null;
let lastMousePosition = 0;
let timeout;

container.addEventListener('mouseover', function() {
  document.addEventListener('mousemove', moveText);
});

container.addEventListener('mouseout', function() {
  document.removeEventListener('mousemove', moveText);
  setTimeout(() => {
    movingText.style.transform = 'translateX(0)';
  }, 20);
});

function moveText(e) {
  const containerCenterX = container.getBoundingClientRect().left + container.offsetWidth / 2;
  const mouseX = e.clientX;

  // Calcular la distancia relativa del mouse respecto al centro del contenedor
  const distanceFromCenter = mouseX - containerCenterX;

  // Si el mouse está muy cerca del centro, no cambiamos de dirección
  if (Math.abs(distanceFromCenter) < 100) return;

  // Determinar la dirección del movimiento
  const direction = distanceFromCenter > 0 ? 'right' : 'left';

  // Si la dirección ha cambiado, agregar un pequeño retardo antes de aplicar el cambio de dirección
  if (lastDirection !== direction) {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      applyMovement(distanceFromCenter);
    }, 10); // Ajusta el retardo según sea necesario
  } else {
    applyMovement(distanceFromCenter);
  }

  lastDirection = direction;
  lastMousePosition = mouseX;
}

function applyMovement(distanceFromCenter) {
  // Calcular el desplazamiento del texto
  const displacement = -distanceFromCenter * 0.2; // Ajusta el factor multiplicativo según lo desees

  // Aplicar el desplazamiento al texto
  movingText.style.transform = `translateX(${displacement}px)`;
}

// Cuando quieras que el overlay aparezca
overlay.classList.add('overlay-visible');

/* particlesJS.load(@dom-id, @path-json, @callback (optional)); */
particlesJS.load('particles-js', 'assets/particles.json', function() {
  console.log('callback - particles.js config loaded');
});

function preloader() {
  let preloader = document.getElementById('preloader');
  preloader.style.display = 'none';
}
