document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.querySelector("#contenedor-contacto form");
    const nombre = document.getElementById("nombre");
    const fnac = document.getElementById("fnac");
    const email = document.getElementById("email");
    const asunto = document.getElementById("asunto");
    const mensaje = document.getElementById("mensaje");

    // Crea o muestra el mensaje en rojo justo debajo del campo
    function mostrarError(campo, texto) {
        limpiarError(campo);
        campo.classList.add("input-error");

        const cartel = document.createElement("small");
        cartel.className = "mensaje-error";
        cartel.textContent = texto;
        campo.insertAdjacentElement("afterend", cartel);
    }

    // Borra el mensaje en rojo y el borde rojo del campo
    function limpiarError(campo) {
        campo.classList.remove("input-error");
        const siguiente = campo.nextElementSibling;
        if (siguiente && siguiente.classList.contains("mensaje-error")) {
            siguiente.remove();
        }
    }

    // Borra el error apenas el usuario vuelve a escribir o cambiar el valor
    [nombre, fnac, email, asunto, mensaje].forEach((campo) => {
        campo.addEventListener("input", () => limpiarError(campo));
    });

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        let esValido = true;

        // 1. Nombre
        if (nombre.value.trim().length < 3) {
            mostrarError(nombre, "Ingresá tu nombre (mínimo 3 caracteres).");
            esValido = false;
        } else {
            limpiarError(nombre);
        }

        // 2. Fecha de nacimiento
        if (!fnac.value) {
            mostrarError(fnac, "Seleccioná tu fecha de nacimiento.");
            esValido = false;
        } else if (new Date(fnac.value) > new Date()) {
            mostrarError(fnac, "La fecha de nacimiento no puede ser futura.");
            esValido = false;
        } else {
            limpiarError(fnac);
        }

        // 3. Email
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email.value.trim())) {
            mostrarError(email, "Ingresá un email válido (ej: nombre@dominio.com).");
            esValido = false;
        } else {
            limpiarError(email);
        }

        // 4. Asunto
        if (asunto.value.trim().length < 4) {
            mostrarError(asunto, "El asunto debe tener al menos 4 caracteres.");
            esValido = false;
        } else {
            limpiarError(asunto);
        }

        // 5. Mensaje
        if (mensaje.value.trim().length < 10) {
            mostrarError(mensaje, "Escribí un mensaje de al menos 10 caracteres.");
            esValido = false;
        } else {
            limpiarError(mensaje);
        }

        // Si todo está correcto, envía el formulario a Formspree
        if (esValido) {
            formulario.submit();
        }
    });
});
