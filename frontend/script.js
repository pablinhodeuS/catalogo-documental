const tabla = document.getElementById("documentos");
const total = document.getElementById("total");
const estado = document.getElementById("estado-api");
const buscar = document.getElementById("buscar");
const categoria = document.getElementById("categoria");
const mensaje = document.getElementById("mensaje");

let consultaActual = 0;

async function verificarAPI() {
    try {
        const respuesta = await fetch("/health", {
            cache: "no-store"
        });

        if (!respuesta.ok) {
            throw new Error("API no disponible");
        }

        const datos = await respuesta.json();

        if (datos.status !== "ok") {
            throw new Error("Estado incorrecto");
        }

        estado.textContent = "Operativa";
        estado.className = "operativo";

    } catch (error) {
        estado.textContent = "No disponible";
        estado.className = "error";
    }
}

async function cargarDocumentos() {
    const consulta = ++consultaActual;

    try {
        const parametros = new URLSearchParams();

        if (buscar.value.trim()) {
            parametros.set("buscar", buscar.value.trim());
        }

        if (categoria.value) {
            parametros.set("categoria", categoria.value);
        }

        const respuesta = await fetch(
            "/api/documentos?" + parametros.toString(),
            { cache: "no-store" }
        );

        if (!respuesta.ok) {
            throw new Error("Error al consultar documentos");
        }

        const datos = await respuesta.json();

        if (consulta !== consultaActual) return;

        tabla.replaceChildren();
        total.textContent = datos.total;

        mensaje.textContent = datos.total === 0
            ? "No se encontraron documentos."
            : datos.total + " documentos encontrados.";

        datos.documentos.forEach(documento => {
            const fila = document.createElement("tr");

            const valores = [
                documento.codigo,
                documento.nombre,
                documento.categoria,
                documento.version
            ];

            valores.forEach(valor => {
                const celda = document.createElement("td");
                celda.textContent = valor;
                fila.appendChild(celda);
            });

            const celdaEstado = document.createElement("td");
            const etiqueta = document.createElement("span");

            etiqueta.textContent = documento.estado;
            etiqueta.className = documento.estado === "Vigente"
                ? "etiqueta vigente"
                : "etiqueta revision";

            celdaEstado.appendChild(etiqueta);
            fila.appendChild(celdaEstado);
            tabla.appendChild(fila);
        });

    } catch (error) {
        if (consulta !== consultaActual) return;

        tabla.replaceChildren();
        total.textContent = "0";
        mensaje.textContent = "Error de comunicación con la API.";
    }
}

function actualizar() {
    verificarAPI();
    cargarDocumentos();
}

buscar.addEventListener("input", cargarDocumentos);
categoria.addEventListener("change", cargarDocumentos);

document.getElementById("actualizar")
    .addEventListener("click", actualizar);

actualizar();

setInterval(verificarAPI, 30000);
