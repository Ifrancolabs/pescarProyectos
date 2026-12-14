const datosReserva = {
  paciente: {
    nombre: "Franco Gimenez",
    esVIP: true,
  },
  turno: {
    fecha: "2024-07-15",
    diaSemana: "Lunes",
    hora: "10:30",
    servicio: "Limpieza dental",
    duracionMinutos: 30,
    precioBase: 40000,
    doctor: "Dr. Juan Perez",
  },
  clinica: {
    cupoDisponible: 3,
    odontologoAtiende: true,
    agendaAbierta: true,
  },
  codigoCupon: "DESCUENTO10",
};

function calcularPorcentajeDescuento(esVIP, cupon) {
  if (esVIP) return 0.20; // 20% por ser cliente VIP
  if (cupon === "DESCUENTO10") return 0.10; // 10% por cupón promocional
  return 0;
}

function procesarReserva({ paciente, turno, clinica, codigoCupon }) {
  console.log("=== Odontología Progresar - Reserva de Turno ===");
  console.log(`Procesando reserva de turno para: ${paciente.nombre}`);
  console.log("================================================");

  // Validaciones tempranas con mensajes exactos según el fallo
  if (!clinica.agendaAbierta) {
    console.log("No se puede reservar: la agenda se encuentra cerrada.");
    return;
  }

  if (!clinica.odontologoAtiende) {
    console.log(`No se puede reservar: el ${turno.doctor} no atiende en esa fecha.`);
    return;
  }

  if (clinica.cupoDisponible <= 0) {
    console.log("No hay cupos disponibles para la fecha seleccionada.");
    return;
  }

  // Confirmación de disponibilidad
  console.log(`Turno disponible para el día: ${turno.diaSemana} ${turno.fecha}`);
  console.log(`Hora del turno: ${turno.hora}`);
  console.log(`Duración del turno: ${turno.duracionMinutos} minutos`);
  console.log(`Odontólogo que atenderá: ${turno.doctor}`);
  console.log(`Precio base del turno: $${turno.precioBase}`);

  // Cálculo de descuentos y precio final
  const porcentajeDescuento = calcularPorcentajeDescuento(paciente.esVIP, codigoCupon);
  const montoDescuento = turno.precioBase * porcentajeDescuento;
  const precioFinal = turno.precioBase - montoDescuento;

  console.log("================================================");
  console.log("Resumen de la reserva:");
  console.log(`Cliente: ${paciente.nombre}`);
  console.log(`Servicio: ${turno.servicio}`);
  console.log(`Subtotal: $${turno.precioBase}`);

  if (porcentajeDescuento > 0) {
    console.log(`Descuento aplicado (${porcentajeDescuento * 100}%): -$${montoDescuento}`);
  }

  console.log(`Total a pagar: $${precioFinal}`);
}

procesarReserva(datosReserva);



