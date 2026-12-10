
  document.addEventListener("DOMContentLoaded", () => {
    const elementoFecha = document.getElementById("fecha-visita");
   

    const ultimaVisita = localStorage.getItem("ultimaConexion")||"";
    const ahora = new Date();
    const fechaFormateada = ahora.toLocaleString("es-AR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
    localStorage.setItem("ultimaConexion", fechaFormateada);

   
    if (ultimaVisita) {
      elementoFecha.textContent = ultimaVisita;
    } else {
      elementoFecha.textContent = "Primera visita";
    }

   

   
  });
