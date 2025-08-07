document.addEventListener('DOMContentLoaded', function () {
    // Cargar proyectos desde el archivo JSON
    fetch('../../projects.json')
        .then(response => response.json())
        .then(data => {
            console.log("Datos cargados:", data);  // Verificación de que los proyectos se están cargando
            displayProjects(data);  // Mostrar los proyectos
            createFilters(data, 'technologies', 'filter', '--Tecnología--');
            createFilters(data, 'type', 'filterType', '--Tipo--');
        })
        .catch(error => console.error("Error cargando los proyectos:", error));
    deleteFilters();
});

// Función para mostrar proyectos respetando tu diseño CSS
function displayProjects(projects) {
    const projectContainer = document.querySelector('.projects-container'); 
    projectContainer.innerHTML = '';  
    
    let projectHTML = '';
    if (projects.length > 0) {
        projects.forEach(project => {
            projectHTML = `
                <div class="project animado active">
                    <img src="${project.image}" alt="${project.title}">
                    <div class="project-info">
                        <h3>${project.title}</h3>
                        <p>${project.description}</p>
                        <div>
                            <a target="_blank" href="${project.codeLink}" class="code">Código</a>
                            <a target="_blank" href="${project.projectLink}" class="cta-button">Demo</a>
                        </div>
                    </div>
                </div>
            `;
            projectContainer.innerHTML += projectHTML;
        });
    } else {
        let projectHTML = `<div class="msg">
        <p>No hay resultados con estos filtros.</p>
        </div>`;
        projectContainer.innerHTML += projectHTML;
    }


    console.log("Proyectos mostrados:", projects);  // Verificación de que los proyectos se están mostrando
}

let activeFilters = {
    technologies: null,
    type: null
};

// Función genérica para crear filtros
function createFilters(projects, filterKey, filterContainerId, defaultOptionText) {
    const filters = new Set();
    const filterContainer = document.querySelector(`#${filterContainerId}`);
    filterContainer.innerHTML = `<option value="" disabled selected>${defaultOptionText}</option>`;

    projects.forEach(project => {
        if (Array.isArray(project[filterKey])) {
            project[filterKey].forEach(item => filters.add(item));
        } else {
            filters.add(project[filterKey]);
        }
    });

    filters.forEach(filterValue => {
        const filterOption = document.createElement('option');
        filterOption.value = filterValue;
        filterOption.textContent = filterValue;
        filterContainer.appendChild(filterOption);
    });

    // Añadir el evento 'change' al select
    filterContainer.addEventListener('change', () => {
        const selectedValue = filterContainer.value;  // Obtener el valor seleccionado
        console.log(`Filtro seleccionado para ${filterKey}:`, selectedValue);  // Verificación del filtro seleccionado
        activeFilters[filterKey] = selectedValue; // Actualizar el filtro activo
        applyFilters(projects); // Aplicar los filtros acumulativos
    });

    console.log(`Filtros creados para ${filterKey}:`, filters);  // Verificación de los filtros creados

    const clearFilterBtn = document.querySelector('.filter-clear');
    clearFilterBtn.addEventListener('click', () => {
        activeFilters = { technologies: null, type: null };
        console.log('Filtros reseteados');  // Verificación de reseteo de filtros
        displayProjects(projects);
        document.querySelectorAll('select').forEach(select => select.selectedIndex = 0);  // Resetear los selects
    });
}

// Función para aplicar los filtros acumulativos
function applyFilters(projects) {
    let filteredProjects = projects;

    console.log("Aplicando filtros...");  // Verificación de que se están aplicando los filtros

    // Filtrar por tecnología si está seleccionada
    if (activeFilters.technologies) {
        filteredProjects = filteredProjects.filter(project => 
            project.technologies.includes(activeFilters.technologies)
        );
        console.log("Filtrado por tecnologías:", activeFilters.technologies);  // Verificación del filtro de tecnología
    }

    // Filtrar por tipo si está seleccionado
    if (activeFilters.type) {
        filteredProjects = filteredProjects.filter(project => 
            project.type === activeFilters.type
        );
        console.log("Filtrado por tipo:", activeFilters.type);  // Verificación del filtro de tipo
    }

    console.log("Proyectos filtrados:", filteredProjects);  // Verificación de los proyectos filtrados
    displayProjects(filteredProjects);
}
