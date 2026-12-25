// =====================================================================
// datos-prueba.js
// Aquí están los datos inventados que usa el calendario.
// Más adelante (Fase 6) estos datos vendrán de la base de datos, y los
// campos tienen los mismos nombres que las columnas de la tabla "reserva":
// recurso, fecha, franja, usuario.
// =====================================================================


// ---------- 1. EL RECURSO Y SUS FRANJAS ----------
// El calendario enseña la disponibilidad de una sola pista.
const recurso = "Pista 1";

// Franjas horarias que tiene la pista cada día.
// Si las 4 están reservadas, el día está completo.
const franjas = ["09:00-10:30", "10:30-12:00", "18:00-19:30", "19:30-21:00"];


// ---------- 2. FUNCIONES AUXILIARES PARA CREAR FECHAS ----------
// Las fechas las guardo como texto con el formato "2027-01-12" (año-mes-día).

// Pone un 0 delante si el número tiene una sola cifra: 7 -> "07"
function dosCifras(numero) {
  return String(numero).padStart(2, "0");
}

// Crea el texto "año-mes-día". El mes llega de 0 a 11 (como en Date),
// por eso se le suma 1.
function crearTextoFecha(anio, mes, dia) {
  return anio + "-" + dosCifras(mes + 1) + "-" + dosCifras(dia);
}

// Devuelve la fecha de dentro de "n" días contando desde hoy.
// Así los datos de prueba siempre quedan en el futuro, sea cuando sea.
function fechaDesdeHoy(n) {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() + n);   // Date corrige solo el cambio de mes o de año
  return crearTextoFecha(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
}


// ---------- 3. DÍAS NO DISPONIBLES (festivos y cierres) ----------
// Los fines de semana y las fechas pasadas no hace falta ponerlos aquí:
// los calcula el calendario.
const diasBloqueados = [
  { fecha: "2026-12-25", motivo: "es festivo (Navidad)" },
  { fecha: "2026-12-31", motivo: "el club está cerrado (fin de año)" },
  { fecha: "2027-01-01", motivo: "es festivo (Año Nuevo)" },
  { fecha: "2027-01-06", motivo: "es festivo (Reyes)" },
  { fecha: "2027-02-16", motivo: "el club está cerrado por mantenimiento de las pistas" },
  { fecha: "2027-02-17", motivo: "el club está cerrado por mantenimiento de las pistas" },
  { fecha: "2027-03-19", motivo: "es festivo (San José)" },
  { fecha: "2027-03-26", motivo: "es festivo (Viernes Santo)" },
  { fecha: "2028-01-06", motivo: "es festivo (Reyes)" }
];


// ---------- 4. RESERVAS DE PRUEBA ----------
// Array donde se van guardando las reservas. Cada reserva es un objeto.
const reservas = [];

// Nombres de usuario inventados.
const usuarios = ["ana", "carlos", "lucia", "marta"];

// Crea reservas para un día: "cuantas" franjas reservadas, empezando por la primera.
// Ejemplo: agregarReservas("2027-01-12", 4) -> el día 12 queda completo.
function agregarReservas(fecha, cuantas) {
  for (let i = 0; i < cuantas; i++) {
    reservas.push({
      recurso: recurso,
      fecha: fecha,
      franja: franjas[i],
      usuario: usuarios[i % usuarios.length]   // reparte los usuarios por turnos
    });
  }
}

// Fechas fijas (meses de 2027 y 2028):
agregarReservas("2027-01-12", 4);   // completo
agregarReservas("2027-01-13", 3);   // quedan pocas
agregarReservas("2027-01-14", 2);   // quedan algunas
agregarReservas("2027-01-20", 1);
agregarReservas("2027-02-02", 4);   // completo
agregarReservas("2027-02-03", 3);
agregarReservas("2027-03-02", 4);   // completo
agregarReservas("2027-03-10", 2);
agregarReservas("2028-02-01", 4);   // completo (febrero de 2028, año bisiesto)
agregarReservas("2028-02-02", 3);

// Fechas calculadas a partir de hoy (así siempre hay días con reservas próximos):
agregarReservas(fechaDesdeHoy(2), 4);    // completo
agregarReservas(fechaDesdeHoy(3), 3);
agregarReservas(fechaDesdeHoy(4), 2);
agregarReservas(fechaDesdeHoy(5), 4);    // completo
agregarReservas(fechaDesdeHoy(6), 1);
agregarReservas(fechaDesdeHoy(8), 3);
agregarReservas(fechaDesdeHoy(9), 4);    // completo
agregarReservas(fechaDesdeHoy(12), 2);
agregarReservas(fechaDesdeHoy(20), 4);   // completo
agregarReservas(fechaDesdeHoy(35), 3);   // el mes que viene
