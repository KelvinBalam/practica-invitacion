// Inicializa la librería AOS para animar las secciones cuando haces scroll
AOS.init({
    duration: 800, // Duración de cada animación en milisegundos
    once: true     // La animación ocurre solo la primera vez que bajas
});

// Referencias a los elementos del DOM para controlar bienvenida y música
const pantallaBienvenida = document.getElementById('pantallaBienvenida'); // Overlay inicial
const btnAbrir = document.getElementById('btnAbrir'); // Botón "Abrir Invitación"
const btnMusica = document.getElementById('btnMusica'); // Botón flotante de música
const btnPlayCard = document.getElementById('btnPlayCard'); // Botón play del reproductor
const ondasAudio = document.getElementById('ondasAudio'); // Barritas de audio animadas
const audio = document.getElementById('musicaFondo'); // Será null si no has descomentado el <audio>

// Variable booleana para simular encendido/apagado aunque no tengas MP3 todavía
let reproduciendo = false;

// Función central para activar o pausar el estado de música
function alternarMusica() {
    reproduciendo = !reproduciendo; // Invierte el estado (true <-> false)

    if (reproduciendo) {
        // Si está reproduciendo: activa animaciones visuales y reproduce si existe el <audio>
        ondasAudio.classList.add('activas');
        btnMusica.classList.add('girando');
        btnPlayCard.textContent = '❚❚'; // Cambia el ícono a pausa
        if (audio) audio.play().catch(err => console.log('Audio bloqueado:', err));
    } else {
        // Si está en pausa: detiene animaciones y pausa el <audio>
        ondasAudio.classList.remove('activas');
        btnMusica.classList.remove('girando');
        btnPlayCard.textContent = '▶'; // Cambia el ícono a play
        if (audio) audio.pause();
    }
}

// Evento clic en "Abrir Invitación"
btnAbrir.addEventListener('click', () => {
    pantallaBienvenida.classList.add('cerrada'); // Desvanece la pantalla inicial
    btnMusica.classList.remove('oculto'); // Muestra el botón flotante de música
    if (!reproduciendo) alternarMusica(); // Inicia la música/animación automáticamente
});

// Permite pausar o reanudar desde cualquiera de los dos botones
btnMusica.addEventListener('click', alternarMusica);
btnPlayCard.addEventListener('click', alternarMusica);

// Configuración del carrusel interactivo con Swiper.js
const swiper = new Swiper('.mi-carrusel', {
    slidesPerView: 1.2, // Muestra 1 foto completa y un pedacito de la siguiente (efecto peek)
    spaceBetween: 14, // Espacio entre cada foto
    centeredSlides: false, // Alinea al inicio
    pagination: {
        el: '.swiper-pagination', // Usa el div de puntitos
        clickable: true // Permite tocar los puntos para cambiar de foto
    }
});

// Fecha objetivo de la cuenta regresiva (30 de Enero de 2027 a las 18:30)
const fechaEvento = new Date('2027-01-30T18:30:00').getTime();

// Función que actualiza los números cada segundo
function actualizarContador() {
    const ahora = new Date().getTime(); // Hora actual en milisegundos
    const diferencia = fechaEvento - ahora; // Tiempo restante

    // Si la fecha ya pasó, deja todo en ceros
    if (diferencia <= 0) {
        document.getElementById('dias').textContent = '00';
        document.getElementById('horas').textContent = '00';
        document.getElementById('minutos').textContent = '00';
        document.getElementById('segundos').textContent = '00';
        return;
    }

    // Cálculo matemático de días, horas, minutos y segundos
    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    // Muestra siempre 2 dígitos (ej. 05 en lugar de 5)
    document.getElementById('dias').textContent = String(dias).padStart(2, '0');
    document.getElementById('horas').textContent = String(horas).padStart(2, '0');
    document.getElementById('minutos').textContent = String(minutos).padStart(2, '0');
    document.getElementById('segundos').textContent = String(segundos).padStart(2, '0');
}

// Ejecuta inmediatamente al cargar y repite cada 1000 ms (1 segundo)
actualizarContador();
setInterval(actualizarContador, 1000);