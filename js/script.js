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

// ==========================================
// AUDIO REAL EN MP3 CON FADE-IN SUAVE
// ==========================================

const audio = document.getElementById('musicaFondo'); // Referencia al elemento <audio>
let reproduciendo = false;                           // Estado actual del reproductor
let intervaloFade = null;                            // Guarda el temporizador del volumen

// Función que sube el volumen gradualmente de 0 a 0.6
function fadeInAudio() {
    clearInterval(intervaloFade); // Limpia cualquier fade anterior
    audio.volume = 0;             // Empieza en silencio
    audio.play().catch(err => console.log('Autoplay bloqueado:', err)); // Inicia reproducción

    let vol = 0;
    intervaloFade = setInterval(() => {
        if (vol < 0.6) {
            vol += 0.05;                           // Sube 5% cada 150ms
            audio.volume = Math.min(vol, 0.6);     // Tope máximo en 60% de volumen
        } else {
            clearInterval(intervaloFade);          // Detiene el intervalo al llegar al tope
        }
    }, 150);
}

// Función central para reproducir o pausar y sincronizar animaciones
function alternarMusica() {
    if (!reproduciendo) {
        reproduciendo = true;
        ondasAudio.classList.add('activas');     // Anima las barritas de sonido
        btnMusica.classList.add('girando');      // Gira el botón flotante
        btnPlayCard.textContent = '❚❚';          // Cambia el ícono a pausa
        fadeInAudio();                           // Inicia el audio con fade-in
    } else {
        reproduciendo = false;
        clearInterval(intervaloFade);            // Detiene el fade si estaba subiendo
        ondasAudio.classList.remove('activas');  // Detiene las barritas
        btnMusica.classList.remove('girando');   // Detiene el giro del botón flotante
        btnPlayCard.textContent = '▶';           // Cambia el ícono a play
        audio.pause();                           // Pausa la canción
    }
}

// Evento clic en "Abrir Invitación" (desbloquea el audio en celulares)
btnAbrir.addEventListener('click', () => {
    pantallaBienvenida.classList.add('cerrada'); // Desvanece la portada
    btnMusica.classList.remove('oculto');        // Muestra el botón flotante
    if (!reproduciendo) alternarMusica();        // Arranca la canción automáticamente
});

// Permite controlar la música desde el botón flotante o desde la tarjeta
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

// ==========================================
// EFECTO: DESTELLOS DORADOS FLOTANDO
// ==========================================

// Obtiene el elemento <canvas> del HTML
const canvas = document.getElementById('canvasDestellos');
// Obtiene el contexto 2D para poder dibujar círculos y brillos
const ctx = canvas.getContext('2d');

// Función para ajustar el tamaño del canvas al tamaño real de la ventana
function ajustarCanvas() {
    canvas.width = window.innerWidth;   // Igual al ancho de la pantalla
    canvas.height = window.innerHeight; // Igual al alto de la pantalla
}

// Ajusta el tamaño al cargar la página
ajustarCanvas();
// Vuelve a ajustar si el usuario gira el celular o cambia el tamaño de la ventana
window.addEventListener('resize', ajustarCanvas);

// Arreglo donde guardaremos todos los destellos
const destellos = [];
// Cantidad total de partículas (puedes bajar a 25 si quieres algo más sutil)
const cantidadDestellos = 45;

// Crea cada destello con posición, tamaño, velocidad y opacidad aleatoria
for (let i = 0; i < cantidadDestellos; i++) {
    destellos.push({
        x: Math.random() * canvas.width,       // Posición horizontal aleatoria
        y: Math.random() * canvas.height,      // Posición vertical aleatoria
        radio: Math.random() * 2.2 + 0.8,      // Tamaño entre 0.8px y 3px
        velocidadY: Math.random() * 0.4 + 0.15,// Velocidad suave hacia arriba
        velocidadX: (Math.random() - 0.5) * 0.3,// Ligero vaivén hacia los lados
        opacidad: Math.random(),               // Nivel inicial de transparencia
        parpadeo: Math.random() * 0.015 + 0.005// Qué tan rápido brilla y se atenúa
    });
}

// Función principal que dibuja y actualiza cada fotograma
function animarDestellos() {
    // Limpia el dibujo del fotograma anterior
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Recorre cada destello para actualizarlo y dibujarlo
    for (let i = 0; i < destellos.length; i++) {
        const d = destellos[i]; // Referencia corta al destello actual

        // Mueve el destello lentamente hacia arriba y ligeramente a los lados
        d.y -= d.velocidadY;
        d.x += d.velocidadX;

        // Efecto de parpadeo suave (sube y baja la opacidad)
        d.opacidad += d.parpadeo;
        if (d.opacidad >= 1 || d.opacidad <= 0.15) {
            d.parpadeo = -d.parpadeo; // Invierte la dirección del brillo
        }

        // Si el destello sale por arriba, lo reubica abajo para que nunca se acaben
        if (d.y < -10) {
            d.y = canvas.height + 10;
            d.x = Math.random() * canvas.width;
        }

        // Dibuja el círculo dorado con un halo de brillo suave
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radio, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243, 229, 171, ${d.opacidad})`; // Color dorado claro (#f3e5ab)
        ctx.shadowBlur = 8;                                   // Difuminado del brillo
        ctx.shadowColor = '#d4af37';                          // Color del resplandor (#d4af37)
        ctx.fill();
    }

    // Vuelve a llamar a la función en el siguiente frame (~60 veces por segundo)
    requestAnimationFrame(animarDestellos);
}

// Arranca la animación
animarDestellos();

// ==========================================
// EFECTO: LIGHTBOX PARA FOTOS DEL CARRUSEL
// ==========================================

// Referencias a los elementos del lightbox en el DOM
const lightbox = document.getElementById('lightbox');               // Fondo oscuro
const imagenLightbox = document.getElementById('imagenLightbox');   // Etiqueta <img> ampliada
const cerrarLightbox = document.getElementById('cerrarLightbox');   // Botón ✕
const fotosCarrusel = document.querySelectorAll('.mi-carrusel .swiper-slide img'); // Todas las fotos

// Recorre cada foto del carrusel y le agrega el evento clic
fotosCarrusel.forEach(foto => {
    foto.addEventListener('click', () => {
        imagenLightbox.src = foto.src;          // Copia la ruta de la foto tocada
        imagenLightbox.alt = foto.alt;          // Copia su texto alternativo
        lightbox.classList.add('activo');       // Muestra el lightbox con animación
        lightbox.setAttribute('aria-hidden', 'false'); // Accesibilidad
    });
});

// Función reutilizable para cerrar el lightbox
function ocultarLightbox() {
    lightbox.classList.remove('activo');      // Oculta el lightbox con transición
    lightbox.setAttribute('aria-hidden', 'true');  // Accesibilidad
}

// Cerrar al hacer clic en el botón ✕
cerrarLightbox.addEventListener('click', ocultarLightbox);

// Cerrar si el usuario toca el fondo oscuro (fuera de la foto)
lightbox.addEventListener('click', (evento) => {
    if (evento.target === lightbox) {
        ocultarLightbox();
    }
});

// Cerrar al presionar la tecla Escape en computadora
document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && lightbox.classList.contains('activo')) {
        ocultarLightbox();
    }
});