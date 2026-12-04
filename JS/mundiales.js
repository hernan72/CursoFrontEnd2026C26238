//cuando carga la pagina renderizo las etiquetas, antes estaban hardcoded, ahora se cargan desde 
// un JSON local  

document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.querySelector(".contenedor-etiquetas");

    // usos aync/wait
    async function cargarMundiales() {
        try {
            const API_URL ="./mundiales.json";
            const respuesta = await fetch(API_URL);

            if (!respuesta.ok) {
                throw new Error(`Error HTTP: ${respuesta.status}`);
            }

            const datosMundiales = await respuesta.json();
            crearEtiquetas(datosMundiales);
        } catch (error) {
            console.error("Error al cargar los mundiales:", error);
            contenedor.innerHTML = "<p>No se pudieron cargar los datos de los mundiales.</p>";
        }
    }

    function crearEtiquetas(lista) {
        lista.forEach((mundial) => {
            // 1. <div class="etiqueta">
            const etiqueta = document.createElement("div");
            etiqueta.classList.add("etiqueta");

            // 2. <p>Mundial XXXX</p>
            const titulo = document.createElement("p");
            titulo.textContent = mundial.titulo;

            // 3. <img class="banner" ...>
            const imgBanner = document.createElement("img");
            imgBanner.classList.add("banner");
            imgBanner.src = mundial.banner;
            imgBanner.alt = "";

            etiqueta.append(titulo, imgBanner);

            // 4. <img class="bandera"> (1 directa o dentro de un <div> si son varias)
            if (mundial.banderas.length === 1) {
                const imgBandera = document.createElement("img");
                imgBandera.classList.add("bandera");
                imgBandera.src = mundial.banderas[0].src;
                imgBandera.alt = mundial.banderas[0].alt;
                etiqueta.appendChild(imgBandera);
            } else {
                const divBanderas = document.createElement("div");
                mundial.banderas.forEach((b) => {
                    const imgBandera = document.createElement("img");
                    imgBandera.classList.add("bandera");
                    imgBandera.src = b.src;
                    imgBandera.alt = b.alt;
                    divBanderas.appendChild(imgBandera);
                });
                etiqueta.appendChild(divBanderas);
            }

            // 5. <img class="campeon" ...>
            const imgCampeon = document.createElement("img");
            imgCampeon.classList.add("campeon");
            imgCampeon.src = mundial.campeon.src;
            imgCampeon.alt = mundial.campeon.alt;

            // 6. <button class="boton" type="button">Ver más...</button>
            const boton = document.createElement("button");
            boton.classList.add("boton");
            boton.type = "button";
            boton.textContent = "Ver más...";

            // Evento click para cada botón
            boton.addEventListener("click", () => {
                console.log(`Clic en ${mundial.titulo}`);
                // Acá podés abrir un modal, redirigir o mostrar más info
            });

            // 7. Insertar campeón, botón y agregar la etiqueta al contenedor
            etiqueta.append(imgCampeon, boton);
            contenedor.appendChild(etiqueta);
        });
    }

    cargarMundiales();
});
