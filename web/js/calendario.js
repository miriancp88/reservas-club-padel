// =====================================================================
// calendario.js
// Dibuja el calendario de un mes, calcula el estado de cada día y
// permite cambiar de mes. Usa los datos de datos-prueba.js.
// Los clics y el resaltado con el ratón están en delegacion_eventos.js.
// =====================================================================


// ---------- 1. VARIABLES ----------

// Nombres de los meses. La posición 0 es enero y la 11 diciembre,
// igual que devuelve getMonth().
const nombresMeses = ["enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

// Fecha de hoy (const: estos valores no cambian mientras la página está abierta)
const hoy = new Date();
const anioActual = hoy.getFullYear();
const mesActual = hoy.getMonth();     // de 0 a 11
const diaActual = hoy.getDate();      // de 1 a 31

// Años que se pueden elegir en el desplegable
const primerAnio = anioActual - 1;
const ultimoAnio = anioActual + 4;

// Mes y año que se están viendo (let: cambian al usar las flechas)
let anioMostrado = anioActual;
let mesMostrado = mesActual;

// Día seleccionado, como texto "2027-01-12". Vacío = ninguno.
let fechaSeleccionada = "";

// Elementos de la página que voy a usar
const selectAnio = document.getElementById("select-anio");
const selectMes = document.getElementById("select-mes");
const botonAnterior = document.getElementById("boton-anterior");
const botonSiguiente = document.getElementById("boton-siguiente");
const tituloMes = document.getElementById("titulo-mes");
const cuerpoCalendario = document.getElementById("cuerpo-calendario");
const cajaMensaje = document.getElementById("mensaje");
const cajaDetalle = document.getElementById("detalle-dia");


// ---------- 2. CALCULAR EL ESTADO DE UN DÍA ----------

// Devuelve las reservas que hay en una fecha (array)
function buscarReservasDelDia(textoFecha) {
  const resultado = [];
  for (let i = 0; i < reservas.length; i++) {
    if (reservas[i].fecha === textoFecha) {
      resultado.push(reservas[i]);
    }
  }
  return resultado;
}

// Devuelve la reserva de una fecha y una franja, o null si está libre
function buscarReserva(textoFecha, franja) {
  for (let i = 0; i < reservas.length; i++) {
    if (reservas[i].fecha === textoFecha && reservas[i].franja === franja) {
      return reservas[i];
    }
  }
  return null;
}

// Devuelve el motivo de bloqueo de una fecha, o "" si no está bloqueada
function buscarBloqueo(textoFecha) {
  for (let i = 0; i < diasBloqueados.length; i++) {
    if (diasBloqueados[i].fecha === textoFecha) {
      return diasBloqueados[i].motivo;
    }
  }
  return "";
}

// Calcula el estado de un día. Devuelve un objeto con:
//   estado: "disponible", "pocas", "completo" o "no-disponible"
//   texto:  lo que se ve dentro de la casilla
//   motivo: por qué no se puede reservar (solo si no se puede)
function calcularEstado(anio, mes, dia) {
  const textoFecha = crearTextoFecha(anio, mes, dia);
  const fecha = new Date(anio, mes, dia);
  const hoySinHora = new Date(anioActual, mesActual, diaActual);

  // 1) Fecha pasada
  if (fecha < hoySinHora) {
    return { estado: "no-disponible", texto: "✕", motivo: "es una fecha pasada" };
  }

  // 2) Fin de semana (getDay: 0 = domingo, 6 = sábado)
  const diaSemana = fecha.getDay();
  if (diaSemana === 0 || diaSemana === 6) {
    return { estado: "no-disponible", texto: "✕", motivo: "es fin de semana" };
  }

  // 3) Festivo o cierre
  const motivoBloqueo = buscarBloqueo(textoFecha);
  if (motivoBloqueo !== "") {
    return { estado: "no-disponible", texto: "✕", motivo: motivoBloqueo };
  }

  // 4) Según las franjas que queden libres
  const ocupadas = buscarReservasDelDia(textoFecha).length;
  const libres = franjas.length - ocupadas;

  if (libres === 0) {
    return { estado: "completo", texto: "Lleno", motivo: "todas las franjas están reservadas" };
  }
  if (libres === 1) {
    return { estado: "pocas", texto: "Pocas", motivo: "" };
  }
  return { estado: "disponible", texto: "Libre", motivo: "" };
}


// ---------- 3. DIBUJAR EL CALENDARIO ----------

// Devuelve la fecha escrita así: "07 de enero de 2027"
function crearFechaLarga(anio, mes, dia) {
  return dosCifras(dia) + " de " + nombresMeses[mes] + " de " + anio;
}

// Crea la casilla (td) de un día
function crearCelda(dia) {
  const textoFecha = crearTextoFecha(anioMostrado, mesMostrado, dia);
  const larga = crearFechaLarga(anioMostrado, mesMostrado, dia);
  const resultado = calcularEstado(anioMostrado, mesMostrado, dia);

  const celda = document.createElement("td");

  // El estado se aplica con una clase CSS (disponible, pocas, completo...)
  celda.className = "dia " + resultado.estado;

  // Guardo datos en la casilla con data-* para leerlos después al hacer clic
  celda.dataset.fecha = textoFecha;
  celda.dataset.larga = larga;
  celda.dataset.estado = resultado.estado;
  celda.dataset.motivo = resultado.motivo;

  // Número del día + texto breve del estado (así no depende solo del color)
  celda.innerHTML = '<span class="numero">' + dia + '</span>' +
                    '<small class="texto-estado">' + resultado.texto + '</small>';

  // Texto para lectores de pantalla y para el ratón
  let descripcion = larga + ": " + resultado.estado.replace("-", " ");
  celda.title = descripcion;
  celda.setAttribute("aria-label", descripcion);

  // Marcar el día de hoy
  if (anioMostrado === anioActual && mesMostrado === mesActual && dia === diaActual) {
    celda.classList.add("hoy");
  }

  // Si este día era el seleccionado, lo vuelvo a marcar
  if (textoFecha === fechaSeleccionada) {
    celda.classList.add("seleccionado");
  }

  return celda;
}

// Crea una casilla vacía (para los huecos antes del día 1 y después del último)
function crearCeldaVacia() {
  return document.createElement("td");
}

// Dibuja el mes que indican anioMostrado y mesMostrado
function dibujarCalendario() {
  // Primera fila: mes y año
  tituloMes.textContent = nombresMeses[mesMostrado] + " " + anioMostrado;

  // Borro las filas del mes anterior
  cuerpoCalendario.innerHTML = "";

  // getDay() da 0 para domingo, 1 para lunes... Yo empiezo en lunes,
  // así que lo paso a: lunes = 0, martes = 1, ... domingo = 6
  const diaSemanaDelUno = new Date(anioMostrado, mesMostrado, 1).getDay();
  const huecos = (diaSemanaDelUno + 6) % 7;

  // Último día del mes: el día 0 del mes siguiente es el último de este
  const diasDelMes = new Date(anioMostrado, mesMostrado + 1, 0).getDate();

  let fila = document.createElement("tr");

  // Huecos en blanco antes del día 1
  for (let i = 0; i < huecos; i++) {
    fila.appendChild(crearCeldaVacia());
  }

  // Los días del mes
  for (let dia = 1; dia <= diasDelMes; dia++) {
    fila.appendChild(crearCelda(dia));

    // Cuando la fila tiene 7 casillas, la guardo y empiezo otra
    if (fila.children.length === 7) {
      cuerpoCalendario.appendChild(fila);
      fila = document.createElement("tr");
    }
  }

  // Si la última fila quedó a medias, la completo con huecos
  if (fila.children.length > 0) {
    while (fila.children.length < 7) {
      fila.appendChild(crearCeldaVacia());
    }
    cuerpoCalendario.appendChild(fila);
  }
}


// ---------- 4. NAVEGACIÓN ENTRE MESES ----------

// Rellena los desplegables de año y de mes
function prepararDesplegables() {
  for (let anio = primerAnio; anio <= ultimoAnio; anio++) {
    selectAnio.innerHTML += '<option value="' + anio + '">' + anio + '</option>';
  }
  for (let mes = 0; mes < 12; mes++) {
    selectMes.innerHTML += '<option value="' + mes + '">' + nombresMeses[mes] + '</option>';
  }
}

// Pone los desplegables con el mes y el año que se están viendo
function actualizarDesplegables() {
  selectAnio.value = anioMostrado;
  selectMes.value = mesMostrado;
}

// Redibuja todo después de cambiar de mes
function cambiarMes() {
  actualizarDesplegables();
  ocultarMensaje();
  dibujarCalendario();
}

// Flecha izquierda: mes anterior
botonAnterior.addEventListener("click", function () {
  if (anioMostrado === primerAnio && mesMostrado === 0) {
    return;   // no hay años anteriores en el desplegable
  }
  mesMostrado = mesMostrado - 1;
  if (mesMostrado < 0) {        // de enero se pasa a diciembre del año anterior
    mesMostrado = 11;
    anioMostrado = anioMostrado - 1;
  }
  cambiarMes();
});

// Flecha derecha: mes siguiente
botonSiguiente.addEventListener("click", function () {
  if (anioMostrado === ultimoAnio && mesMostrado === 11) {
    return;   // no hay más años en el desplegable
  }
  mesMostrado = mesMostrado + 1;
  if (mesMostrado > 11) {       // de diciembre se pasa a enero del año siguiente
    mesMostrado = 0;
    anioMostrado = anioMostrado + 1;
  }
  cambiarMes();
});

// Desplegables: al elegir otro mes o año se redibuja
selectMes.addEventListener("change", function () {
  mesMostrado = Number(selectMes.value);   // el value es texto, lo paso a número
  cambiarMes();
});
selectAnio.addEventListener("change", function () {
  anioMostrado = Number(selectAnio.value);
  cambiarMes();
});


// ---------- 5. SELECCIONAR UN DÍA Y MOSTRAR MENSAJES ----------
// (estas funciones las llama delegacion_eventos.js)

// Muestra un aviso dentro de la página (no uso alert)
function mostrarMensaje(texto) {
  cajaMensaje.textContent = texto;
  cajaMensaje.classList.remove("d-none");   // d-none de Bootstrap oculta el elemento
}

function ocultarMensaje() {
  cajaMensaje.classList.add("d-none");
}

// Escribe las franjas del día: cuáles están libres y cuáles reservadas
function mostrarDetalle(textoFecha, larga) {
  let html = '<h3 class="h5">Franjas del ' + larga + '</h3>';
  html += '<ul class="list-group">';

  for (let i = 0; i < franjas.length; i++) {
    const reserva = buscarReserva(textoFecha, franjas[i]);

    if (reserva === null) {
      html += '<li class="list-group-item d-flex justify-content-between">' +
              franjas[i] +
              '<span class="badge rounded-pill estado disponible">Libre</span></li>';
    } else {
      html += '<li class="list-group-item d-flex justify-content-between">' +
              franjas[i] +
              '<span class="badge rounded-pill estado completo">Reservada por ' +
              reserva.usuario + '</span></li>';
    }
  }

  html += '</ul>';
  cajaDetalle.innerHTML = html;
}

// Selecciona una casilla del calendario
function seleccionarDia(celda) {
  // Quito la selección del día anterior
  const anterior = document.querySelector("#tabla-calendario td.seleccionado");
  if (anterior !== null) {
    anterior.classList.remove("seleccionado");
  }

  // Marco el nuevo día
  celda.classList.remove("resaltado");
  celda.classList.add("seleccionado");
  fechaSeleccionada = celda.dataset.fecha;

  ocultarMensaje();

  // Mensaje por consola
  console.log("Día seleccionado: " + celda.dataset.larga);

  // Relleno el campo fecha del formulario (los input date usan "año-mes-día")
  document.getElementById("fecha").value = fechaSeleccionada;

  // Enseño las franjas de ese día
  mostrarDetalle(fechaSeleccionada, celda.dataset.larga);
}


// ---------- 6. ARRANQUE ----------
// Esto se ejecuta al cargar la página
prepararDesplegables();
actualizarDesplegables();
dibujarCalendario();
