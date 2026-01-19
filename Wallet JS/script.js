$(document).ready(function() {
  
    $('#loginForm').on('submit', function(e) {
        e.preventDefault();
        const email = $('#email').val(); 
        const pass = $('#password').val();

        if (email === 'admin@wallet.com' && pass === '1234') {
            if (!localStorage.getItem('saldo')) localStorage.setItem('saldo', '50000');
            window.location.href = 'menu.html'; 
        } else {
            $('#alert-container').html(`
                <div class="alert alert-danger alert-dismissible fade show">
                    Error: Credenciales inválidas.
                    <button class="close" data-dismiss="alert">&times;</button>
                </div>`);
        }
    });

    $('.btn-menu').on('click', function() {
        const target = $(this).data('target');
        const nombre = $(this).text();
        alert(`Redirigiendo a ${nombre}...`);
        window.location.href = target;
    });

    if ($('#balanceAmount').length) {
        $('#balanceAmount').text(`$${localStorage.getItem('saldo')}`);
    }

    if ($('#depositForm').length) {
        let saldo = parseFloat(localStorage.getItem('saldo'));
        $('#currentBalanceMsg').text(`Saldo actual: $${saldo}`);

        $('#depositForm').on('submit', function(e) {
            e.preventDefault();
            const monto = parseFloat($('#depositAmount').val());
            saldo += monto;
            localStorage.setItem('saldo', saldo);

          
            $('#depositoLeyenda').text(`Has depositado con éxito: $${monto}`).show();
            
            $('#alert-container').html('<div class="alert alert-success">¡Saldo actualizado! Redirigiendo...</div>');

          
            setTimeout(() => { window.location.href = 'menu.html'; }, 2000);
        });
    }

    
    $('#showAddContact').on('click', () => $('#newContactForm').slideDown());
    $('#cancelContact').on('click', () => $('#newContactForm').slideUp());

  
    $('#saveContact').on('click', function() {
        const name = $('#newContactName').val();
        const cbu = $('#newContactCBU').val();
        if (name && cbu.length === 10) {
            $('#contactList').append(`<li class="list-group-item contact-item" style="cursor:pointer"><strong>${name}</strong><br><small>CBU: ${cbu}</small></li>`);
            $('#newContactForm').hide().find('input').val('');
        } else {
            alert("Complete los campos (CBU debe tener 10 dígitos)");
        }
    });

    $('#searchContact').on('keyup', function() {
        let val = $(this).val().toLowerCase();
        $('.contact-item').each(function() {
            $(this).toggle($(this).text().toLowerCase().indexOf(val) > -1);
        });
    });

    $(document).on('click', '.contact-item', function() {
        $('.contact-item').removeClass('bg-primary text-white');
        $(this).addClass('bg-primary text-white');
        $('#selectedContact').val($(this).find('strong').text());
        $('#btnEnviarDinero').fadeIn();
    });

    $('#sendForm').on('submit', function(e) {
        e.preventDefault();
        $('#confirmMsg').html('<div class="alert alert-success">¡Dinero enviado con éxito!</div>');
    });

    
    const movimientos = [
        { tipo: 'deposito', monto: 5000, fecha: '2024-05-10' },
        { tipo: 'envio', monto: 1200, fecha: '2024-05-11' },
        { tipo: 'deposito', monto: 2000, fecha: '2024-05-12' }
    ];

    function renderTrans(filtro) {
        const container = $('#transactionList');
        container.empty();
        movimientos.filter(m => filtro === 'todos' || m.tipo === filtro).forEach(m => {
            const label = m.tipo === 'deposito' ? 'Entrada' : 'Salida';
            const color = m.tipo === 'deposito' ? 'success' : 'danger';
            container.append(`<li class="list-group-item border-left border-${color}">${m.fecha} - ${label}: $${m.monto}</li>`);
        });
    }

    if ($('#transactionList').length) {
        renderTrans('todos');
        $('#filterType').on('change', function() { renderTrans($(this).val()); });
    }
});