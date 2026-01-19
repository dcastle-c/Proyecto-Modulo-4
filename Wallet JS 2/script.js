$(document).ready(function() {
  $('#loginForm').submit(function(event) {
    event.preventDefault();
    
    
    var email = $('#username').val();
    var password = $('#password').val();

    if (email === 'admin@wallet.com' && password === '12345') {
    
      window.location.href = '../HTML/menu.html';
    } else {
    
      $('.container').prepend(`
        <div class="alert alert-danger alert-dismissible fade show" role="alert">
          <strong>Error:</strong> Credenciales inválidas.
          <button type="button" class="close" data-dismiss="alert" aria-label="Close">
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
      `);
    }
  });
});




$(document).ready(function() {
  var balance = 0;

  function updateBalance() {
    $('#balance').text(balance.toFixed(2));
  }

  $('#depositBtn').click(function() {
    var amount = parseFloat($('#amount').val());
    if (!isNaN(amount) && amount > 0) {
      balance += amount;
      updateBalance();
      $('#amount').val('');
      alert('Deposit realizado!');
    } else {
      alert('Monto invalido. Por favor ingrese un número positivo.');
    }
  });

  $('#withdrawBtn').click(function() {
    var amount = parseFloat($('#amount').val());
    if (!isNaN(amount) && amount > 0 && amount <= balance) {
      balance -= amount;
      updateBalance();
      $('#amount').val('');
      alert('Retiro exitoso!');
    } else {
      alert('Cantidad no válida. Ingrese un número válido dentro de su saldo.');
    }
  });
});

  
  