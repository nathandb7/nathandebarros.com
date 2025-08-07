// Función para manejar la navegación
function navigateTo(url) {
    history.pushState(null, null, url);
    handleLocation();
}

// Función para manejar la ubicación actual
function handleLocation() {
    const path = window.location.pathname;
    const route = routes[path] || routes[404];
    document.getElementById('app').innerHTML = route;
}

// Definición de rutas
const routes = {
    '/': '<h1>Home</h1>',
    '/about': '<h1>About</h1>',
    '/contact': '<h1>Contact</h1>',
    404: '<h1>404 Not Found</h1>'
};

// Manejar el evento de cambio de estado del historial
window.onpopstate = handleLocation;

// Inicializar la ubicación actual
handleLocation();

// Ejemplo de enlaces
document.querySelectorAll('a').forEach(anchor => {
    anchor.onclick = function (e) {
        e.preventDefault();
        navigateTo(e.target.href);
    };
});
