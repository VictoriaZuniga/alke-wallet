function iniciarDatosBase() {
  if (!localStorage.getItem('saldo')) {
    localStorage.setItem('saldo', '150000');
  }

  if (!localStorage.getItem('contactos')) {
    const contactosIniciales = [
      {
        nombre: 'Ana Pérez',
        rut: '18795684-9',
        alias: 'ana.perez',
        banco: 'Banco Estado'
      },
      {
        nombre: 'Carlos Gómez',
        rut: '17958458-9',
        alias: 'carlos.gomez',
        banco: 'Banco Scotiabank'
      }
    ];
    localStorage.setItem('contactos', JSON.stringify(contactosIniciales));
  }

  if (!localStorage.getItem('movimientos')) {
    const movimientosIniciales = [
      {
        tipo: 'deposito',
        detalle: 'Depósito inicial',
        monto: 150000,
        fecha: obtenerFechaActual()
      },
      {
        tipo: 'compra',
        detalle: 'Compra online simulada',
        monto: -20000,
        fecha: obtenerFechaActual()
      },
      {
        tipo: 'transferencia_recibida',
        detalle: 'Transferencia recibida simulada',
        monto: 30000,
        fecha: obtenerFechaActual()
      }
    ];
    localStorage.setItem('movimientos', JSON.stringify(movimientosIniciales));
  }
}

function obtenerSaldo() {
  return Number(localStorage.getItem('saldo')) || 0;
}

function guardarSaldo(nuevoSaldo) {
  localStorage.setItem('saldo', String(nuevoSaldo));
}

function obtenerMovimientos() {
  return JSON.parse(localStorage.getItem('movimientos')) || [];
}

function guardarMovimiento(movimiento) {
  const movimientos = obtenerMovimientos();
  movimientos.unshift({
    ...movimiento,
    fecha: obtenerFechaActual()
  });
  localStorage.setItem('movimientos', JSON.stringify(movimientos));
}

function obtenerContactos() {
  return JSON.parse(localStorage.getItem('contactos')) || [];
}

function guardarContactos(contactos) {
  localStorage.setItem('contactos', JSON.stringify(contactos));
}

function formatearDinero(valor) {
  return Number(valor).toLocaleString('es-CL');
}

function obtenerFechaActual() {
  return new Date().toLocaleString('es-CL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

$(document).ready(function() {
  iniciarDatosBase();
});
