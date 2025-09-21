document.addEventListener('DOMContentLoaded', () => {
const form = document.getElementById('formProyecto');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Evita la recarga
        const formData = new FormData(form);

        try {
            const response = await fetch('../proyectos/create.php', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.usuario) {
                // Redirigir al dashboard o página principal
                
                    window.location.href = "avances.html";

            } else {
                
                console.log(result.error || 'Ops, parece que ha ocurrido un error');
            }
        } catch (error) {
            
           console.log('Ocurrió un error de conexión');
        }
    });
});



// Simulación de almacenamiento local para proyectos
let proyectos = JSON.parse(localStorage.getItem('proyectos_ingenia')) || [];

function guardarProyectos() {
    localStorage.setItem('proyectos_ingenia', JSON.stringify(proyectos));
}

// Renderizar lista de proyectos
function renderizarProyectos() {
    const menu = document.getElementById('menu-proyectos');
    menu.innerHTML = '';
    if (proyectos.length === 0) {
        menu.innerHTML = '<p style="text-align:center;color:var(--kombu-green);opacity:0.65;margin-top:30px;">No tienes proyectos registrados.</p>';
        return;
    }
    proyectos.forEach((proyecto, idx) => {
        const div = document.createElement('div');
        div.className = 'proyecto';

        // Info
        const info = document.createElement('div');
        info.className = 'proyecto-info';
        const nombre = document.createElement('div');
        nombre.className = 'proyecto-nombre';
        nombre.textContent = proyecto.nombre;
        const desc = document.createElement('div');
        desc.className = 'proyecto-desc';
        desc.textContent = proyecto.descripcion;
        info.appendChild(nombre);
        info.appendChild(desc);

        // Acciones
        const acciones = document.createElement('div');
        acciones.className = 'proyecto-acciones';

        // Botón gestionar proyecto → redirige a menu.html
        const btnGestionar = document.createElement('button');
        btnGestionar.className = 'btn';
        btnGestionar.textContent = 'Gestionar Proyecto';
        btnGestionar.onclick = () => {
            window.location.href = 'menu.html';
        };

        acciones.appendChild(btnGestionar);

        div.appendChild(info);
        div.appendChild(acciones);

        menu.appendChild(div);
    });
}

// Mostrar modal para agregar/editar
function mostrarModal(indice = null) {
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const nombre = document.getElementById('nombre');
    const descripcion = document.getElementById('descripcion');
    const indiceProyecto = document.getElementById('indiceProyecto');

    if (indice !== null && proyectos[indice]) {
        modalTitle.textContent = 'Editar Proyecto';
        nombre.value = proyectos[indice].nombre;
        descripcion.value = proyectos[indice].descripcion;
        indiceProyecto.value = indice;
    } else {
        modalTitle.textContent = 'Agregar Proyecto';
        nombre.value = '';
        descripcion.value = '';
        indiceProyecto.value = '';
    }
    modal.style.display = 'flex';
    nombre.focus();
}

// Cerrar modal
function cerrarModal() {
    document.getElementById('modal').style.display = 'none';
}

// Guardar (agregar o editar)
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('formProyecto').onsubmit = function(e) {
        e.preventDefault();
        const nombre = document.getElementById('nombre').value.trim();
        const descripcion = document.getElementById('descripcion').value.trim();
        const indice = document.getElementById('indiceProyecto').value;
        if (nombre && descripcion) {
            if (indice === '') {
                proyectos.push({ nombre, descripcion });
            } else {
                proyectos[indice] = { nombre, descripcion };
            }
            guardarProyectos();
            renderizarProyectos();
            cerrarModal();
        }
    };

    // Eventos para abrir/cerrar modal
    document.getElementById('btnAgregar').onclick = () => mostrarModal();
    document.getElementById('cerrarModal').onclick = cerrarModal;
    window.onclick = function(event) {
        if (event.target === document.getElementById('modal')) cerrarModal();
    };

    renderizarProyectos();
});
