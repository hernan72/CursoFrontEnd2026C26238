//cuando carga la pagina renderizo las etiquetas, antes estaban hardcoded, ahora se cargan desde 
// un JSON local  

document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.querySelector(".contenedor-etiquetas");

    // modal agregado con ayuda IA, si bien idem clase 14 LAB
    const modalOverlay = document.getElementById("modalOverlay");
    const imgModal = document.getElementById("imgModal");
    const btnCerrarModal = document.getElementById("btnCerrarModal");

    // Funciones para abrir y cerrar el modal
    function abrirModal(rutaImagen, textoAlt) {
        imgModal.src = rutaImagen;
        imgModal.alt = textoAlt || "Detalle del mundial";
        modalOverlay.classList.remove("oculto");
    }

    function cerrarModal() {
        modalOverlay.classList.add("oculto");
        imgModal.src = "";
    }

    // Eventos de cierre (botón X, clic afuera y tecla Escape)
    btnCerrarModal.addEventListener("click", cerrarModal);

    modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) {
            cerrarModal();
        }
    });

    //fin modal

    //carga de etiquetas desde un JSON local
    async function cargarMundiales() {
        const API_URL ="./mundiales.json";
        try {
            
            const respuesta = await fetch(API_URL);

            if (!respuesta.ok) {
                throw new Error(`Error HTTP: ${respuesta.status}`);
            }

            const datosMundiales = await respuesta.json();
            crearEtiquetas(datosMundiales);
        } 
        catch (error) {
            console.error("Error al cargar el archivo: "+API_URL, error);
            contenedor.innerHTML = "<p>No se pudieron cargar los datos de los mundiales.</p>";
        }
    }

    function crearEtiquetas(lista) {
        lista.forEach((mundial) => {
        
            const etiqueta = document.createElement("div");
            etiqueta.classList.add("etiqueta");

            
            const titulo = document.createElement("p");
            titulo.textContent = mundial.titulo;

            
            const imgBanner = document.createElement("img");
            imgBanner.classList.add("banner");
            imgBanner.src = mundial.banner;
            imgBanner.alt = "";

            etiqueta.appendChild(titulo);
            etiqueta.appendChild(imgBanner);

           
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

       
            const imgCampeon = document.createElement("img");
            imgCampeon.classList.add("campeon");
            imgCampeon.src = mundial.campeon.src;
            imgCampeon.alt = mundial.campeon.alt;

          
            const boton = document.createElement("button");
            boton.classList.add("boton");
            boton.type = "button";
            boton.textContent = "Zoom";

          
            boton.addEventListener("click", () => {
                abrirModal(mundial.campeon.src, mundial.campeon.alt);
            });
          
            etiqueta.append(imgCampeon, boton);
            contenedor.appendChild(etiqueta);
        });
    }

    cargarMundiales();
});
