/* Configuración */
const WHATSAPP_NUMBER = '5493496656164'; // sin + ni espacios
const WA_CONFIRM_TEXT = encodeURIComponent('¡Confirmo mi asistencia a los 30 de Gariel! 🥳');
const WA_DECLINE_TEXT = encodeURIComponent('No puedo asistir, pero te deseo un fiestón. 🔥');

// Si querés usar un MP3 público: poné la URL acá (por ejemplo un archivo alojado en Google Drive público o S3)
const MUSIC_MP3_URL = ''; // <-- poné aquí la URL pública del MP3 si la subís

// Links a formularios de Google (opcional). Si quedan vacíos, las sugerencias se guardan localmente en el navegador.
const FORM_FIESTA_URL = ''; // ejemplo: 'https://forms.gle/...'
const FORM_KARAOKE_URL = '';

/* Inicialización */
document.addEventListener('DOMContentLoaded', () => {
  const btnYes = document.getElementById('btn-yes');
  const btnNo = document.getElementById('btn-no');
  const playMusic = document.getElementById('play-music');
  const openSpotify = document.getElementById('open-spotify');
  const audio = document.getElementById('site-audio');

  // Enlaces WhatsApp
  btnYes.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${WA_CONFIRM_TEXT}`;
  btnNo.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${WA_DECLINE_TEXT}`;

  // Spotify track original - abrir en nueva pestaña
  openSpotify.href = 'https://open.spotify.com/track/3vRF2KJzU2l5Zae0L0Kdi7?si=6ceJ19PxTBmJ7RyuBenRUg';

  // Reproducción de música (si se suministra MP3)
  if (MUSIC_MP3_URL) {
    audio.src = MUSIC_MP3_URL;
    audio.loop = true;
    playMusic.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().catch(()=>{ alert('Autoplay bloqueado: toca el botón en el reproductor si no suena.'); });
        playMusic.textContent = '⏸ Pausar música';
      } else {
        audio.pause();
        playMusic.textContent = '🎵 Reproducir música (si subís MP3)';
      }
    });
  } else {
    // Si no hay MP3, botón abre Spotify como alternativa
    playMusic.addEventListener('click', () => {
      window.open(openSpotify.href, '_blank');
    });
  }

  // Sugerencias: Fiesta
  const fiestaInput = document.getElementById('fiesta-input');
  const fiestaSend = document.getElementById('fiesta-send');
  const fiestaList = document.getElementById('fiesta-list');
  const karaokeInput = document.getElementById('karaoke-input');
  const karaokeSend = document.getElementById('karaoke-send');
  const karaokeList = document.getElementById('karaoke-list');

  // Cargar desde localStorage
  const fiestaKey = 'gariel_fiesta_songs';
  const karaokeKey = 'gariel_karaoke_songs';
  const loadList = (key, el) => {
    const arr = JSON.parse(localStorage.getItem(key) || '[]');
    el.innerHTML = '';
    arr.forEach((v, i) => {
      const li = document.createElement('li'); li.textContent = v; el.appendChild(li);
    });
  };
  loadList(fiestaKey, fiestaList);
  loadList(karaokeKey, karaokeList);

  // Envío (si hay form, abrimos form; si no, guardamos localmente)
  fiestaSend.addEventListener('click', () => {
    const val = fiestaInput.value.trim();
    if (!val) return;
    if (FORM_FIESTA_URL) { window.open(FORM_FIESTA_URL, '_blank'); fiestaInput.value = ''; return; }
    const arr = JSON.parse(localStorage.getItem(fiestaKey) || '[]'); arr.unshift(val); localStorage.setItem(fiestaKey, JSON.stringify(arr)); fiestaInput.value = ''; loadList(fiestaKey, fiestaList);
  });
  karaokeSend.addEventListener('click', () => {
    const val = karaokeInput.value.trim();
    if (!val) return;
    if (FORM_KARAOKE_URL) { window.open(FORM_KARAOKE_URL, '_blank'); karaokeInput.value = ''; return; }
    const arr = JSON.parse(localStorage.getItem(karaokeKey) || '[]'); arr.unshift(val); localStorage.setItem(karaokeKey, JSON.stringify(arr)); karaokeInput.value = ''; loadList(karaokeKey, karaokeList);
  });
});
