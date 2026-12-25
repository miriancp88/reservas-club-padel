// =====================================================================
// delegacion_eventos.js
// Gestión de los clics y del resaltado con el ratón.
//
// DELEGACIÓN DE EVENTOS: no pongo un evento en cada día (serían 30 o 31
// y además se borran y se vuelven a crear cada vez que cambio de mes).
// Pongo UN SOLO evento en la tabla. Como los eventos "suben" desde el
// elemento pulsado hasta sus padres (burbujeo), la tabla se entera de
// cualquier clic y yo miro en qué día se ha hecho.
// =====================================================================

// La tabla no se borra nunca (solo cambian sus filas), por eso el evento
// sigue funcionando después de cambiar de mes.
const tablaCalendario = document.getElementById("tabla-calendario");


// Dice si un día se puede reservar: solo si está disponible o quedan pocas franjas
function esReservable(celda) {
  return celda.dataset.estado === "disponible" || celda.dataset.estado === "pocas";
}


// ---------- CLIC ----------
tablaCalendario.addEventListener("click", function (evento) {
  // evento.target es lo que se ha pulsado (puede ser el número o el texto pequeño).
  // closest() sube desde ahí hasta encontrar la casilla del día (td.dia).
  const celda = evento.target.closest("td.dia");

  // Si no hay casilla (cabecera, hueco en blanco...), no hago nada
  if (celda === null) {
    return;
  }

  if (esReservable(celda)) {
    seleccionarDia(celda);
  } else {
    // El día no se selecciona y explico el motivo en la página
    mostrarMensaje("No se puede reservar el " + celda.dataset.larga +
                   ": " + celda.dataset.motivo + ".");
  }
});


// ---------- RATÓN ENCIMA (resaltado) ----------
// mouseover: el ratón entra en un elemento
tablaCalendario.addEventListener("mouseover", function (evento) {
  const celda = evento.target.closest("td.dia");
  if (celda === null) {
    return;
  }

  // Solo se resalta si se puede reservar y no es el día seleccionado
  if (esReservable(celda) && !celda.classList.contains("seleccionado")) {
    celda.classList.add("resaltado");
  }
});

// mouseout: el ratón sale de un elemento
tablaCalendario.addEventListener("mouseout", function (evento) {
  const celda = evento.target.closest("td.dia");
  if (celda === null) {
    return;
  }
  celda.classList.remove("resaltado");
});
