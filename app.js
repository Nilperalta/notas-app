//Capturando los datos
const inputNota = document.getElementById('inputNota');
const btnGuardar = document.getElementById('btnGuardar');
const listNotes = document.getElementById('lista-notas');

// FUNCIÓN 1 — Cargar notas al abrir la página
const cargarNotas = () => {
    const notas = JSON.parse(localStorage.getItem('notas')) || [];

    notas.forEach(nota => {
        const li = document.createElement('li');

        const note = document.createElement('span');
        note.textContent = nota;

        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.addEventListener('click', () => {
            // 1. Eliminar del DOM
            li.remove();

            // 2. Obtener notas del localStorage
            const notasGuardadas = JSON.parse(localStorage.getItem('notas')) || [];

            // 3. Filtrar la nota eliminada
            const notasActualizadas = notasGuardadas.filter(n => n !== nota);

            // 4. Guardar el array actualizado
            localStorage.setItem('notas', JSON.stringify(notasActualizadas));
        });

        li.appendChild(note);
        li.appendChild(btnEliminar);
        listNotes.appendChild(li);
    });
}

cargarNotas();

// FUNCIÓN 2 — Guardar nueva nota
btnGuardar.addEventListener('click', () => {

    if (inputNota.value === "") {
        alert("Ingrese una nota");

    } else {

        const notas = JSON.parse(localStorage.getItem('notas')) || [];
        notas.push(inputNota.value);
        localStorage.setItem('notas', JSON.stringify(notas));

        const li = document.createElement('li');

        const note = document.createElement('span');
        note.textContent = inputNota.value;

        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.addEventListener('click', () => {
            // 1. Eliminar del DOM
            li.remove();

            // 2. Obtener notas del localStorage
            const notasGuardadas = JSON.parse(localStorage.getItem('notas')) || [];

            // 3. Filtrar la nota eliminada
            const notasActualizadas = notasGuardadas.filter(n => n !== note.textContent);

            // 4. Guardar el array actualizado
            localStorage.setItem('notas', JSON.stringify(notasActualizadas));
        });

        li.appendChild(note);
        li.appendChild(btnEliminar);
        listNotes.appendChild(li);

        inputNota.value = "";
    }
});