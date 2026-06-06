// ============================================================
//  WeatherNow — app.js
//  M5L3 · JavaScript Bootcamp
// ============================================================
//  INSTRUCCIONES:
//  → Este es el único archivo que debes editar.
//  → config.js y ui.js ya están listos — no los toques.
//  → Las funciones mostrarCargando(), mostrarClima(),
//    mostrarError() y limpiarUI() ya existen en ui.js.
//    Solo tienes que llamarlas en el momento correcto.
// ============================================================


// ─────────────────────────────────────────────────────────────
//  🎫 TICKET 1 — Completa fetchClima(ciudad)
//
//  La URL ya está armada y mostrarCargando() ya se llama.
//  Tu trabajo: encadenar los .then() y el .catch()
//  para que los datos lleguen a pantalla.
// ─────────────────────────────────────────────────────────────

function fetchClima(ciudad) {

    let url = BASE_URL + "?q=" + encodeURIComponent(ciudad) + "&appid=" + API_KEY + "&units=metric&lang=es";

    // Avisamos que la petición está en camino — ya está lista ✅
    mostrarCargando();

    fetch(url)

        // Paso 1 — La respuesta llegó, pero aún no tenemos los datos.
        // Aquí solo sabemos si el servidor respondió bien o mal.
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Ciudad no encontrada");
            }
            return response.json();

            // TODO: si response.ok es false, la ciudad no existe.
            // Lanza un error con: throw new Error("Ciudad no encontrada")

            // TODO: si llegó bien, convierte la respuesta a JSON.
            // Pista: return response.json()
            // Ese return le pasa los datos al siguiente .then()

        })

        // Paso 2 — Los datos ya están convertidos y listos para usar.
        .then(function(data) {
            mostrarClima(data)
            // TODO: llama a mostrarClima() con los datos.
            // Esa función ya está en ui.js — solo necesita recibir data.

        })

        // Paso 3 — Si algo salió mal en cualquiera de los pasos anteriores,
        // el error llega aquí automáticamente.
        .catch(function(error) {
            mostrarError(error.message)
            // TODO: llama a mostrarError() con el mensaje del error.
            // Pista: el mensaje vive en error.message

        });
}


// ─────────────────────────────────────────────────────────────
//  🎫 TICKET 2 — Conecta el formulario
//
//  El event listener ya existe. Completa el interior
//  siguiendo los pasos indicados.
// ─────────────────────────────────────────────────────────────

let formulario = document.getElementById("form-busqueda");

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault()
    
    // TODO: detén el comportamiento por defecto del formulario.
    // Sin esto, la página se recarga al hacer submit.
    // Pista: evento.preventDefault()

    // TODO: lee el valor del input con id "input-ciudad".
    // Pista: document.getElementById(...).value

    let ciudad = document.getElementById("input-ciudad").value// TODO: guarda el valor del input en esta variable

    // TODO: si ciudad no está vacía, limpia la UI y busca el clima.
    // Pista: limpiarUI() y fetchClima(ciudad) ya están listas para usar.
    if (ciudad.trim() !== "") {
        limpiarUI()
        fetchClima(ciudad)
    } else {
        mostrarError("Escribe una ciudad para buscar.")
    }
});


// ════════════════════════════════════════════════════════════
//  🔥 BONUS — Validar input vacío
//
//  El formulario no debería hacer ningún fetch si el usuario
//  escribe solo espacios. Mejora la condición del Ticket 2:
//
//  · Usa .trim() en el valor del input antes de guardarlo
//  · Si después del trim el string sigue vacío,
//    llama a mostrarError("Escribe una ciudad para buscar.")
//    en lugar de hacer el fetch
//
//  Pista: "   ".trim() === "" → true
// ════════════════════════════════════════════════════════════
