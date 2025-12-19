// Variables globales
let datos = null; // Puede ser recetas o lugares turísticos
let itemActual = 0;
let totalItems = 0;

// Elementos del DOM
const vistaCuadricula = document.getElementById('vista-cuadricula');
const vistaDetalle = document.getElementById('vista-detalle');
const tituloItem = document.getElementById('titulo-receta'); // puedes renombrar a 'titulo-item'
const imagenItem = document.getElementById('imagen-receta');
const infoDuracion = document.getElementById('info-duracion');

const listaIngredientes = document.getElementById('lista-ingredientes');
const listaProcedimiento = document.getElementById('lista-procedimiento');
const contenedorDetalle = document.getElementById('contenedor-detalle');

// Cargar los datos al iniciar
cargarDatos();

async function cargarDatos() {
    try {
        const respuesta = await fetch('resources/recetas2.json'); // tu JSON
        datos = await respuesta.json();
        iniciarApp();
    } catch (error) {
        console.error('Error cargando el JSON:', error);
        // Datos de ejemplo si hay error
        datos = {
            "Ceviche": {
                "Info": {
                    "duracion": "30min",
                    "porciones": "4 personas",
                    "dificultad": "Fácil",
                    "categoria": "Plato Principal",
                    "calorias": "280 por porción",
                    "descripcion": "El plato bandera del Perú"
                },
                "Ingredientes": ["Pescado fresco", "Limones", "Cebolla", "Ají", "Cilantro"],
                "Procedimiento": ["Cortar el pescado", "Mezclar con limón", "Agregar ingredientes"],
                "Imagen": "https://cdn0.recetasgratis.net/es/posts/7/4/1/ceviche_peruano_18147_600_square.jpg",
                "color": "#E6F7D4"
            }
        };
        iniciarApp();
    }
}

function iniciarApp() {
    totalItems = Object.keys(datos).length;
    mostrarCuadricula();
}

function mostrarCuadricula() {
    vistaCuadricula.innerHTML = '';
    const nombres = Object.keys(datos);

    nombres.forEach((nombre, indice) => {
        const item = datos[nombre];

        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta mostrar';

        const imagen = document.createElement('img');
        imagen.src = item.Imagen;
        imagen.alt = nombre;

        const contenido = document.createElement('div');
        contenido.className = 'tarjeta-contenido';

        const titulo = document.createElement('h3');
        titulo.className = 'tarjeta-titulo';
        titulo.textContent = nombre;

        const info = document.createElement('div');
        info.className = 'tarjeta-info';
        info.innerHTML = item.Info.duracion ? `⏱️ ${item.Info.duracion}` : '';

        const descripcion = document.createElement('p');
        descripcion.className = 'tarjeta-descripcion';
        descripcion.textContent = item.Info.descripcion || '';

        tarjeta.onclick = () => mostrarDetalle(indice);

        contenido.appendChild(titulo);
        contenido.appendChild(info);
        contenido.appendChild(descripcion);
        tarjeta.appendChild(imagen);
        tarjeta.appendChild(contenido);

        vistaCuadricula.appendChild(tarjeta);
    });
}

function mostrarDetalle(indice) {
    itemActual = indice;
    actualizarDetalle();

    vistaCuadricula.style.display = 'none';
    vistaDetalle.style.display = 'block';
    contenedorDetalle.classList.add('mostrar');

    window.scrollTo(0, 0);
}

function volverACuadricula() {
    vistaDetalle.style.display = 'none';
    vistaCuadricula.style.display = 'grid';
}

function itemAnterior() {
    itemActual--;
    if (itemActual < 0) itemActual = totalItems - 1;
    actualizarDetalle();
    window.scrollTo(0, 0);
}

function itemSiguiente() {
    itemActual++;
    if (itemActual >= totalItems) itemActual = 0;
    actualizarDetalle();
    window.scrollTo(0, 0);
}

function actualizarDetalle() {
    const nombres = Object.keys(datos);
    const nombre = nombres[itemActual];
    const item = datos[nombre];

    tituloItem.textContent = nombre;
    imagenItem.src = item.Imagen;
    imagenItem.alt = nombre;

    infoDuracion.innerHTML = item.Info.duracion ? `<strong>⏱️</strong> ${item.Info.duracion}` : '';
    

    // Ingredientes o actividades
    listaIngredientes.innerHTML = '';
    if (item.Ingredientes) {
        item.Ingredientes.forEach(i => {
            const li = document.createElement('li');
            li.textContent = i;
            listaIngredientes.appendChild(li);
        });
    } else if (item.Actividades) { // para lugares turísticos
        item.Actividades.forEach(i => {
            const li = document.createElement('li');
            li.textContent = i;
            listaIngredientes.appendChild(li);
        });
    }

    // Procedimiento o descripción extendida
    listaProcedimiento.innerHTML = '';
    if (item.Procedimiento) {
        item.Procedimiento.forEach(p => {
            const li = document.createElement('li');
            li.textContent = p;
            listaProcedimiento.appendChild(li);
        });
    } else {
        const li = document.createElement('li');
        li.textContent = item.Info.descripcion || '';
        listaProcedimiento.appendChild(li);
    }

    if (item.color) contenedorDetalle.style.borderLeft = `5px solid ${item.color}`;
}
