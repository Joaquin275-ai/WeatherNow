# 🌦️ WeatherNow — Ejercicio en Clase
### Módulo 5 · Lección 3 · Comunicación con Servidores

---

## 📌 Contexto

El equipo de **StormLab** necesita un buscador de clima en tiempo real.
El Tech Lead ya dejó lista toda la interfaz visual: los estilos, el HTML y todas las funciones de UI están en `ui.js`. Nadie te pide que toques el DOM.

Tu trabajo está en **`app.js`** — que es donde vive la lógica que conecta la app con el mundo real.

---

## 📁 Archivos del proyecto

| Archivo | Estado | Tu rol |
|---|---|---|
| `index.html` | ✅ Listo | No tocar |
| `config.js` | ✅ Listo | No tocar |
| `ui.js` | ✅ Listo | No tocar |
| `app.js` | ⚙️ Incompleto | **Aquí trabajas** |

---

## 🎫 TICKET 1 — Completa `fetchClima(ciudad)`
**Tiempo estimado: 20 min**

La función ya existe y tiene tres cosas listas:
- La URL armada con la ciudad, la API key y las unidades
- La llamada a `mostrarCargando()` antes del fetch
- El `fetch(url)` iniciado

Lo que falta es encadenar las respuestas. Sigue este orden:

**Paso 1 — Primer `.then()`**
Recibe la `response`. Verifica si la petición fue exitosa con `response.ok`.
Si `response.ok` es `false`, lanza un error: `throw new Error("Ciudad no encontrada")`.
Si todo está bien, retorna `response.json()` para pasar los datos al siguiente `.then()`.

**Paso 2 — Segundo `.then()`**
Recibe `data` (el objeto con toda la info del clima).
Llama a `mostrarClima(data)` — esa función ya está lista en `ui.js`, solo pásale el dato.

**Paso 3 — `.catch()`**
Recibe `error`.
Llama a `mostrarError(error.message)` — también está lista en `ui.js`.

```javascript
// Así luce la estructura que tienes que completar:
function fetchClima(ciudad) {
    let url = BASE_URL + "?q=" + ciudad + "&appid=" + API_KEY + "&units=metric&lang=es";
    mostrarCargando();
    fetch(url)
        .then(function(response) {
            // TODO — verifica response.ok, lanza error si falla, retorna response.json()
        })
        .then(function(data) {
            // TODO — llama a mostrarClima con los datos
        })
        .catch(function(error) {
            // TODO — llama a mostrarError con el mensaje
        });
}
```

---

## 🎫 TICKET 2 — Conecta el formulario
**Tiempo estimado: 10 min**

El event listener del formulario ya existe pero está vacío.
Completa el bloque para que cuando el usuario haga submit:

1. Se detenga el comportamiento por defecto del formulario
2. Se lea el valor del input `#input-ciudad`
3. Si el valor no está vacío, se llame a `limpiarUI()` y luego a `fetchClima(ciudad)`

```javascript
// El listener ya está — solo completa el interior:
formulario.addEventListener("submit", function(evento) {
    // TODO — paso 1: detener el comportamiento por defecto
    // TODO — paso 2: leer el valor del input
    // TODO — paso 3: si no está vacío, limpiar y buscar
});
```

---

## 🔥 BONUS — Mejorar el manejo de errores
**Tiempo estimado: 10 min**

La app ahora distingue entre "no hay internet" y "ciudad no encontrada" usando `response.ok`. Pero hay un caso más que vale la pena cubrir: ¿qué pasa si el usuario busca una ciudad con solo espacios o deja el campo vacío?

Dentro del event listener del Ticket 2, antes de llamar a `fetchClima`, agrega una validación:
- Usa `.trim()` para limpiar espacios del valor del input
- Si después del trim el string está vacío, llama a `mostrarError("Escribe una ciudad para buscar.")` y no hagas el fetch

> 💡 **Pista:** `.trim()` es un método de strings que ya usamos antes — elimina los espacios del principio y del final. `"   ".trim() === ""` es `true`.

---

## ✅ Estado esperado al terminar

- Escribes una ciudad y aparece su temperatura, descripción, humedad y viento.
- Si escribes una ciudad que no existe, aparece el mensaje de error.
- El estado de carga aparece mientras se espera la respuesta.
- El bonus: buscar espacios vacíos muestra error sin hacer ningún fetch.
