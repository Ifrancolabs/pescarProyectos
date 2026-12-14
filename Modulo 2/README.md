# 🦷 Sistema de Reserva de Turnos - Odontología Progresar

Este proyecto es un ejercicio práctico desarrollado en **JavaScript** para el curso de programación de **Fundación Pescar**. Simula la lógica de negocio detrás de la gestión, validación y facturación de turnos para una clínica odontológica.

---

## 📋 Descripción del Proyecto

El script evalúa una solicitud de reserva de turno médico verificando primero la disponibilidad operativa de la clínica (agenda, asistencia del profesional y cupos) mediante validaciones tempranas (*Early Return*). Si la reserva es viable, calcula los descuentos aplicables según el perfil del paciente o códigos promocionales y emite un resumen detallado por consola.

---

## 🚀 Conceptos Técnicos Aplicados

Durante el desarrollo de este bloque de código se pusieron en práctica los siguientes fundamentos de JavaScript:

* **Objetos Anidados:** Estructuración de datos complejos (`datosReserva`) agrupando información lógica en sub-objetos (`paciente`, `turno`, `clinica`).
* **Desestructuración de Objetos (*Destructuring*):** Extracción limpia de propiedades directamente en los parámetros de la función `procesarReserva({ paciente, turno, clinica, codigoCupon })`.
* **Patrón *Early Return* (Retorno Temprano):** Validación de condiciones de error al inicio de la función para evitar anidamientos innecesarios de `if/else` y mejorar la legibilidad del código.
* **Modularización y Funciones Puras:** Separación de responsabilidades delegando el cálculo de beneficios a la función auxiliar `calcularPorcentajeDescuento()`.
* **Template Literals:** Interpolación de variables y expresiones dentro de cadenas de texto para formatear los mensajes de salida en consola.

---

## ⚙️ Lógica de Negocio y Reglas

1. **Validaciones de Disponibilidad (en orden de prioridad):**
   * La agenda de la clínica debe estar abierta (`agendaAbierta: true`).
   * El odontólogo asignado debe atender en la fecha solicitada (`odontologoAtiende: true`).
   * Debe existir al menos un lugar libre (`cupoDisponible > 0`).

2. **Sistema de Descuentos (No acumulables):**
   * **Cliente VIP (`esVIP: true`):** Aplica un **20%** de descuento sobre el precio base (tiene prioridad sobre los cupones).
   * **Cupón Promocional (`"DESCUENTO10"`):** Aplica un **10%** de descuento si el paciente no es VIP.
   * **Sin beneficios:** Se cobra el 100% del `precioBase`.

---

## 💻 Cómo ejecutar el código

Para probar este script en tu entorno local, asegúrate de tener instalado [Node.js](https://nodejs.org/).

1. Guarda el código en un archivo llamado `reserva.js`.
2. Abre tu terminal en la carpeta donde guardaste el archivo.
3. Ejecuta el siguiente comando:

```bash
node reserva.js
```

*(Alternativamente, puedes copiar y pegar el código directamente en la consola de herramientas de desarrollador de tu navegador web).*

---

## 🖥️ Ejemplo de Salida en Consola

Con los datos de prueba actuales (`Franco Gimenez`, cliente VIP), la ejecución arroja el siguiente resultado:

```text
=== Odontología Progresar - Reserva de Turno ===
Procesando reserva de turno para: Franco Gimenez
================================================
Turno disponible para el día: Lunes 2024-07-15
Hora del turno: 10:30
Duración del turno: 30 minutos
Odontólogo que atenderá: Dr. Juan Perez
Precio base del turno: $40000
================================================
Resumen de la reserva:
Cliente: Franco Gimenez
Servicio: Limpieza dental
Subtotal: $40000
Descuento aplicado (20%): -$8000
Total a pagar: $32000
```

---

## 🎓 Créditos
Desarrollado como parte de la formación técnica en **Fundación Pescar**.