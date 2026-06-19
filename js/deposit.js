$(document).ready(function() {
  $('#saldoActual').text(formatearDinero(obtenerSaldo()));

  $('#depositForm').submit(function(event) {
    event.preventDefault();

    const monto = Number($('#monto').val());

    if (!monto || monto <= 0) {
      $('#alert-container').html('<div class="alert alert-danger">Ingrese un monto válido mayor que cero.</div>');
      return;
    }

    const saldoActual = obtenerSaldo();
    const nuevoSaldo = saldoActual + monto;
    guardarSaldo(nuevoSaldo);

    guardarMovimiento({
      tipo: 'deposito',
      detalle: 'Depósito realizado',
      monto: monto
    });

    $('#saldoActual').text(formatearDinero(nuevoSaldo));
    $('#leyendaDeposito').text(`Monto depositado: $${formatearDinero(monto)}`);
    $('#alert-container').html(`<div class="alert alert-success">Depósito realizado con éxito. Nuevo saldo: $${formatearDinero(nuevoSaldo)}.</div>`);

    setTimeout(function() {
      window.location.href = 'menu.html';
    }, 2000);
  });
});
