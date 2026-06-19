$(document).ready(function() {
  $('#loginForm').submit(function(event) {
    event.preventDefault();

    const email = $('#email').val().trim();
    const password = $('#password').val().trim();

    if (email === '' || password === '') {
      $('#alert-container').html('<div class="alert alert-warning">Debe completar todos los campos.</div>');
      return;
    }

    if (email === 'usuario@mail.com' && password === '1234') {
      localStorage.setItem('sesionActiva', 'true');
      $('#alert-container').html('<div class="alert alert-success">Inicio de sesión exitoso. Redirigiendo al menú principal...</div>');

      setTimeout(function() {
        window.location.href = 'menu.html';
      }, 1500);
    } else {
      $('#alert-container').html('<div class="alert alert-danger">Credenciales incorrectas. Intente nuevamente.</div>');
    }
  });
});
