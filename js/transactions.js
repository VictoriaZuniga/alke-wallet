function getTipoTransaccion(tipo) {
  const tipos = {
    compra: 'Compra',
    deposito: 'Depósito',
    transferencia: 'Transferencia',
    transferencia_recibida: 'Transferencia recibida'
  };

  return tipos[tipo] || 'Movimiento';
}

function mostrarUltimosMovimientos(filtro = 'todos') {
  let listaTransacciones = obtenerMovimientos();

  if (filtro !== 'todos') {
    listaTransacciones = listaTransacciones.filter(transaccion => transaccion.tipo === filtro);
  }

  $('#listaMovimientos').empty();

  if (listaTransacciones.length === 0) {
    $('#listaMovimientos').html('<li class="list-group-item">No hay movimientos para este filtro.</li>');
    return;
  }

  listaTransacciones.forEach(function(transaccion) {
    const monto = Number(transaccion.monto);
    const claseMonto = monto >= 0 ? 'text-success' : 'text-danger';
    const signo = monto >= 0 ? '+' : '-';

    $('#listaMovimientos').append(`
      <li class="list-group-item d-flex justify-content-between align-items-center">
        <span>
          <strong>${getTipoTransaccion(transaccion.tipo)}</strong><br>
          ${transaccion.detalle}<br>
          <small class="small-muted">${transaccion.fecha}</small>
        </span>
        <strong class="${claseMonto}">${signo}$${formatearDinero(Math.abs(monto))}</strong>
      </li>
    `);
  });
}

$(document).ready(function() {
  mostrarUltimosMovimientos('todos');

  $('#filtroTipo').change(function() {
    mostrarUltimosMovimientos($(this).val());
  });
});
