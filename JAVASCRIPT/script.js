
const input = document.getElementById('tareaInput');
const boton = document.getElementById('botonAgregar');
const lista = document.getElementById('listaTareas');


boton.addEventListener('click', function() {
    const textoTarea = input.value;
    if (textoTarea !== "") {        
        const nuevaTarea = document.createElement('li');
        nuevaTarea.textContent = textoTarea;
        nuevaTarea.onclick = function() {
            this.remove();
        };
        lista.appendChild(nuevaTarea);
        input.value = "";
    } else {
        alert("¡Escribe algo primero!");
    }
});