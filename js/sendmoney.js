let contactoSeleccionado = null;

function actualizarSaldoPantalla() {
  $('#saldoActual').text(formatearDinero(obtenerSaldo()));
}

function cargarContactos(filtro = '') {
  let contactos = obtenerContactos();
  const termino = filtro.toLowerCase().trim();

  if (termino !== '') {
    contactos = contactos.filter(contacto =>
      contacto.nombre.toLowerCase().includes(termino) ||
      contacto.alias.toLowerCase().includes(termino)
    );
  }

  $('#listaContactos').empty();
  contactoSeleccionado = null;
  $('#envioBox').addClass('d-none');

  if (contactos.length === 0) {
    $('#listaContactos').html('<li class="list-group-item">No se encontraron contactos.</li>');
    return;
  }

  contactos.forEach(function(contacto) {
    $('#listaContactos').append(`
      <li class="list-group-item contact-item" data-alias="${contacto.alias}">
        <strong>${contacto.nombre}</strong><br>
        <span class="small-muted">Alias: ${contacto.alias} | Banco: ${contacto.banco}</span><br>
        <span class="small-muted">RUT: ${contacto.rut}</span>
      </li>
    `);
  });
}

function validarRUT(rut) {
  return /^\d{10,22}$/.test(rut);
}

$(document).ready(function() {
  actualizarSaldoPantalla();
  cargarContactos();

  $('#btnMostrarFormulario').click(function() {
    $('#contactoForm').slideDown(250).removeClass('d-none');
  });

  $('#btnCancelar').click(function() {
    $('#contactoForm').slideUp(250, function() {
      $('#contactoForm').addClass('d-none');
    });
  });

  $('#contactoForm').submit(function(event) {
    event.preventDefault();

    const nombre = $('#nombre').val().trim();
    const rut = $('#rut').val().trim();
    const alias = $('#alias').val().trim();
    const banco = $('#banco').val().trim();

    if (!nombre || !rut || !alias || !banco) {
      $('#alert-container').html('<div class="alert alert-warning">Debe completar todos los campos del contacto.</div>');
      return;
    }

    if (!validarRUT(rut)) {
      $('#alert-container').html('<div class="alert alert-danger">El RUT debe contener solo números o una K y tener entre 07 y 08 dígitos.</div>');
      return;
    }

    const contactos = obtenerContactos();
    contactos.push({ nombre, rut, alias, banco });
    guardarContactos(contactos);

    $('#alert-container').html('<div class="alert alert-success">Contacto agregado correctamente.</div>');
    $('#contactoForm')[0].reset();
    $('#contactoForm').slideUp(250, function() {
      $('#contactoForm').addClass('d-none');
    });
    cargarContactos();
  });

  $('#buscarForm').submit(function(event) {
    event.preventDefault();
    cargarContactos($('#buscarContacto').val());
  });

  $('#buscarContacto').on('keyup', function() {
    cargarContactos($(this).val());
  });

  $(document).on('click', '.contact-item', function() {
    $('.contact-item').removeClass('active');
    $(this).addClass('active');

    const alias = $(this).data('alias');
    contactoSeleccionado = obtenerContactos().find(contacto => contacto.alias === alias);
    $('#envioBox').removeClass('d-none').hide().fadeIn(250);
  });

  $('#btnEnviarDinero').click(function(event) {
    event.preventDefault();

    const monto = Number($('#montoEnviar').val());
    const saldoActual = obtenerSaldo();

    if (!contactoSeleccionado) {
      $('#alert-container').html('<div class="alert alert-warning">Debe seleccionar un contacto.</div>');
      return;
    }

    if (!monto || monto <= 0) {
      $('#alert-container').html('<div class="alert alert-danger">Ingrese un monto válido para enviar.</div>');
      return;
    }

    if (monto > saldoActual) {
      $('#alert-container').html('<div class="alert alert-danger">Saldo insuficiente para realizar la operación.</div>');
      return;
    }

    const nuevoSaldo = saldoActual - monto;
    guardarSaldo(nuevoSaldo);

    guardarMovimiento({
      tipo: 'transferencia',
      detalle: `Transferencia enviada a ${contactoSeleccionado.nombre}`,
      monto: -monto
    });

    actualizarSaldoPantalla();
    $('#montoEnviar').val('');
    $('#alert-container').html(`<div class="alert alert-success">El envío a ${contactoSeleccionado.nombre} se realizó con éxito.</div>`);
  });
});
