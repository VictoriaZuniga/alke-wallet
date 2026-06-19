$(document).ready(function() {
  $('#saldoActual').text(formatearDinero(obtenerSaldo()));

  $('.action-button').hover(
    function() { $(this).fadeTo(150, 0.85); },
    function() { $(this).fadeTo(150, 1); }
  );

  function redirigir(pagina, nombrePantalla) {
    $('#alert-container').html(`<div class="alert alert-info">Redirigiendo a ${nombrePantalla}...</div>`);
    setTimeout(function() {
      window.location.href = pagina;
    }, 1200);
  }

  $('#btnDepositar').click(function() {
    redirigir('deposit.html', 'depósito');
  });

  $('#btnEnviar').click(function() {
    redirigir('sendmoney.html', 'enviar dinero');
  });

  $('#btnMovimientos').click(function() {
    redirigir('transactions.html', 'últimos movimientos');
  });
});
