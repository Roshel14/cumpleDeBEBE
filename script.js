
    // ---------------------- VARIABLES GLOBALES -------------------------
    let targetTimestamp = null;
    let countdownInterval = null;
    let unlocked = false;
    let audioElement = null;
    let swiperInstance = null;
    let musicPlaying = false;
    let currentWindow = 1; // 1=torta, 2=carrusel, 3=carta

    // Elementos del DOM
    const window1 = document.getElementById('window1');
    const window2 = document.getElementById('window2');
    const window3 = document.getElementById('window3');
    const countdownDisplay = document.getElementById('countdownDisplay');
    const cakeClickArea = document.getElementById('cakeClickArea');
    const cakeImage = document.getElementById('cakeImage');
    const timeDescriptionSpan = document.getElementById('timeDescription');

    // ---------- FUNCIÓN PARA FECHA OBJETIVO: 16 DE MAYO 12:00 AM ----------
// Para probar dentro de 1 minuto (modo prueba)
function getNextMidnightTimestamp() {
    // Fecha objetivo: 16 de mayo a las 00:00 AM (medianoche)
    const targetDate = new Date(2026, 4, 16, 0, 0, 0, 0); // ¡OJO: Mayo es mes 4!
    // Nota: En JavaScript los meses van de 0 a 11, por eso:
    // Enero = 0, Febrero = 1, Marzo = 2, Abril = 3, MAYO = 4
    
    const now = new Date();
    
    // Si la fecha objetivo ya pasó, mostrará 00:00:00 inmediatamente
    if (now.getTime() >= targetDate.getTime()) {
        return now.getTime(); // Ya pasó, desbloquear al instante
    }
    
    return targetDate.getTime();
}

    // ---------- ACTUALIZAR CONTADOR ----------
    function updateCountdown() {
        if (!targetTimestamp) return;
        const now = new Date().getTime();
        let diff = targetTimestamp - now;
        
        if (diff <= 0) {
            if (countdownInterval) clearInterval(countdownInterval);
            countdownDisplay.innerText = "00:00:00";
            unlocked = true;
            if (!cakeImage.classList.contains('pulsing-img')) cakeImage.classList.add('pulsing-img');
            cakeClickArea.style.filter = "drop-shadow(0 0 18px #ffaa44)";
            document.querySelector('.info-text').innerHTML = "🎉✨ ¡16 DE MAYO -Feliz Cumpleaños! ¡Haz clic en la torta para abrir la sorpresa! ✨🎉";
            timeDescriptionSpan.innerText = "0 horas";
            return;
        }
        
        const totalSeconds = Math.floor(diff / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        
        const formatted = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        countdownDisplay.innerText = formatted;
        
        if (hours > 0) {
            timeDescriptionSpan.innerText = `${hours} hora${hours !== 1 ? 's' : ''}, ${minutes} minuto${minutes !== 1 ? 's' : ''}`;
        } else if (minutes > 0) {
            timeDescriptionSpan.innerText = `${minutes} minuto${minutes !== 1 ? 's' : ''} y ${seconds} segundos`;
        } else {
            timeDescriptionSpan.innerText = `${seconds} segundos`;
        }
        
        if (!cakeImage.classList.contains('pulsing-img')) cakeImage.classList.add('pulsing-img');
    }
    
    // ---------- INICIAR CUENTA REGRESIVA ----------
    function startCountdown() {
        targetTimestamp = getNextMidnightTimestamp();
        const now = new Date().getTime();
        if (targetTimestamp <= now) {
            unlocked = true;
            countdownDisplay.innerText = "00:00:00";
            cakeImage.classList.add('pulsing-img');
            document.querySelector('.info-text').innerHTML = "🎉✨ ¡16 DE MAYO -Feliz Cumpleaños! ¡Haz clic en la torta para abrir la sorpresa! ✨🎉";
            cakeClickArea.style.filter = "drop-shadow(0 0 18px #0b0b0b)";
            return;
        }
        if (countdownInterval) clearInterval(countdownInterval);
        updateCountdown();
        countdownInterval = setInterval(updateCountdown, 1000);
    }
    
    // ---------- INICIALIZAR MÚSICA (UNA SOLA VEZ) ----------
    function initMusic() {
        if (!audioElement) {
            // CAMBIA ESTA URL POR TU CANCIÓN FAVORITA
            audioElement = new Audio('musica/kapo.mp3'); // Asegúrate de tener este archivo en tu proyecto
            audioElement.loop = true;
            audioElement.volume = 0.45;
        }
    }
    
    // ---------- CONTROL DE MÚSICA ----------
    function playMusic() {
        if (audioElement && audioElement.paused) {
            audioElement.play().catch(e => console.log("Error al reproducir:", e));
            musicPlaying = true;
        }
    }
    
    function pauseMusic() {
        if (audioElement && !audioElement.paused) {
            audioElement.pause();
            musicPlaying = false;
        }
    }
    
    // ---------- EVENTO CLICK EN LA TORTA ----------
    cakeClickArea.addEventListener('click', (e) => {
        e.stopPropagation();
        if (unlocked) {
            // Inicializar música si no existe
            initMusic();
            
            // Abrir ventana2 (carrusel)
            window1.classList.add('hidden');
            window2.classList.remove('hidden');
            window3.classList.add('hidden');
            currentWindow = 2;
            
            // Inicializar carrusel si no existe
            if (!swiperInstance) {
                swiperInstance = new Swiper('.mySwiper', {
                    loop: true,
                    pagination: { el: '.swiper-pagination', clickable: true },
                    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
                    autoplay: { delay: 2500, disableOnInteraction: false },
                });
            } else {
                swiperInstance.autoplay.start();
            }
            
            // Reproducir música (¡NO SE DETIENE NUNCA AHORA!)
            playMusic();
            
            // Mensaje de bienvenida
            const msg = document.createElement('div');
            msg.innerText = "🎶 Disfruta la música y el carrusel de recuerdos 🎶";
            msg.style.position = 'fixed'; msg.style.bottom = '20px'; msg.style.left = '20px';
            msg.style.background = '#ffc285'; msg.style.padding = '8px 18px'; msg.style.borderRadius = '40px';
            msg.style.fontWeight = 'bold'; msg.style.zIndex = '2001';
            document.body.appendChild(msg);
            setTimeout(() => msg.remove(), 2500);
        } else {
            const alertMsg = document.createElement('div');
            alertMsg.innerText = "⏰ ¡La torta aún está dormida! Espera al 16 de Mayo a las 00:00:00 ⏰";
            alertMsg.style.position = 'fixed'; alertMsg.style.bottom = '25px'; alertMsg.style.left = '50%';
            alertMsg.style.transform = 'translateX(-50%)'; alertMsg.style.background = '#f5bc70';
            alertMsg.style.color = '#4a2000'; alertMsg.style.padding = '12px 20px'; alertMsg.style.borderRadius = '50px';
            alertMsg.style.fontWeight = 'bold'; alertMsg.style.zIndex = '2000'; alertMsg.style.textAlign = 'center';
            document.body.appendChild(alertMsg);
            setTimeout(() => alertMsg.remove(), 2500);
        }
    });
    
    // ---------- CONTROLES DE MÚSICA EN VENTANA 2 ----------
    function setupMusicControls() {
        const playBtn = document.getElementById('playMusicBtn');
        const pauseBtn = document.getElementById('pauseMusicBtn');
        if (playBtn && pauseBtn) {
            playBtn.addEventListener('click', () => {
                playMusic();
            });
            pauseBtn.addEventListener('click', () => {
                pauseMusic();
            });
        }
    }
    
    // ---------- IR A VENTANA DE CARTA (PERO MANTENIENDO MÚSICA) ----------
    const goToLetterBtn = document.getElementById('goToLetterBtn');
    goToLetterBtn.addEventListener('click', () => {
        window2.classList.add('hidden');
        window3.classList.remove('hidden');
        currentWindow = 3;
        
        // Opcional: Detener autoplay del carrusel, pero la música SIGUE
        if (swiperInstance) swiperInstance.autoplay.stop();
    });
    
    // ---------- CERRAR CARTA Y VOLVER AL CARRUSEL ----------
    const closeAllBtn = document.getElementById('closeAllBtn');
    closeAllBtn.addEventListener('click', () => {
        window3.classList.add('hidden');
        window2.classList.remove('hidden');  // Volvemos al carrusel
        currentWindow = 2;
        
        // Reactivar autoplay del carrusel
        if (swiperInstance) swiperInstance.autoplay.start();
        
        // La música SIGUE SONANDO, no la detenemos
        
        // Mostrar mensaje de que puede seguir disfrutando
        const msg = document.createElement('div');
        msg.innerText = "🎵 ¡disfruta el carrusel de fotos! 🎵";
        msg.style.position = 'fixed'; msg.style.bottom = '40px'; msg.style.left = '50%';
        msg.style.transform = 'translateX(-50%)'; msg.style.backgroundColor = '#ffeaac';
        msg.style.padding = '12px 24px'; msg.style.borderRadius = '60px'; msg.style.fontWeight = 'bold';
        msg.style.zIndex = '2000'; msg.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
        document.body.appendChild(msg);
        setTimeout(() => msg.remove(), 3000);
    });
    
    // ---------- BOTÓN PARA VOLVER A LA TORTA (OPCIONAL, LO AGREGAMOS) ----------
    // Agregamos un botón de "Volver a la torta" en la ventana del carrusel
    function addBackToCakeButton() {
        const window2Content = document.querySelector('#window2 .window-content');
        if (window2Content && !document.getElementById('backToCakeBtn')) {
            const backBtn = document.createElement('button');
            backBtn.id = 'backToCakeBtn';
            backBtn.innerText = '🎂 Volver a la Torta 🎂';
            backBtn.style.background = '#c97e3a';
            backBtn.style.border = 'none';
            backBtn.style.padding = '10px 20px';
            backBtn.style.borderRadius = '40px';
            backBtn.style.fontWeight = 'bold';
            backBtn.style.cursor = 'pointer';
            backBtn.style.marginTop = '15px';
            backBtn.style.marginLeft = '10px';
            backBtn.style.color = 'white';
            backBtn.addEventListener('click', () => {
                window2.classList.add('hidden');
                window1.classList.remove('hidden');
                currentWindow = 1;
                // La música SIGUE sonando de fondo
                const msg = document.createElement('div');
                msg.innerText = "🎂 🎂";
                msg.style.position = 'fixed'; msg.style.bottom = '40px'; msg.style.left = '50%';
                msg.style.transform = 'translateX(-50%)'; msg.style.backgroundColor = '#ffd966';
                msg.style.padding = '10px 20px'; msg.style.borderRadius = '40px';
                msg.style.fontWeight = 'bold'; msg.style.zIndex = '2000';
                document.body.appendChild(msg);
                setTimeout(() => msg.remove(), 2500);
            });
            window2Content.appendChild(backBtn);
        }
    }
    
    // ---------- OBSERVER PARA AGREGAR BOTÓN CUANDO SE MUESTRE WINDOW2 ----------
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mut) => {
            if (mut.attributeName === 'class' && window2.classList.contains('hidden') === false) {
                addBackToCakeButton();
                if (!swiperInstance) {
                    swiperInstance = new Swiper('.mySwiper', {
                        loop: true,
                        pagination: { el: '.swiper-pagination', clickable: true },
                        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
                        autoplay: { delay: 2500, disableOnInteraction: false },
                    });
                }
            }
        });
    });
    observer.observe(window2, { attributes: true });
    
    // ---------- INICIALIZACIÓN PRINCIPAL ----------
    function init() {
        startCountdown();
        initMusic();  // Preparamos música pero no la reproducimos hasta el click
        setupMusicControls();
        window2.classList.add('hidden');
        window3.classList.add('hidden');
        
        // Aseguramos efecto de latido
        setInterval(() => {
            if (!unlocked && cakeImage && !cakeImage.classList.contains('pulsing-img')) {
                cakeImage.classList.add('pulsing-img');
            }
        }, 500);
    }
    
    // Iniciar todo
    init();
