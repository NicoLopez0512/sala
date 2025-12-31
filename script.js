function actualizarReloj() {
    const ahora = new Date();

    const hora = ahora.toLocaleTimeString('es-CL', {
        hour: '2-digit',
        minute: '2-digit'
    });

    const fecha = ahora.toLocaleDateString('es-CL', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).toUpperCase();

    document.getElementById('time').textContent = hora;
    document.getElementById('date').textContent = fecha;
}

actualizarReloj();
setInterval(actualizarReloj, 60000);
